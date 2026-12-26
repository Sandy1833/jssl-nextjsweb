import fs from "fs";
import path from "path";

const IMAGE_EXT_REGEX = /\.(jpe?g|png|webp|gif|avif)$/i;
const COVER_STEM_REGEX = /_11$/i;

const CATEGORY_CONFIG = [
  { id: "plants", label: "Plants", folder: "plants" },
  { id: "projects", label: "Projects", folder: "projects" },
  { id: "hr", label: "HR", folder: "hr" },
];

function naturalCompare(a, b) {
  return a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" });
}

/**
 * Dynamically scans next-app/public/gallery/ for Plants, Projects, and HR folders
 * (matched case-insensitively for cross-platform safety on Windows and Linux).
 * - Picks the image whose basename ends with `_11` as the card cover.
 * - Sorts all remaining images naturally as that category's lightbox set.
 */
export function getGalleryCategories() {
  const galleryRoot = path.join(process.cwd(), "public", "gallery");
  let rootEntries = [];

  try {
    rootEntries = fs.readdirSync(galleryRoot, { withFileTypes: true });
  } catch {
    return CATEGORY_CONFIG.map((cat) => ({
      id: cat.id,
      label: cat.label,
      cover: "",
      images: [],
    }));
  }

  return CATEGORY_CONFIG.map((cat) => {
    const matchDir = rootEntries.find(
      (entry) => entry.isDirectory() && entry.name.toLowerCase() === cat.folder.toLowerCase()
    );

    if (!matchDir) {
      return { id: cat.id, label: cat.label, cover: "", images: [] };
    }

    const dirPath = path.join(galleryRoot, matchDir.name);
    let files = [];
    try {
      files = fs
        .readdirSync(dirPath, { withFileTypes: true })
        .filter((entry) => entry.isFile() && IMAGE_EXT_REGEX.test(entry.name))
        .map((entry) => entry.name)
        .sort(naturalCompare);
    } catch {
      return { id: cat.id, label: cat.label, cover: "", images: [] };
    }

    const coverFile = files.find((file) => {
      const stem = path.basename(file, path.extname(file));
      return COVER_STEM_REGEX.test(stem);
    });

    const lightboxFiles = coverFile ? files.filter((file) => file !== coverFile) : files;
    const baseUrl = `/gallery/${encodeURIComponent(matchDir.name)}`;

    const cover = coverFile
      ? `${baseUrl}/${encodeURIComponent(coverFile)}`
      : lightboxFiles[0]
        ? `${baseUrl}/${encodeURIComponent(lightboxFiles[0])}`
        : "";

    const images = lightboxFiles.map((file, idx) => ({
      src: `${baseUrl}/${encodeURIComponent(file)}`,
      title: cat.label,
      alt: `${cat.label} gallery image ${idx + 1}`,
    }));

    return {
      id: cat.id,
      label: cat.label,
      cover,
      images,
    };
  });
}
