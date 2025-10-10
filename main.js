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
    if (!fs.existsSync(path.join(distFolder, 'assets'))) {
        fs.mkdirSync(path.join(distFolder, 'assets'), { recursive: true });
    }

    fs.readdirSync('src/assets').forEach(file => {
        fs.copyFileSync(`src/assets/${file}`, `${distFolder}/assets/${file}`);
    });
}

function copyStyles() {
    if (!fs.existsSync(path.join(distFolder, 'styles'))) {
        fs.mkdirSync(path.join(distFolder, 'styles'), { recursive: true });
    }

    fs.readdirSync('src/styles').forEach(file => {
        fs.copyFileSync(`src/styles/${file}`, `${distFolder}/styles/${file}`);
    });
}

function generatePages() {
    const HomeRenderer = require('./src/pages/home/render');
    const BlogRenderer = require('./src/pages/blog/render');
    const CurriculumRenderer = require('./src/pages/curriculum/render');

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
}

function generateSitemap() {
    const { loadAllMarkdownPosts } = require('./src/utils/markdown');
    const config = require('./site.config.json');
    
    // Load all posts to include them in sitemap
    const postsDir = path.join(__dirname, 'src', 'pages', 'blog', 'posts');
    const posts = loadAllMarkdownPosts(postsDir);
    
    // Generate sitemap using config
    const sitemapPath = path.join(distFolder, 'sitemap.xml');
    generatePortfolioSitemap(config.site.baseUrl, posts, sitemapPath, config);
}

main();