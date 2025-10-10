const { defaultRenderer } = require('../../utils/nunjucks');

class CurriculumRenderer {
    constructor() {
        this.renderer = defaultRenderer;
    }

    render() {
        return this.renderer.render('curriculum/content.njk', {
            title: 'Resume',
            profile: this.getProfileData(),
            experience: this.getExperienceData(),
            education: this.getEducationData(),
            skills: this.getSkillsData()
        });
    }

    getProfileData() {
        return {
            name: 'Your Name',
            title: 'Full Stack Developer',
            email: 'your@email.com',
            phone: '+1 123 456 789',
            location: 'City, Country',
            website: 'https://yourportfolio.com',
            linkedin: 'https://linkedin.com/in/your-profile',
            github: 'https://github.com/your-username',
            summary: 'Passionate developer with experience in modern web technologies...'
        };
    }

    getExperienceData() {
        return [
            {
                company: 'Current Company',
                position: 'Senior Developer',
                startDate: '2022',
                endDate: 'Present',
                description: 'Development of web applications with React, Node.js and PostgreSQL...',
                achievements: [
                    'Implemented microservices architecture that improved performance by 40%',
                    'Led a team of 3 junior developers'
                ]
            }
        ];
    }

    getEducationData() {
        return [
            {
                institution: 'University/Bootcamp',
                degree: 'Computer Science Degree',
                startDate: '2018',
                endDate: '2022',
                description: 'Specialization in software development and databases'
            }
        ];
    }

    getSkillsData() {
        return {
            technical: [
                { name: 'JavaScript', level: 90 },
                { name: 'React', level: 85 },
                { name: 'Node.js', level: 80 },
                { name: 'PostgreSQL', level: 75 }
            ],
            soft: [
                'Teamwork',
                'Effective communication',
                'Problem solving',
                'Critical thinking'
            ]
        };
    }
}

module.exports = CurriculumRenderer;