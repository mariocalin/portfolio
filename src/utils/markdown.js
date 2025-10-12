const fs = require('fs');
const path = require('path');
const { marked } = require('marked');


/** Parse a Markdown file with frontmatter
 * @param {string} content - Content of the Markdown file
 * @returns {Object} - Object with metadata and HTML content
 */
function parseMarkdownWithFrontmatter(content) {
  const frontmatterRegex = /^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/;
  const match = content.match(frontmatterRegex);

  if (!match) {
    // If there's no frontmatter, return only the content
    return {
      metadata: {},
      content: marked(content),
    };
  }

  const [, frontmatter, markdown] = match;
  const metadata = parseFrontmatter(frontmatter);
  const htmlContent = marked(markdown);

  return {
    metadata,
    content: htmlContent,
  };
}


/**
 * Parse the frontmatter YAML
 * @param {string} frontmatter - Frontmatter string
 * @returns {Object} - Object with metadata
 */
function parseFrontmatter(frontmatter) {
  const metadata = {};
  const lines = frontmatter.split('\n');

  for (const line of lines) {
    const trimmedLine = line.trim();
    if (!trimmedLine || trimmedLine.startsWith('#')) continue;

    const colonIndex = trimmedLine.indexOf(':');
    if (colonIndex === -1) continue;

    const key = trimmedLine.substring(0, colonIndex).trim();
    let value = trimmedLine.substring(colonIndex + 1).trim();

    // Remove surrounding quotes
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }

    //  Parse arrays (comma-separated values)
    if (value.startsWith('[') && value.endsWith(']')) {
      value = value
        .slice(1, -1)
        .split(',')
        .map(item => item.trim().replace(/"/g, ''));
    }

    metadata[key] = value;
  }

  return metadata;
}

/** 
 * Load a Markdown post from a file
 * @param {string} filePath - Path to the Markdown file
 * @returns {Object} - Processed post with metadata and content
 */
function loadMarkdownPost(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf-8');
    const { metadata, content: htmlContent } = parseMarkdownWithFrontmatter(content);

    // Generate slug from filename if it doesn't exist
    if (!metadata.slug) {
      metadata.slug = path.basename(filePath, '.md');
    }

    return {
      ...metadata,
      content: htmlContent,
      filePath,
    };
  } catch (error) {
    console.error(`Error loading markdown post ${filePath}:`, error.message);
    return null;
  }
}

/**
 * Load all Markdown posts from a directory
 * @param {string} postsDir - Directory of posts
 * @returns {Array} - Array of processed posts
 */
function loadAllMarkdownPosts(postsDir) {
  try {
    const files = fs.readdirSync(postsDir);
    const markdownFiles = files.filter(file => file.endsWith('.md'));

    const posts = markdownFiles
      .map(file => loadMarkdownPost(path.join(postsDir, file)))
      .filter(post => post !== null)
      .sort((a, b) => new Date(b.date) - new Date(a.date)); // Ordenar por fecha descendente

    return posts;
  } catch (error) {
    console.error(`Error loading posts from ${postsDir}:`, error.message);
    return [];
  }
}

/**
 * Configure marked with custom options
 */
function configureMarkdown() {
  marked.setOptions({
    highlight: function (code, _lang) {
      // Here you could integrate highlight.js if you wanted
      return code;
    },
    langPrefix: 'hljs language-',
    breaks: true,
    gfm: true,
  });
}

// Configure marked when loading the module
configureMarkdown();

module.exports = {
  parseMarkdownWithFrontmatter,
  loadMarkdownPost,
  loadAllMarkdownPosts,
  configureMarkdown,
};
