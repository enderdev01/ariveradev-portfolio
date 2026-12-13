// Writes the WebP sizes that next/image requests (src/lib/imageLoader.js) into out/_img.
import { mkdir, readdir } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import sharp from "sharp";

process.env.NODE_ENV = "production"; // the sizes are only set for production
const { images } = createRequire(import.meta.url)("../next.config.js");
const widths = [...images.imageSizes, ...images.deviceSizes];

const files = (await readdir("public", { recursive: true })).filter((f) => /\.(png|jpe?g|webp)$/i.test(f));
for (const file of files) {
  await mkdir(path.join("out/_img", path.dirname(file)), { recursive: true });
  await Promise.all(
    widths.map((width) =>
      sharp(path.join("public", file))
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 75 })
        .toFile(path.join("out/_img", `${file}-${width}.webp`)),
    ),
  );
}
console.log(`build-images: ${files.length * widths.length} files`);
