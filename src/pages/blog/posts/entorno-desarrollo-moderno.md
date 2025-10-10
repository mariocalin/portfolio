---
title: "Setting up a modern development environment"
slug: "setting-up-modern-development-environment"
date: "2024-10-15"
excerpt: "Complete guide to setting up an efficient development environment with the best tools of 2024."
readingTime: "8"
tags: ["tools", "productivity", "setup", "vscode"]
---

# Setting up a modern development environment

A good development environment can make the difference between being productive and constantly getting frustrated. In this post I share my current setup.

## Code editor

### VS Code + Essential extensions

My favorite editor is still **VS Code** because of its extension ecosystem:

1. **Prettier** - Automatic formatting
2. **ESLint** - Static code analysis
3. **GitLens** - Git superpowers
4. **Auto Rename Tag** - Synchronizes HTML tags
5. **Bracket Pair Colorizer** - Bracket visualization

## Enhanced terminal

### Oh My Zsh + Plugins

```bash
# Basic installation
sh -c "$(curl -fsSL https://raw.githubusercontent.com/ohmyzsh/ohmyzsh/master/tools/install.sh)"

# Recommended plugins
plugins=(
  git
  node
  npm
  yarn
  docker
  docker-compose
)
```

### Powerlevel10k theme

A theme that shows useful contextual information:
- Current Git branch
- Change status
- Node.js version
- Command execution time

## Node.js version management

### NVM (Node Version Manager)

```bash
# Install latest LTS
nvm install --lts
nvm use --lts
nvm alias default node

# Switch between versions per project
echo "18.17.0" > .nvmrc
nvm use
```

## Git configuration

### Useful aliases

```bash
git config --global alias.co checkout
git config --global alias.br branch
git config --global alias.ci commit
git config --global alias.st status
git config --global alias.unstage 'reset HEAD --'
git config --global alias.last 'log -1 HEAD'
git config --global alias.visual '!gitk'
```

### Signature configuration

```bash
git config --global user.name "Your Name"
git config --global user.email "your@email.com"
git config --global init.defaultBranch main
```

## Additional tools

| Tool | Purpose | Link |
|------|---------|------|
| **Postman** | API Testing | [postman.com](https://postman.com) |
| **Docker Desktop** | Containerization | [docker.com](https://docker.com) |
| **Figma** | UI/UX Design | [figma.com](https://figma.com) |

## Automation scripts

### Useful Package.json

```json
{
  "scripts": {
    "dev": "npm run clean && npm run build:watch",
    "build": "npm run clean && npm run build:prod",
    "clean": "rm -rf dist",
    "lint": "eslint . --fix",
    "format": "prettier --write .",
    "test": "jest",
    "test:watch": "jest --watch"
  }
}
```

---

**What's your favorite setup?** I'd love to know about the tools you use in your daily workflow. Share it in the comments!