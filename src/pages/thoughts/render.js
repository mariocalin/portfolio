const fs = require('fs');
const path = require('path');
const { defaultRenderer } = require('../../utils/nunjucks');

class ThoughtsRenderer {
    constructor() {
        this.renderer = defaultRenderer;
    }

    renderThoughtsIndex() {
        const thoughts = this.getAllThoughts();
        
        return this.renderer.render('thoughts/index.njk', {
            title: 'Quick Thoughts',
            currentPage: 'thoughts',
            thoughts: thoughts,
            totalCount: thoughts.length,
        });
    }

    renderSingleThought(thoughtId) {
        const thought = this.getThoughtById(thoughtId);
        
        if (!thought) {
            throw new Error(`Thought with id ${thoughtId} not found`);
        }

        return this.renderer.render('thoughts/thought.njk', {
            title: `${thought.text.substring(0, 60)}... - Quick Thoughts`,
            currentPage: 'thoughts',
            thought: thought,
        });
    }

    getAllThoughts() {
        const thoughtsDataPath = path.join(__dirname, 'thoughts-data.json');
        
        if (!fs.existsSync(thoughtsDataPath)) {
            console.warn('Thoughts data file not found');
            return [];
        }

        try {
            const thoughtsData = JSON.parse(fs.readFileSync(thoughtsDataPath, 'utf8'));
            
            // Sort thoughts by date (newest first)
            return thoughtsData.thoughts.sort((a, b) => new Date(b.date) - new Date(a.date));
        } catch (error) {
            console.error('Error loading thoughts data:', error);
            return [];
        }
    }

    getThoughtById(thoughtId) {
        const thoughts = this.getAllThoughts();
        return thoughts.find(t => t.id === thoughtId);
    }
}

module.exports = ThoughtsRenderer;