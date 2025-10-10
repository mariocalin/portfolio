#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Function to generate slug from title
function generateSlug(title) {
    return title
        .toLowerCase()
        .replace(/[áéíóúñü]/g, char => {
            const replacements = { 'á': 'a', 'é': 'e', 'í': 'i', 'ó': 'o', 'ú': 'u', 'ñ': 'n', 'ü': 'u' };
            return replacements[char] || char;
        })
        .replace(/[^a-z0-9\s-]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-')
        .replace(/^-|-$/g, '');
}

// Function to generate current date
function getCurrentDate() {
    return new Date().toISOString().split('T')[0];
}

// Template for new post
function createPostTemplate(title, slug, excerpt = '', tags = []) {
    return `---
title: "${title}"
slug: "${slug}"
date: "${getCurrentDate()}"
excerpt: "${excerpt}"
readingTime: "5"
tags: [${tags.map(tag => `"${tag}"`).join(', ')}]
---

# ${title}

Your content goes here...

## Introduction

Write an engaging introduction for your post.

## Main content

### Subtitle 1

Develop your main ideas.

### Subtitle 2

Continue with more content.

## Conclusion

Close with a reflection or call to action.

---

*What do you think about this topic? I'd love to hear your perspective.*
`;
}

// Main function
function createNewPost() {
    const args = process.argv.slice(2);
    
    if (args.length === 0) {
        console.log('📝 Markdown Post Creator');
        console.log('Usage: node scripts/new-post.js "Post title" [tag1,tag2,tag3]');
        console.log('Example: node scripts/new-post.js "My new post" javascript,tutorial');
        console.log('\nThe post will be created as a .md file with YAML frontmatter');
        process.exit(1);
    }
    
    const title = args[0];
    const tags = args[1] ? args[1].split(',').map(tag => tag.trim()) : [];
    const slug = generateSlug(title);
    
    const postsDir = path.join(__dirname, '../src/pages/blog/posts');
    const filePath = path.join(postsDir, `${slug}.md`);
    
    // Check if file already exists
    if (fs.existsSync(filePath)) {
        console.error(`❌ Error: A post with slug "${slug}" already exists`);
        process.exit(1);
    }
    
    // Create post content
    const content = createPostTemplate(title, slug, '', tags);
    
    try {
        fs.writeFileSync(filePath, content, 'utf8');
        console.log(`✅ Post created successfully: ${filePath}`);
        console.log(`📝 Slug: ${slug}`);
        console.log(`🏷️  Tags: ${tags.join(', ') || 'none'}`);
        console.log(`\n📖 You can now edit the file and run 'yarn node main.js' to generate the site.`);
    } catch (error) {
        console.error(`❌ Error creating post: ${error.message}`);
        process.exit(1);
    }
}

// Execute if called directly
if (require.main === module) {
    createNewPost();
}

module.exports = { createNewPost, generateSlug };