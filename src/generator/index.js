
// Main generator runner
const fs = require("fs");
const path = require("path");
const { markdownToHtmlPage } = require("./markdown");

const CONTENT_DIR = path.join(__dirname, "..", "..", "content", "pages");
const OUTPUT_DIR = path.join(__dirname, "..", "..", "public");

function ensureOutputDir() {
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }
}

function getTitleFromFilename(filename) {
  const nameWithoutExt = filename.replace(path.extname(filename), "");
  if (nameWithoutExt.toLowerCase() === "index") return "Home";
  return nameWithoutExt.charAt(0).toUpperCase() + nameWithoutExt.slice(1);
}

function generatePage(inputFileName) {
  const inputPath = path.join(CONTENT_DIR, inputFileName);
  const outputFileName = inputFileName.replace(".md", ".html");
  const outputPath = path.join(OUTPUT_DIR, outputFileName);

  const markdown = fs.readFileSync(inputPath, "utf-8");
  const title = getTitleFromFilename(inputFileName);
  const html = markdownToHtmlPage(markdown, title);

  fs.writeFileSync(outputPath, html, "utf-8");
  console.log(`Generated: ${outputFileName}`);
}

function run() {
  ensureOutputDir();

  const files = fs.readdirSync(CONTENT_DIR)
    .filter((file) => file.endsWith(".md"));

  if (files.length === 0) {
    console.warn("No markdown files found in content/pages");
    return;
  }

  files.forEach(generatePage);
}

run();
