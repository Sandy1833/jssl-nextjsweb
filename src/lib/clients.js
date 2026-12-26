import fs from "fs";
import path from "path";

const IMAGE_EXT_REGEX = /\.(jpe?g|png|webp|svg|gif|avif)$/i;

function formatClientAlt(filename) {
  const stem = path
    .basename(filename, path.extname(filename))
    .replace(/^\d+_/, "")
    .replace(/^cl-/, "")
    .replace(/-/g, " ")
    .trim();

  if (!stem) return "Client logo";

  return stem
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

/**
 * Dynamically reads all client logo files from next-app/public/images/clients/.
 */
export function getClientLogos() {
  const clientsDir = path.join(process.cwd(), "public", "images", "clients");
  let files = [];

  try {
    files = fs
      .readdirSync(clientsDir, { withFileTypes: true })
      .filter((entry) => entry.isFile() && IMAGE_EXT_REGEX.test(entry.name))
      .map((entry) => entry.name)
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" }));
  } catch {
    return [];
  }

  return files.map((file) => ({
    src: `/images/clients/${encodeURIComponent(file)}`,
    alt: formatClientAlt(file),
  }));
}
