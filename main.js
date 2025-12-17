const fs = require('fs');
const path = require('path');
const { generatePortfolioSitemap } = require('./src/utils/sitemap');

const distFolder = path.join(__dirname, 'dist');

function main() {
  console.log(`📦 Building project into ${distFolder}...`);

  console.log(`📁 Creating ${distFolder} folder if it doesn't exist...`);
  createDistIfNotExists();
  console.log(`✅ ${distFolder} folder is ready.`);

  console.log('📋 Copying static assets...');
  copyStaticAssets();
  console.log('✅ Static assets copied.');

  console.log('🎨 Copying styles...');
  copyStyles();
  console.log('✅ Styles copied.');

  console.log('📄 Generating pages...');
  generatePages();
  console.log('✅ Pages generated.');

  console.log('🗺️  Generating sitemap...');
  generateSitemap();
  console.log('✅ Sitemap generated.');

  console.log('🎉 Build completed!');
}

function createDistIfNotExists() {
  if (!fs.existsSync(distFolder)) {
    fs.mkdirSync(distFolder, { recursive: true });
  }
}

function copyStaticAssets() {
  const sourceDir = path.join(__dirname, 'src', 'assets');
  const targetDir = path.join(distFolder, 'assets');
  
  copyDirectoryRecursive(sourceDir, targetDir);

  const faviconSource = path.join(__dirname, 'src', 'favicon.ico');
  const faviconTarget = path.join(distFolder, 'favicon.ico');
  fs.copyFileSync(faviconSource, faviconTarget);
}

function copyDirectoryRecursive(source, target) {
  // Create target directory if it doesn't exist
  if (!fs.existsSync(target)) {
    fs.mkdirSync(target, { recursive: true });
  }

  // Read all items in source directory
  const items = fs.readdirSync(source, { withFileTypes: true });

  items.forEach(item => {
    const sourcePath = path.join(source, item.name);
    const targetPath = path.join(target, item.name);

    if (item.isDirectory()) {
      // If it's a directory, recursively copy it
      copyDirectoryRecursive(sourcePath, targetPath);
    } else {
      // If it's a file, create target directory if needed and copy file
      const targetDir = path.dirname(targetPath);
      if (!fs.existsSync(targetDir)) {
        fs.mkdirSync(targetDir, { recursive: true });
      }
      fs.copyFileSync(sourcePath, targetPath);
    }
  });
}

function copyStyles() {
  const sourceDir = path.join(__dirname, 'src', 'styles');
  const targetDir = path.join(distFolder, 'styles');
  
  copyDirectoryRecursive(sourceDir, targetDir);
}

function generatePages() {
  const HomeRenderer = require('./src/pages/home/render');
  const BlogRenderer = require('./src/pages/blog/render');
  const CurriculumRenderer = require('./src/pages/curriculum/render');
  const ThoughtsRenderer = require('./src/pages/thoughts/render');

  // Generate home page
  console.log('🏠 Generating home page...');
  const homeRenderer = new HomeRenderer();
  const homeHtml = homeRenderer.render();
  fs.writeFileSync(path.join(distFolder, 'index.html'), homeHtml);

  // Generate blog
  console.log('📝 Generating blog pages...');
  const blogRenderer = new BlogRenderer();

  // Create blog directory
  const blogDir = path.join(distFolder, 'blog');
  if (!fs.existsSync(blogDir)) {
    fs.mkdirSync(blogDir, { recursive: true });
  }

  // Generate blog index
  const posts = blogRenderer.getAllPosts();
  const blogIndexHtml = blogRenderer.renderBlogIndex(posts);
  fs.writeFileSync(path.join(blogDir, 'index.html'), blogIndexHtml);

  // Generate individual post pages
  posts.forEach(post => {
    const postHtml = blogRenderer.renderBlogPost(post);
    const postDir = path.join(blogDir, post.slug);
    if (!fs.existsSync(postDir)) {
      fs.mkdirSync(postDir, { recursive: true });
    }
    fs.writeFileSync(path.join(postDir, 'index.html'), postHtml);
  });

  // Generate curriculum
  console.log('📋 Generating curriculum page...');
  const curriculumRenderer = new CurriculumRenderer();
  const curriculumHtml = curriculumRenderer.render();

  // Create curriculum directory
  const curriculumDir = path.join(distFolder, 'curriculum');
  if (!fs.existsSync(curriculumDir)) {
    fs.mkdirSync(curriculumDir, { recursive: true });
  }
  fs.writeFileSync(path.join(curriculumDir, 'index.html'), curriculumHtml);

  // Generate thoughts pages
  console.log('💭 Generating thoughts pages...');
  const thoughtsRenderer = new ThoughtsRenderer();
  
  // Create thoughts directory
  const thoughtsDir = path.join(distFolder, 'thoughts');
  if (!fs.existsSync(thoughtsDir)) {
    fs.mkdirSync(thoughtsDir, { recursive: true });
  }

  // Generate thoughts index page
  const thoughtsIndexHtml = thoughtsRenderer.renderThoughtsIndex();
  fs.writeFileSync(path.join(thoughtsDir, 'index.html'), thoughtsIndexHtml);

  // Generate individual thought pages
  const allThoughts = thoughtsRenderer.getAllThoughts();
  allThoughts.forEach(thought => {
    const thoughtHtml = thoughtsRenderer.renderSingleThought(thought.id);
    
    const thoughtDir = path.join(thoughtsDir, thought.id);
    if (!fs.existsSync(thoughtDir)) {
      fs.mkdirSync(thoughtDir, { recursive: true });
    }
    fs.writeFileSync(path.join(thoughtDir, 'index.html'), thoughtHtml);
  });
}

function generateSitemap() {
  const { loadAllMarkdownPosts } = require('./src/utils/markdown');
  const ThoughtsRenderer = require('./src/pages/thoughts/render');
  const config = require('./site.config.json');

  // Load all posts to include them in sitemap
  const postsDir = path.join(__dirname, 'src', 'pages', 'blog', 'posts');
  const posts = loadAllMarkdownPosts(postsDir);

  // Load thoughts data using the renderer
  const thoughtsRenderer = new ThoughtsRenderer();
  const thoughts = thoughtsRenderer.getAllThoughts();

  // Generate sitemap using config
  const sitemapPath = path.join(distFolder, 'sitemap.xml');
  generatePortfolioSitemap(config.site.baseUrl, posts, sitemapPath, config, thoughts);
}

main();
