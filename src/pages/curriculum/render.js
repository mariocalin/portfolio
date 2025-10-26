const { defaultRenderer } = require('../../utils/nunjucks');
const curriculumData = require('./curriculum-data.json');

class CurriculumRenderer {
  constructor() {
    this.renderer = defaultRenderer;
  }

  render() {
    return this.renderer.render('curriculum/content.njk', {
      title: 'Resume',
      currentPage: 'curriculum',
      profile: curriculumData.profile,
      experience: curriculumData.experience,
      education: curriculumData.education,
      achievements: curriculumData.achievements,
      skills: curriculumData.skills,
    });
  }
}

module.exports = CurriculumRenderer;
