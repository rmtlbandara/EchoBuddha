import { existsSync } from "node:fs";

export function requirePublicationArt(
  href: string, kind: "article" | "study", image?: string, width?: number
) {
  const study = kind === "study";
  const folder = study ? "/images/studies/" : "/images/articles/";
  const field = study ? "cardImage" : "thumbnail";
  if (!image?.startsWith(folder) || !/^[a-z0-9-]+\.webp$/.test(image.slice(folder.length))) {
    throw new Error(`${href}: supply a dedicated ${field} in ${folder}, not a share graphic.`);
  }
  if (study && width !== 800 && width !== 1200) {
    throw new Error(`${href}: set cardImage.width to 800 or 1200 and generate its variants.`);
  }
  const sizes = study ? (width === 800 ? [320] : [320, 640]) : [240, 480, 800];
  for (const size of ["", ...sizes.map(value => "-" + value)]) {
    for (const format of ["webp", "avif"]) {
      const path = image.slice(0, -5) + size + "." + format;
      if (!existsSync("public" + path)) {
        throw new Error(`${href}: generate missing ${field} rendition at public${path} before publishing.`);
      }
    }
  }
}
