const nunjucks = require('nunjucks');
const path = require('path');

/**
 * Nunjucks rendering utility
 * Provides a centralized way to configure and render Nunjucks templates
 */
class NunjucksRenderer {
    constructor(options = {}) {
        const defaultOptions = {
            templatesPath: 'src/pages',
            autoescape: true,
            throwOnUndefined: false,
            trimBlocks: true,
            lstripBlocks: true,
            watch: false
        };

        this.options = { ...defaultOptions, ...options };
        this.env = this.createEnvironment();
        this.setupFilters();
        this.setupGlobals();
    }

    /**
     * Create and configure the Nunjucks environment
     * @returns {nunjucks.Environment} Configured Nunjucks environment
     */
    createEnvironment() {
        const env = nunjucks.configure(this.options.templatesPath, {
            autoescape: this.options.autoescape,
            throwOnUndefined: this.options.throwOnUndefined,
            trimBlocks: this.options.trimBlocks,
            lstripBlocks: this.options.lstripBlocks,
            watch: this.options.watch
        });

        return env;
    }

    /**
     * Setup custom filters for Nunjucks
     */
    setupFilters() {
        // Date formatting filter
        this.env.addFilter('dateFormat', function(date, format = 'YYYY-MM-DD') {
            if (!date) return '';
            const d = new Date(date);
            
            switch (format) {
                case 'readable':
                    return d.toLocaleDateString('en-US', { 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                    });
                case 'short':
                    return d.toLocaleDateString('en-US', { 
                        year: 'numeric', 
                        month: 'short', 
                        day: 'numeric' 
                    });
                default:
                    return d.toISOString().split('T')[0];
            }
        });

        // Truncate text filter
        this.env.addFilter('truncate', function(str, length = 100, suffix = '...') {
            if (!str || str.length <= length) return str;
            return str.substring(0, length).trim() + suffix;
        });

        // Slug generation filter
        this.env.addFilter('slug', function(str) {
            if (!str) return '';
            return str
                .toLowerCase()
                .replace(/[áéíóúñü]/g, char => {
                    const replacements = { 'á': 'a', 'é': 'e', 'í': 'i', 'ó': 'o', 'ú': 'u', 'ñ': 'n', 'ü': 'u' };
                    return replacements[char] || char;
                })
                .replace(/[^a-z0-9\s-]/g, '')
                .replace(/\s+/g, '-')
                .replace(/-+/g, '-')
                .replace(/^-|-$/g, '');
        });

                // HTML safe filter (alternative to |safe)
        this.env.addFilter('html', function(str) {
            return new nunjucks.runtime.SafeString(str);
        });

        // URL encoding filter
        this.env.addFilter('url_encode', function(str) {
            if (!str) return '';
            return encodeURIComponent(str);
        });
    }

    /**
     * Setup global variables for Nunjucks templates
     */
    setupGlobals() {
        // Current year for footer copyright
        this.env.addGlobal('currentYear', new Date().getFullYear());

        // Environment info
        this.env.addGlobal('isDevelopment', process.env.NODE_ENV !== 'production');
        this.env.addGlobal('isProduction', process.env.NODE_ENV === 'production');

        // Site configuration
        try {
            const siteConfig = require('../../site.config.json');
            this.env.addGlobal('site', siteConfig.site);
        } catch (error) {
            console.warn('Could not load site configuration, using defaults');
            this.env.addGlobal('site', {
                name: 'My Portfolio',
                baseUrl: 'https://yourportfolio.com',
                description: 'Personal portfolio and blog'
            });
        }

        // Utility functions (continued from above)
        this.env.addGlobal('range', function(start, end) {
            const result = [];
            for (let i = start; i <= end; i++) {
                result.push(i);
            }
            return result;
        });

        this.env.addGlobal('formatDate', function(date, format = 'readable') {
            if (!date) return '';
            const d = new Date(date);
            
            switch (format) {
                case 'readable':
                    return d.toLocaleDateString('en-US', { 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                    });
                case 'short':
                    return d.toLocaleDateString('en-US', { 
                        year: 'numeric', 
                        month: 'short', 
                        day: 'numeric' 
                    });
                case 'iso':
                    return d.toISOString().split('T')[0];
                default:
                    return d.toLocaleDateString();
            }
        });
    }

    /**
     * Render a template with data
     * @param {string} templatePath - Path to the template file
     * @param {Object} data - Data to pass to the template
     * @returns {string} Rendered HTML
     */
    render(templatePath, data = {}) {
        try {
            const template = this.env.getTemplate(templatePath);
            return template.render(data);
        } catch (error) {
            console.error(`Error rendering template ${templatePath}:`, error.message);
            throw error;
        }
    }

    /**
     * Render a string template with data
     * @param {string} templateString - Template string
     * @param {Object} data - Data to pass to the template
     * @returns {string} Rendered HTML
     */
    renderString(templateString, data = {}) {
        try {
            return this.env.renderString(templateString, data);
        } catch (error) {
            console.error('Error rendering template string:', error.message);
            throw error;
        }
    }

    /**
     * Add a custom filter
     * @param {string} name - Filter name
     * @param {Function} filterFunction - Filter function
     */
    addFilter(name, filterFunction) {
        this.env.addFilter(name, filterFunction);
    }

    /**
     * Add a global variable or function
     * @param {string} name - Global name
     * @param {*} value - Global value
     */
    addGlobal(name, value) {
        this.env.addGlobal(name, value);
    }

    /**
     * Get the Nunjucks environment instance
     * @returns {nunjucks.Environment} Nunjucks environment
     */
    getEnvironment() {
        return this.env;
    }
}

/**
 * Create a singleton instance of NunjucksRenderer
 * @param {Object} options - Configuration options
 * @returns {NunjucksRenderer} Renderer instance
 */
function createRenderer(options = {}) {
    return new NunjucksRenderer(options);
}

/**
 * Default renderer instance
 */
const defaultRenderer = new NunjucksRenderer();

module.exports = {
    NunjucksRenderer,
    createRenderer,
    defaultRenderer,
    
    // Convenience methods using default renderer
    render: (templatePath, data) => defaultRenderer.render(templatePath, data),
    renderString: (templateString, data) => defaultRenderer.renderString(templateString, data),
    addFilter: (name, filterFunction) => defaultRenderer.addFilter(name, filterFunction),
    addGlobal: (name, value) => defaultRenderer.addGlobal(name, value)
};