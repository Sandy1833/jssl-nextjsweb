import fs from "fs";
import path from "path";

const IMAGE_EXT_REGEX = /\.(jpe?g|png|webp|gif|avif)$/i;
const IGNORED_FOLDERS = new Set(["new folder"]);

/**
 * Explicit mapping for project slugs whose folder name under
 * `public/projects/` differs from the normalized project title.
 */
const PROJECT_FOLDER_OVERRIDES = {
  "phoenix-aquila-tower-a-b": "Phoenix Aquila Tower A & B, Hyderabad",
  "office-building-netapp": "Office Building-1-bengaluru",
  "office-building-intel-srr3": "Office Building-bengaluru-2",
  "itc-food-factory-bengaluru": "ITC Food Factory",
  "itc-food-factory-kolkata": "ITC Food Factory",
};

function naturalCompare(a, b) {
  return a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" });
}

function normalizeName(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "");
}

function getFallbackImages(project) {
  if (!project?.image) return [];
  return [
    {
      src: project.image,
      alt: project.title || "Project image",
      title: project.title || "Project",
    },
  ];
}

function getThumbnailBasename(imagePath) {
  if (!imagePath) return "";
  try {
    return path.basename(decodeURIComponent(imagePath)).toLowerCase();
  } catch {
    return path.basename(imagePath).toLowerCase();
  }
}

/**
 * Dynamically loads gallery images for a project from its dedicated subfolder
 * inside `next-app/public/projects/`.
 *
 * - Excludes the main thumbnail filename (from `/uploads/project/pic/...`).
 * - Sorts filenames naturally (e.g., 1.jpg, 2.jpg, ..., 10.jpg).
 * - Falls back cleanly to `[project.image]` when no subfolder or images exist.
 */
export function getProjectImages(project) {
  if (!project) return [];

  const projectsRoot = path.join(process.cwd(), "public", "projects");
  let rootEntries = [];

  try {
    rootEntries = fs.readdirSync(projectsRoot, { withFileTypes: true });
  } catch {
    return getFallbackImages(project);
  }

  const dirs = rootEntries.filter(
    (entry) =>
      entry.isDirectory() && !IGNORED_FOLDERS.has(entry.name.toLowerCase())
  );

  const overrideName = PROJECT_FOLDER_OVERRIDES[project.slug];
  let matchedDir = null;

  if (overrideName) {
    matchedDir = dirs.find(
      (entry) => entry.name.toLowerCase() === overrideName.toLowerCase()
    );
  }

  if (!matchedDir) {
    const normSlug = normalizeName(project.slug);
    const normTitle = normalizeName(project.title);
    matchedDir = dirs.find((entry) => {
      const normDir = normalizeName(entry.name);
      return (
        entry.name.toLowerCase() === String(project.slug || "").toLowerCase() ||
        normDir === normTitle ||
        (normSlug && normDir === normSlug)
      );
    });
  }

  if (!matchedDir) {
    return getFallbackImages(project);
  }

  const folderPath = path.join(projectsRoot, matchedDir.name);
  let files = [];

  try {
    files = fs
      .readdirSync(folderPath, { withFileTypes: true })
      .filter((entry) => entry.isFile() && IMAGE_EXT_REGEX.test(entry.name))
      .map((entry) => entry.name)
      .sort(naturalCompare);
  } catch {
    return getFallbackImages(project);
  }

  // Split shared ITC Food Factory folder cleanly between Kolkata (Panchla) and Bengaluru
  if (project.slug === "itc-food-factory-kolkata") {
    const kolkataFiles = files.filter((file) =>
      file.toLowerCase().includes("panchla")
    );
    if (kolkataFiles.length > 0) files = kolkataFiles;
  } else if (project.slug === "itc-food-factory-bengaluru") {
    const bengaluruFiles = files.filter(
      (file) => !file.toLowerCase().includes("panchla")
    );
    if (bengaluruFiles.length > 0) files = bengaluruFiles;
  }

  // Ensure main thumbnail is never duplicated inside the slider
  const thumbName = getThumbnailBasename(project.image);
  if (thumbName) {
    files = files.filter((file) => file.toLowerCase() !== thumbName);
  }

  if (files.length === 0) {
    return getFallbackImages(project);
  }

  const baseUrl = `/projects/${encodeURIComponent(matchedDir.name)}`;
  return files.map((file, index) => ({
    src: `${baseUrl}/${encodeURIComponent(file)}`,
    alt:
      files.length > 1
        ? `${project.title} — photo ${index + 1}`
        : project.title,
    title: project.title,
  }));
}
