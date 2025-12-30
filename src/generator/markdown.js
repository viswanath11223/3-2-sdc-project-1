
// Markdown → HTML helper
const { marked } = require("marked");
const siteConfig = require("../config/site.config");

function wrapWithLayout(title, bodyHtml) {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${title} | ${siteConfig.siteTitle}</title>
  <meta name="description" content="${siteConfig.siteDescription}" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <style>
    body { font-family: system-ui, sans-serif; margin: 2rem auto; max-width: 800px; line-height: 1.6; }
    nav a { margin-right: 1rem; }
    h1, h2, h3 { margin-top: 1.5rem; }
  </style>
</head>
<body>
  <nav>
    <a href="/index.html">Home</a>
    <a href="/about.html">About</a>
    <a href="/contact.html">Contact</a>
  </nav>
  <main>
    ${bodyHtml}
  </main>
</body>
</html>
  `.trim();
}

function markdownToHtmlPage(markdownContent, pageTitle) {
  const bodyHtml = marked.parse(markdownContent);
  return wrapWithLayout(pageTitle, bodyHtml);
}

module.exports = {
  markdownToHtmlPage
};
