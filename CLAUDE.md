# CLAUDE.md - AI Assistant Guide for Orange County 311

## Project Overview

This is the **Orange County 311 Web Application** - a public-facing website that provides residents access to county services and features RAI (Resident AI), an AI-powered chatbot assistant.

**Live Purpose**: Enable Orange County, Florida residents to:
- Access information about county services (garbage, roads, utilities, parks, permits, code enforcement)
- Get instant answers via the RAI chatbot
- Quickly contact the 311 helpline: (407) 836-3111

## Codebase Structure

```
311/
├── index.html      # Main HTML page - entry point
├── styles.css      # All CSS styling (responsive design)
├── app.js          # JavaScript application logic (chatbot)
└── CLAUDE.md       # This file
```

### File Descriptions

| File | Purpose | Lines |
|------|---------|-------|
| `index.html` | Page structure: header, RAI section, services grid, footer | ~90 |
| `styles.css` | Complete styling with mobile-responsive breakpoints | ~300 |
| `app.js` | RAI chatbot logic, CustomGPT integration placeholder | ~265 |

## Architecture

### Frontend Stack
- **Pure HTML5/CSS3/JavaScript** - No frameworks or build tools
- **Font Awesome 6.4.0** - Icons (loaded via CDN)
- **Mobile-first responsive design** - Breakpoints at 768px and 480px

### Key Components

1. **Header** (`index.html:12-19`)
   - Sticky navigation with phone link button
   - Brand: "Orange County 311"

2. **RAI Chatbot Section** (`index.html:21-42`, `app.js`)
   - Hero section with gradient background (#ff6b35 → #ff8c5a → #ffa366)
   - Chat interface dynamically injected on "Start Chat" click
   - Placeholder for CustomGPT API integration

3. **Services Grid** (`index.html:44-74`)
   - 6 service category cards in responsive grid
   - Categories: Garbage & Recycling, Roads & Traffic, Water & Utilities, Parks & Recreation, Permits & Licenses, Code Enforcement

4. **Footer** (`index.html:78-85`)
   - Copyright and phone contact

## Development Workflow

### Running Locally
Since this is a static site with no build process:
```bash
# Option 1: Python HTTP server
python3 -m http.server 8000

# Option 2: Node.js http-server
npx http-server

# Option 3: VS Code Live Server extension
# Right-click index.html → "Open with Live Server"
```

### No Build Required
- No npm/yarn dependencies
- No transpilation or bundling
- Direct browser testing

## Code Conventions

### HTML
- Semantic HTML5 elements (`<header>`, `<main>`, `<section>`, `<footer>`)
- Accessibility: `aria-label` on interactive elements
- External resources use CDN links

### CSS
- BEM-like class naming (`.rai-section`, `.service-card`)
- CSS custom properties NOT used (inline color values)
- **Color Palette**:
  - Primary Orange: `#ff6b35`
  - Secondary Orange: `#ff8c5a`
  - Dark Navy: `#1a1a2e`
  - Background Gray: `#f5f5f5`
- Responsive breakpoints: 768px (tablet), 480px (mobile)
- Animations: `float` keyframes for icons, `fadeIn` for messages

### JavaScript
- ES6+ vanilla JavaScript (no frameworks)
- JSDoc comments on all functions
- Global functions (not module-based)
- XSS protection via `escapeHtml()` function (`app.js:242-246`)
- DOM manipulation via `innerHTML` for dynamic content

### Key Functions in app.js

| Function | Purpose |
|----------|---------|
| `initializeCustomGPT()` | Placeholder for CustomGPT widget setup |
| `startChat()` | Injects chat interface into DOM |
| `sendMessage()` | Handles user message submission |
| `handleKeyPress(event)` | Enter key handler for chat input |
| `escapeHtml(text)` | XSS prevention utility |
| `loadCustomGPT(config)` | API for CustomGPT integration |

## Integration Points

### CustomGPT Integration (TODO)
The chatbot is designed for CustomGPT integration. To enable:

1. Configure in `app.js:initializeCustomGPT()`:
```javascript
const script = document.createElement('script');
script.src = 'https://your-customgpt-widget-url.js';
document.body.appendChild(script);
```

2. Or use `loadCustomGPT()` API:
```javascript
loadCustomGPT({
    apiKey: 'your-api-key',
    projectId: 'your-project-id',
    containerId: 'customgpt-container'
});
```

### Service Links (TODO)
Service cards in the grid currently link to `#`. These should be updated with actual Orange County service URLs.

## Security Considerations

- **XSS Protection**: User input is escaped via `escapeHtml()` before rendering
- **No sensitive data**: No API keys, credentials, or PII in codebase
- **External CDN**: Font Awesome loaded from cdnjs.cloudflare.com
- **Tel links**: Phone numbers use `tel:` protocol for click-to-call

## Testing

### Manual Testing Checklist
- [ ] Page loads without console errors
- [ ] Phone button displays and is clickable
- [ ] "Start Chat" button opens chat interface
- [ ] Chat messages appear correctly
- [ ] Responsive layout at 768px and 480px breakpoints
- [ ] All service cards display with icons
- [ ] Keyboard navigation (Enter to send message)

### Browser Compatibility
- Modern browsers (Chrome, Firefox, Safari, Edge)
- ES6+ JavaScript required
- CSS Grid and Flexbox support required

## Common Tasks for AI Assistants

### Adding a New Service Card
1. Add new `<a class="service-card">` in `index.html:48-73`
2. Use Font Awesome icon class
3. Grid will auto-adjust

### Modifying Color Scheme
- Primary colors defined inline in `styles.css`
- Search for `#ff6b35`, `#ff8c5a`, `#1a1a2e`
- Also update `app.js` dynamic styles (`addChatStyles()`)

### Integrating Real Chatbot API
1. Replace `sendMessage()` placeholder response (`app.js:223-236`)
2. Implement actual API call to chatbot service
3. Handle async responses and error states

### Adding New Pages
- Create new HTML file at root level
- Link from navigation or service cards
- Reuse existing CSS classes for consistency

## Git Workflow

- **Main branch**: Production-ready code
- **Feature branches**: `claude/[feature-name]-[session-id]`
- **Commit style**: Descriptive messages explaining what and why

## Contact Information

- **311 Phone**: (407) 836-3111
- **Organization**: Orange County, Florida
- **Copyright**: 2024
