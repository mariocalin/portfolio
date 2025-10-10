const fs = require('fs');
const path = require('path');
const { loadAllMarkdownPosts, loadMarkdownPost } = require('../../utils/markdown');
const { defaultRenderer } = require('../../utils/nunjucks');

class BlogRenderer {
    constructor() {
        this.renderer = defaultRenderer;
    }

    renderBlogIndex(posts) {
        return this.renderer.render('blog/index.njk', {
            title: 'Blog',
            posts: posts
        });
    }

    renderBlogPost(post) {
        return this.renderer.render('blog/post.njk', {
            title: post.title,
            post: post
        });
    }

    getAllPosts() {
        const postsDir = path.join(__dirname, 'posts');
        
        if (!fs.existsSync(postsDir)) {
            return [];
        }

        // Cargar solo posts de Markdown
        return loadAllMarkdownPosts(postsDir);
    }

    getPostBySlug(slug) {
        const postsDir = path.join(__dirname, 'posts');
        const markdownFile = path.join(postsDir, `${slug}.md`);
        
        if (fs.existsSync(markdownFile)) {
            return loadMarkdownPost(markdownFile);
        }

        return null;
    }
}

module.exports = BlogRenderer;