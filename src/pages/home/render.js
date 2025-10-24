const { defaultRenderer } = require('../../utils/nunjucks');
const fs = require('fs');
const path = require('path');

class HomeRenderer {
  constructor() {
    // Using centralized Nunjucks renderer
    this.renderer = defaultRenderer;
  }

  render() {
    return this.renderer.render('home/content.njk', {
      title: 'Home',
      currentPage: 'home',
      profile: this.getProfileData(),
      featuredProjects: this.getFeaturedProjects(),
      recentPosts: this.getRecentPosts(),
    });
  }

  getProfileData() {
      const profilePath = path.join(__dirname, 'profile-data.json');
      const profileData = fs.readFileSync(profilePath, 'utf8');
      const parsedData = JSON.parse(profileData);
      
      return parsedData.profile;    
  }

  getFeaturedProjects() {
    try {
      const projectsPath = path.join(__dirname, 'featured-projects.json');
      const projectsData = fs.readFileSync(projectsPath, 'utf8');
      const parsedData = JSON.parse(projectsData);
      return parsedData.projects;
    } catch (error) {
      console.error('Error loading featured projects:', error);
      // Fallback to empty array if JSON file is not found or invalid
      return [];
    }
  }

  getRecentPosts() {
    try {
      const postsPath = path.join(__dirname, 'recent-posts.json');
      const postsData = fs.readFileSync(postsPath, 'utf8');
      const parsedData = JSON.parse(postsData);
      return parsedData.recentPosts;
    } catch (error) {
      console.error('Error loading recent posts:', error);
      // Fallback to empty array if JSON file is not found or invalid
      return [];
    }
  }
}

module.exports = HomeRenderer;
