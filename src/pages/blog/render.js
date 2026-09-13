const fs = require('fs');
const path = require('path');
const { loadAllMarkdownPosts, loadMarkdownPost } = require('../../utils/markdown');
const { defaultRenderer } = require('../../utils/nunjucks');

class BlogRenderer {
  constructor() {
    this.renderer = defaultRenderer;
  }

  renderBlogIndex(posts) {
    // Normalize tags for all posts to ensure they're arrays
    const normalizedPosts = posts.map(post => ({
      ...post,
      tags: post.tags ? (Array.isArray(post.tags) ? post.tags : [post.tags]) : []
    }));

    const allTags = this.extractAllTags(normalizedPosts);

    return this.renderer.render('blog/index.njk', {
      title: 'Blog',
      currentPage: 'blog',
      metaTitle: 'Blog - Mario Calín',
      metaDescription: 'Technical insights and experiences from backend engineering.',
      canonicalPath: '/blog/',
      posts: normalizedPosts,
      allTags: allTags,
    });
  }

  extractAllTags(posts) {
    const tagCount = {};

    posts.forEach(post => {
      if (post.tags) {
        // Ensure tags is always an array
        const tags = Array.isArray(post.tags) ? post.tags : [post.tags];
        tags.forEach(tag => {
          if (tag && tag.trim()) {
            const cleanTag = tag.trim();
            tagCount[cleanTag] = (tagCount[cleanTag] || 0) + 1;
          }
        });
      }
    });

    return Object.entries(tagCount)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count); // Sort by count, most used first
  }

  renderBlogPost(post) {
    return this.renderer.render('blog/post.njk', {
      title: post.title,
      currentPage: 'blog',
      metaTitle: post.title,
      metaDescription: post.excerpt,
      canonicalPath: `/blog/${post.slug}/`,
      ogType: 'article',
      post: post,
    });
  }

  getAllPosts() {
    const postsDir = path.join(__dirname, 'posts');

    if (!fs.existsSync(postsDir)) {
      return [];
    }

    // Load only Markdown posts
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
