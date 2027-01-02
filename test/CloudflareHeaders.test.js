// The site can be served by Vercel (vercel.json) or by Cloudflare Pages (public/_headers).
// Both must send exactly the same security headers.
import { expect } from "chai";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");

describe("Cloudflare Pages headers", function () {
  const config = JSON.parse(fs.readFileSync(path.join(root, "vercel.json"), "utf8"));
  const expected = Object.fromEntries(
    config.headers.find((entry) => entry.source === "/(.*)").headers.map(({ key, value }) => [key, value]),
  );
  const lines = fs.readFileSync(path.join(root, "public", "_headers"), "utf8").split("\n");
  const actual = {};
  for (const line of lines.slice(1)) {
    const match = line.match(/^\s+([A-Za-z-]+):\s*(.+)$/);
    if (match) actual[match[1]] = match[2].trim();
  }

  it("applies one rule to every path", function () {
    expect(lines[0].trim()).to.equal("/*");
  });

  it("sends exactly the headers vercel.json sends", function () {
    expect(actual).to.deep.equal(expected);
  });
});
