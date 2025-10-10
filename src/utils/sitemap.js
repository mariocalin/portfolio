const fs = require('fs');
const path = require('path');

/**
 * Sitemap generator utility
 * Generates XML sitemap for static site
 */
class SitemapGenerator {
    constructor(baseUrl = 'https://yourportfolio.com') {
        this.baseUrl = baseUrl.replace(/\/$/, ''); // Remove trailing slash
        this.urls = [];
    }

    /**
     * Add a URL to the sitemap
     * @param {Object} urlData - URL information
     * @param {string} urlData.loc - The URL path (without domain)
     * @param {string} urlData.lastmod - Last modification date (YYYY-MM-DD)
     * @param {string} urlData.changefreq - Change frequency (always|hourly|daily|weekly|monthly|yearly|never)
     * @param {string} urlData.priority - Priority (0.0 to 1.0)
     */
    addUrl(urlData) {
        const url = {
            loc: this.baseUrl + urlData.loc,
            lastmod: urlData.lastmod || this.getCurrentDate(),
            changefreq: urlData.changefreq || 'monthly',
            priority: urlData.priority || '0.5'
        };
        this.urls.push(url);
    }

    /**
     * Add multiple URLs at once
     * @param {Array} urlsArray - Array of URL objects
     */
    addUrls(urlsArray) {
        urlsArray.forEach(url => this.addUrl(url));
    }

    /**
     * Get current date in YYYY-MM-DD format
     * @returns {string} Current date
     */
    getCurrentDate() {
        return new Date().toISOString().split('T')[0];
    }

    /**
     * Generate XML sitemap content
     * @returns {string} XML sitemap content
     */
    generateXML() {
        const header = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`;
        
        const footer = `</urlset>`;
        
        const urlsXML = this.urls.map(url => `    <url>
        <loc>${this.escapeXML(url.loc)}</loc>
        <lastmod>${url.lastmod}</lastmod>
        <changefreq>${url.changefreq}</changefreq>
        <priority>${url.priority}</priority>
    </url>`).join('\n');
        
        return `${header}\n${urlsXML}\n${footer}`;
    }

    /**
     * Escape XML special characters
     * @param {string} str - String to escape
     * @returns {string} Escaped string
     */
    escapeXML(str) {
        return str
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    /**
     * Save sitemap to file
     * @param {string} outputPath - Path where to save the sitemap
     */
    saveTo(outputPath) {
        const xml = this.generateXML();
        fs.writeFileSync(outputPath, xml, 'utf8');
    }

    /**
     * Clear all URLs
     */
    clear() {
        this.urls = [];
    }

    /**
     * Get all URLs
     * @returns {Array} Array of URL objects
     */
    getUrls() {
        return [...this.urls];
    }
}

/**
 * Generate sitemap for the portfolio site
 * @param {string} baseUrl - Base URL of the site
 * @param {Array} posts - Array of blog posts
 * @param {string} outputPath - Where to save the sitemap
 * @param {Object} config - Site configuration (optional)
 */
function generatePortfolioSitemap(baseUrl, posts = [], outputPath, config = null) {
    const sitemap = new SitemapGenerator(baseUrl);
    
    // Load config or use defaults
    let sitemapConfig = {
        changefreq: {
            home: 'weekly',
            blog: 'daily',
            curriculum: 'monthly',
            posts: 'monthly'
        },
        priority: {
            home: '1.0',
            blog: '0.8',
            curriculum: '0.8',
            posts: '0.7'
        }
    };
    
    if (config && config.sitemap) {
        sitemapConfig = { ...sitemapConfig, ...config.sitemap };
    }
    
    // Add main pages
    sitemap.addUrl({
        loc: '/',
        changefreq: sitemapConfig.changefreq.home,
        priority: sitemapConfig.priority.home
    });
    
    sitemap.addUrl({
        loc: '/blog/',
        changefreq: sitemapConfig.changefreq.blog,
        priority: sitemapConfig.priority.blog
    });
    
    sitemap.addUrl({
        loc: '/curriculum/',
        changefreq: sitemapConfig.changefreq.curriculum,
        priority: sitemapConfig.priority.curriculum
    });
    
    // Add blog posts
    posts.forEach(post => {
        sitemap.addUrl({
            loc: `/blog/${post.slug}/`,
            lastmod: post.date,
            changefreq: sitemapConfig.changefreq.posts,
            priority: sitemapConfig.priority.posts
        });
    });
    
    // Save sitemap
    sitemap.saveTo(outputPath);
    
    console.log(`🗺️  Sitemap generated with ${sitemap.getUrls().length} URLs`);
    
    return sitemap;
}

module.exports = {
    SitemapGenerator,
    generatePortfolioSitemap
};