// Runs after `vite build`. Writes dist/<id>.html for each postcard: the normal
// page plus Open Graph tags, so shared links show the front of the postcard.
// After adding a postcard on the server, run `npm run build` to add its preview.
import { existsSync, readdirSync, readFileSync, writeFileSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const root = dirname(fileURLToPath(import.meta.url));
const postcards = join(root, "postcards");
const html = readFileSync(join(root, "dist", "index.html"), "utf-8");

const ids = existsSync(postcards)
  ? readdirSync(postcards).filter(
      (id) =>
        /^[a-zA-Z0-9]+$/.test(id) &&
        id !== "index" &&
        existsSync(join(postcards, id, "front.jpeg"))
    )
  : [];

for (const id of ids) {
  const ogTags = `<meta property="og:image" content="https://postcard.leo.gd/postcards/${id}/front.jpeg" />\n    <meta property="og:type" content="website" />\n    <meta name="twitter:card" content="summary_large_image" />\n    <meta name="twitter:image" content="https://postcard.leo.gd/postcards/${id}/front.jpeg" />`;
  writeFileSync(
    join(root, "dist", `${id}.html`),
    html.replace("</head>", `    ${ogTags}\n  </head>`)
  );
}

console.log(`Wrote link previews for ${ids.length} postcards`);
