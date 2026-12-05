const { defaultRenderer } = require('../../utils/nunjucks');
const curriculumData = require('./curriculum-data.json');
const siteConfig = require('../../../site.config.json');

class CurriculumRenderer {
  constructor() {
    this.renderer = defaultRenderer;
  }

  render() {
    return this.renderer.render('curriculum/content.njk', {
      title: 'Resume',
      currentPage: 'curriculum',
      metaTitle: `${curriculumData.profile.name} - ${curriculumData.profile.title}`,
      metaDescription: curriculumData.profile.summary,
      canonicalPath: '/curriculum/',
      profile: curriculumData.profile,
      experience: curriculumData.experience,
      education: curriculumData.education,
      achievements: curriculumData.achievements,
      skills: curriculumData.skills,
      jsonLd: JSON.stringify(this.buildJsonLd(), null, 2),
    });
  }

  /**
   * Builds a schema.org Person JSON-LD payload so recruiting bots and AI
   * crawlers can parse the resume without scraping the rendered HTML.
   */
  buildJsonLd() {
    const { profile, experience, education, skills } = curriculumData;
    const currentJobs = experience.filter(job => /current|present/i.test(job.endDate));
    const knowsAbout = Object.values(skills.technical)
      .flat()
      .map(skill => skill.name);

    return {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: profile.name,
      jobTitle: profile.title,
      description: profile.summary,
      email: `mailto:${profile.email}`,
      url: `${siteConfig.site.baseUrl}/curriculum/`,
      sameAs: [profile.linkedin, profile.github],
      address: {
        '@type': 'PostalAddress',
        addressLocality: profile.location,
      },
      worksFor: currentJobs.map(job => ({
        '@type': 'Organization',
        name: job.company,
      })),
      alumniOf: education.map(edu => ({
        '@type': 'EducationalOrganization',
        name: edu.institution,
      })),
      knowsAbout,
    };
  }
}

module.exports = CurriculumRenderer;
