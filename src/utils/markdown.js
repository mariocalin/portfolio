const fs = require('fs');
const path = require('path');
const { marked } = require('marked');

/**
 * Parsea un archivo Markdown con frontmatter
 * @param {string} content - Contenido del archivo Markdown
 * @returns {Object} - Objeto con metadata y contenido HTML
 */
function parseMarkdownWithFrontmatter(content) {
    const frontmatterRegex = /^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/;
    const match = content.match(frontmatterRegex);
    
    if (!match) {
        // Si no hay frontmatter, devolver solo el contenido
        return {
            metadata: {},
            content: marked(content)
        };
    }
    
    const [, frontmatter, markdown] = match;
    const metadata = parseFrontmatter(frontmatter);
    const htmlContent = marked(markdown);
    
    return {
        metadata,
        content: htmlContent
    };
}

/**
 * Parsea el frontmatter YAML simple
 * @param {string} frontmatter - String del frontmatter
 * @returns {Object} - Objeto con los metadatos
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
        
        // Remover comillas si existen
        if ((value.startsWith('"') && value.endsWith('"')) || 
            (value.startsWith("'") && value.endsWith("'"))) {
            value = value.slice(1, -1);
        }
        
        // Parsear arrays simples
        if (value.startsWith('[') && value.endsWith(']')) {
            value = value.slice(1, -1)
                .split(',')
                .map(item => item.trim().replace(/"/g, ''));
        }
        
        metadata[key] = value;
    }
    
    return metadata;
}

/**
 * Lee y procesa un archivo Markdown
 * @param {string} filePath - Ruta al archivo Markdown
 * @returns {Object} - Post procesado con metadata y contenido
 */
function loadMarkdownPost(filePath) {
    try {
        const content = fs.readFileSync(filePath, 'utf-8');
        const { metadata, content: htmlContent } = parseMarkdownWithFrontmatter(content);
        
        // Generar slug desde el nombre del archivo si no existe
        if (!metadata.slug) {
            metadata.slug = path.basename(filePath, '.md');
        }
        
        return {
            ...metadata,
            content: htmlContent,
            filePath
        };
    } catch (error) {
        console.error(`Error loading markdown post ${filePath}:`, error.message);
        return null;
    }
}

/**
 * Carga todos los posts Markdown de un directorio
 * @param {string} postsDir - Directorio de posts
 * @returns {Array} - Array de posts procesados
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
 * Configura marked con opciones personalizadas
 */
function configureMarkdown() {
    marked.setOptions({
        highlight: function(code, lang) {
            // Aquí podrías integrar highlight.js si quisieras
            return code;
        },
        langPrefix: 'hljs language-',
        breaks: true,
        gfm: true
    });
}

// Configurar marked al cargar el módulo
configureMarkdown();

module.exports = {
    parseMarkdownWithFrontmatter,
    loadMarkdownPost,
    loadAllMarkdownPosts,
    configureMarkdown
};