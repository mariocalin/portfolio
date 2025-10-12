# Nunjucks Utility Documentation

This utility provides a centralized way to handle Nunjucks template rendering with additional features like custom filters and global variables.

## Usage

### Basic rendering

```javascript
const { render, renderString } = require('../utils/nunjucks');

// Render a template file
const html = render('blog/post.njk', {
  post: { title: 'My Post', content: 'Content here' },
});

// Render a template string
const html2 = renderString('<h1>{{ title }}</h1>', { title: 'Hello' });
```

### Using the class directly

```javascript
const { NunjucksRenderer, createRenderer } = require('../utils/nunjucks');

// Use default instance
const renderer = new NunjucksRenderer();

// Create custom instance
const customRenderer = createRenderer({
  templatesPath: 'custom/path',
  autoescape: false,
});
```

## Available Filters

### `dateFormat`

Formats dates in different styles:

- `readable`: "October 10, 2024"
- `short`: "Oct 10, 2024"
- default: "2024-10-10"

```nunjucks
{{ post.date | dateFormat('readable') }}
{{ post.date | dateFormat('short') }}
{{ post.date | dateFormat }}
```

### `truncate`

Truncates text to specified length:

```nunjucks
{{ post.excerpt | truncate(150) }}
{{ post.excerpt | truncate(100, '...') }}
```

### `slug`

Generates URL-friendly slugs:

```nunjucks
{{ post.title | slug }}
<!-- "My Post Title" becomes "my-post-title" -->
```

### `html` (safe)

Renders HTML without escaping:

```nunjucks
{{ post.content | html }}
```

## Global Variables

### Automatic globals

- `currentYear`: Current year (e.g., 2024)
- `isDevelopment`: true if NODE_ENV !== 'production'
- `isProduction`: true if NODE_ENV === 'production'

### Global functions

- `range(start, end)`: Generate array of numbers
- `formatDate(date, format)`: Format date (same as filter)

```nunjucks
<p>&copy; {{ currentYear }} My Company</p>

{% if isDevelopment %}
<div class="debug">Development mode</div>
{% endif %}

{% for i in range(1, 5) %}
<span>{{ i }}</span>
{% endfor %}
```

## Custom Configuration

### Adding custom filters

```javascript
const { addFilter } = require('../utils/nunjucks');

addFilter('uppercase', function (str) {
  return str.toUpperCase();
});
```

### Adding global variables

```javascript
const { addGlobal } = require('../utils/nunjucks');

addGlobal('siteName', 'My Portfolio');
addGlobal('version', '1.0.0');
```

## Examples in Templates

### Blog post with formatted date

```nunjucks
<article>
    <h1>{{ post.title }}</h1>
    <time datetime="{{ post.date }}">
        Published on {{ post.date | dateFormat('readable') }}
    </time>
    <div>{{ post.content | html }}</div>
</article>
```

### Project list with truncated descriptions

```nunjucks
{% for project in projects %}
<div class="project">
    <h3>{{ project.title }}</h3>
    <p>{{ project.description | truncate(200) }}</p>
    <a href="/projects/{{ project.title | slug }}">Read more</a>
</div>
{% endfor %}
```

### Footer with current year

```nunjucks
<footer>
    <p>&copy; {{ currentYear }} {{ siteName }}. All rights reserved.</p>
</footer>
```
