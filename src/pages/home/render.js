const { defaultRenderer } = require('../../utils/nunjucks');

class HomeRenderer {
    constructor() {
        // Using centralized Nunjucks renderer
        this.renderer = defaultRenderer;
    }

    render() {
        return this.renderer.render('home/content.njk', {
            title: 'Home',
            profile: this.getProfileData(),
            featuredProjects: this.getFeaturedProjects(),
            recentPosts: this.getRecentPosts()
        });
    }

    getProfileData() {
        return {
            name: 'Mario Calín Sánchez',
            title: 'Software Engineer',
            bio: 'I\'m a passionate developer focused on creating innovative web solutions. I specialize in JavaScript, React, and Node.js, and enjoy tackling new technical challenges.',
            avatar: '/assets/avatar.jpg',
            social: {
                github: 'https://github.com/your-username',
                linkedin: 'https://linkedin.com/in/your-profile',
                twitter: 'https://twitter.com/your-username',
                email: 'your@email.com'
            }
        };
    }

    getFeaturedProjects() {
        return [
            {
                title: 'Project 1',
                description: 'A web application developed with React and Node.js',
                technologies: ['React', 'Node.js', 'MongoDB'],
                github: 'https://github.com/your-username/project1',
                demo: 'https://project1-demo.com',
                image: '/assets/project1.jpg'
            },
            {
                title: 'Project 2',
                description: 'Management system developed with Vue.js',
                technologies: ['Vue.js', 'Express', 'PostgreSQL'],
                github: 'https://github.com/your-username/project2',
                demo: 'https://project2-demo.com',
                image: '/assets/project2.jpg'
            }
        ];
    }

    getRecentPosts() {
        // In a real implementation, this would read from the blog posts
        return [
            {
                title: 'My first blog post',
                excerpt: 'Welcome to my personal blog where I\'ll share experiences...',
                date: '2024-10-10',
                slug: 'mi-primer-post'
            }
        ];
    }
}

module.exports = HomeRenderer;
