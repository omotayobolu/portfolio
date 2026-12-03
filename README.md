# Boluwatife Omotayo - Portfolio

Personal portfolio website showcasing my work as a Software Engineer.

## About

I'm a full-stack developer with 3+ years of experience building web applications. I specialize in React, TypeScript, Node.js, and full-stack development. Currently graduating with a BSc in Computer Engineering (Hons) from Obafemi Awolowo University (OAU) in December 2026 and open to software engineering opportunities.

## Tech Stack

This portfolio is built with:

- **HTML5** - Semantic markup
- **CSS3** - Custom styling with modern features
- **Vanilla JavaScript** - Dynamic content rendering
- **Static hosting** - No build process required

## Features

- 📱 Fully responsive design (mobile-first approach)
- ♿ Accessibility-focused (ARIA labels, semantic HTML, proper heading hierarchy)
- 🎨 Clean, modern dark theme
- ⚡ Fast loading with optimized assets
- 🔍 SEO-optimized with meta tags and sitemap
- 🎯 Projects rendered dynamically from JavaScript

## Project Structure

```
.
├── index.html          # Main HTML file
├── styles.css          # Styling
├── script.js           # DOM manipulation and event handlers
├── projects.js         # Project data
├── robots.txt          # Search engine crawler rules
├── sitemap.xml         # Sitemap for SEO
├── assets/
│   ├── *.svg           # Project placeholder images
│   ├── timbu.png       # Project screenshot
│   └── Boluwatife_Omotayo_Resume.pdf
└── favicon.ico
```

## Sections

1. **About** - Introduction and call-to-action buttons
2. **Skills** - Technical skills organized by category (Frontend, Backend, AI/LLM, Cloud/DevOps)
3. **Experience** - Work history with detailed responsibilities
4. **Projects** - Featured projects with descriptions, roles, and tech stacks
5. **Contact** - Ways to get in touch

## Running Locally

Since this is a static site, you can:

1. **Option 1:** Open `index.html` directly in a browser
2. **Option 2:** Use a local server:
   ```bash
   # With Python 3
   python -m http.server 8000
   
   # With Node.js
   npx serve
   
   # With PHP
   php -S localhost:8000
   ```

Then visit `http://localhost:8000`

## Featured Projects

### ArchiVita
AI-powered health records platform with medical Q&A chat, medication tracking, and EHR integrations.
- **Stack:** React, TypeScript, Supabase, PostgreSQL, LLMs, PWA
- **Live:** [archivita.ai](https://archivita.ai)

### Shortlistly
AI-powered job board with resume matching using vector embeddings and cosine similarity.
- **Stack:** React, TypeScript, Express, PostgreSQL, Pinecone, OpenRouter
- **Code:** [github.com/omotayobolu/shortlistly](https://github.com/omotayobolu/shortlistly)

### Timbu Store
Modern e-commerce storefront with product browsing and cart management.
- **Stack:** Next.js, TypeScript, Tailwind CSS
- **Live:** [timbu-stores.vercel.app](https://timbu-stores.vercel.app/)
- **Code:** [github.com/omotayobolu/timbu-store](https://github.com/omotayobolu/timbu-store)

## Adding New Projects

To add a new project, update `projects.js`:

```javascript
{
  id: 4,
  image: "./assets/project-name.png",
  name: "Project Name",
  description: "Brief 2-3 line description of the project",
  role: "Your role (e.g., Full-stack developer)",
  github: "https://github.com/username/repo", // or null if private
  live: "https://project-url.com", // or null if not deployed
  tools: ["React", "Node.js", "PostgreSQL"]
}
```

## Contact

- **Email:** omotayodaniel10@gmail.com
- **GitHub:** [github.com/omotayobolu](https://github.com/omotayobolu)
- **LinkedIn:** [linkedin.com/in/omotayo-boluwatife-b56284203](https://linkedin.com/in/omotayo-boluwatife-b56284203)
- **X (Twitter):** [@bolu_xy](https://twitter.com/bolu_xy)

## License

© 2026 Boluwatife Omotayo. All rights reserved.
