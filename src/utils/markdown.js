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
  let i = 0;

  while (i < lines.length) {
    const line = lines[i].trim();
    
    if (!line || line.startsWith('#')) {
      i++;
      continue;
    }

    const colonIndex = line.indexOf(':');
    if (colonIndex === -1) {
      i++;
      continue;
    }

    const key = line.substring(0, colonIndex).trim();
    let value = line.substring(colonIndex + 1).trim();

    // Handle arrays that start with [ on the same line
    if (value.startsWith('[')) {
      if (value.endsWith(']')) {
        // Single line array: tags: ['java', 'ddd']
        value = value
          .slice(1, -1)
          .split(',')
          .map(item => item.trim().replace(/^['"]|['"]$/g, ''));
      } else {
        // Multi-line array starting with [
        let arrayContent = value.slice(1); // Remove opening [
        i++;
        
        while (i < lines.length && !arrayContent.includes(']')) {
          arrayContent += ' ' + lines[i].trim();
          i++;
        }
        
        // Remove closing ] and parse
        arrayContent = arrayContent.replace(/\]$/, '');
        value = arrayContent
          .split(',')
          .map(item => item.trim().replace(/^['"]|['"]$/g, ''))
          .filter(item => item.length > 0);
      }
    }
    // Handle case where value is empty but next line has an array
    else if (value === '' && i + 1 < lines.length) {
      const nextLine = lines[i + 1].trim();
      
      // Check if next line starts with [
      if (nextLine.startsWith('[')) {
        i++; // Move to the array line
        let arrayContent = nextLine;
        
        // If array doesn't close on same line, collect more lines
        while (i < lines.length && !arrayContent.includes(']')) {
          i++;
          if (i < lines.length) {
            arrayContent += ' ' + lines[i].trim();
          }
        }
        
        // Parse the complete array
        const match = arrayContent.match(/\[(.*)\]/);
        if (match) {
          value = match[1]
            .split(',')
            .map(item => item.trim().replace(/^['"]|['"]$/g, ''))
            .filter(item => item.length > 0);
        }
      }
      // Handle YAML array format (starting with -)
      else if (nextLine.startsWith('-')) {
        value = [];
        i++;
        
        while (i < lines.length && lines[i].trim().startsWith('-')) {
          const arrayItem = lines[i].trim().substring(1).trim();
          const cleanItem = arrayItem.replace(/^['"]|['"]$/g, '');
          if (cleanItem) {
            value.push(cleanItem);
          }
          i++;
        }
        i--; // Adjust for the outer loop increment
      }
    }
    // Handle YAML array format (starting with -)
    else if (value === '' && i + 1 < lines.length && lines[i + 1].trim().startsWith('-')) {
      value = [];
      i++;
      
      while (i < lines.length && lines[i].trim().startsWith('-')) {
        const arrayItem = lines[i].trim().substring(1).trim();
        const cleanItem = arrayItem.replace(/^['"]|['"]$/g, '');
        if (cleanItem) {
          value.push(cleanItem);
        }
        i++;
      }
      i--; // Adjust for the outer loop increment
    }
    // Handle regular string values
    else {
      // Remove surrounding quotes
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1);
      }
    }

    metadata[key] = value;
    i++;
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
    const markdownFiles = files.filter(file => file.endsWith('.md') && !file.startsWith('draft'));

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
