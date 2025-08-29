// Minimal UI in vanilla JS. Renders components and wires basic interactivity.

const state = {
  theme: 'dark',
  query: '',
  projects: [
    { id: 1, title: 'Landing Page', desc: 'Clean hero, responsive grid, smooth hover states.', tags: ['HTML', 'CSS'] },
    { id: 2, title: 'Dashboard Cards', desc: 'Card layout with chips and actions.', tags: ['UI', 'Layout'] },
    { id: 3, title: 'Theme Switcher', desc: 'Light/Dark theme via CSS variables.', tags: ['Theming', 'JS'] },
    { id: 4, title: 'Search Filter', desc: 'Live filter of items with graceful empty state.', tags: ['UX', 'JS'] },
  ],
};

// Theme handling
function getSavedTheme() {
  return localStorage.getItem('theme') || 'dark';
}
function applyTheme(theme) {
  state.theme = theme;
  const root = document.documentElement;
  root.classList.toggle('theme-light', theme === 'light');
}
function toggleTheme() {
  const next = state.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('theme', next);
  applyTheme(next);
  render();
}

// Components
const Icon = {
  sun: () => `
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M12 4V2M12 22v-2M4.93 4.93L3.52 3.52M20.48 20.48l-1.41-1.41M4 12H2m20 0h-2M4.93 19.07l-1.41 1.41M20.48 3.52l-1.41 1.41" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
      <circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.5"/>
    </svg>
  `,
  moon: () => `
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M21 12.79A9 9 0 1111.21 3a7 7 0 109.79 9.79z" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round"/>
    </svg>
  `,
  logo: () => `
    <svg width="16" height="16" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="currentColor"/>
          <stop offset="100%" stop-color="currentColor" stop-opacity=".6"/>
        </linearGradient>
      </defs>
      <path d="M12 3l7 4v10l-7 4-7-4V7l7-4z" fill="url(#g)"/>
    </svg>
  `,
};

function Navbar() {
  return `
    <nav class="navbar" aria-label="Primary">
      <div class="container navbar-inner">
        <a class="brand" href="#" aria-label="Home">
          <span class="brand-logo" aria-hidden="true">${Icon.logo()}</span>
          <span class="brand-text">UI Starter</span>
        </a>
        <div class="spacer"></div>
        <div class="cluster nav-links" role="navigation" aria-label="Sections">
          <a href="#projects">Projects</a>
          <a href="#about">About</a>
          <button class="btn" aria-pressed="${state.theme === 'light'}" aria-label="Toggle theme" data-action="toggle-theme">
            ${state.theme === 'dark' ? Icon.sun() : Icon.moon()} <span>${state.theme === 'dark' ? 'Light' : 'Dark'}</span>
          </button>
        </div>
      </div>
    </nav>
  `;
}

function GlassSearch(queryValue = '') {
  return `
    <div class="glass-search" aria-label="Search components">
      <div class="glass-filter"></div>
      <div class="glass-overlay"></div>
      <div class="glass-specular"></div>
      <div class="glass-content">
        <div class="search-container">
          <i class="fas fa-search search-icon" aria-hidden="true"></i>
          <input type="text" placeholder="Search..." class="search-input" value="${queryValue.replace(/"/g, '&quot;')}">
          <button class="search-clear" aria-label="Clear search">
            <i class="fas fa-times" aria-hidden="true"></i>
          </button>
        </div>
        <div class="search-suggestions">
          <div class="suggestion-group">
            <h4>Recent Searches</h4>
            <ul>
              <li><i class="fas fa-history"></i>Glass effect components</li>
              <li><i class="fas fa-history"></i>Modern UI design</li>
              <li><i class="fas fa-history"></i>CSS animations</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  `;
}

function Hero() {
  return `
    <header class="hero">
      <div class="container stack" style="--space: 1rem;">
        <h1>Crafting clean, responsive UI components</h1>
        <div class="typing-container">
          <h3 class="typing-text" aria-label="laurence african">laurence african</h3>
        </div>
        <p>Starter template to publish your frontend code first. No build steps, just HTML/CSS/JS with theming and a responsive grid.</p>
        <div class="cluster" style="--gap: .6rem;">
          <a class="btn primary" href="#projects">View Components</a>
          <a class="btn" href="#about">About</a>
        </div>
        <div style="max-width: 520px;">
          ${GlassSearch(state.query)}
        </div>
      </div>
    </header>
  `;
}

function Card({ title, desc, tags }) {
  return `
    <article class="card stack" style="--space: .6rem;">
      <div class="cluster" style="--gap:.5rem">
        <div class="chip" title="Component"><strong>UI</strong></div>
        ${tags.map(t => `<span class="chip">${t}</span>`).join('')}
      </div>
      <h3>${title}</h3>
      <p>${desc}</p>
      <div class="cluster" style="--gap:.5rem">
        <a class="btn" href="#" aria-disabled="true">Preview</a>
        <a class="btn" href="#" aria-disabled="true">Source</a>
      </div>
    </article>
  `;
}

function Projects() {
  const q = state.query.trim().toLowerCase();
  const items = state.projects.filter(p => (
    !q || p.title.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q) || p.tags.some(t => t.toLowerCase().includes(q))
  ));
  return `
    <section id="projects" class="container stack" style="--space: 1rem;">
      <h2>Projects</h2>
      ${items.length ? `
        <div class="grid">
          ${items.map(Card).join('')}
        </div>
      ` : `
        <p role="status">No matches. Try a different filter.</p>
      `}
    </section>
  `;
}

function About() {
  return `
    <section id="about" class="container stack" style="--space: .8rem;">
      <h2>About</h2>
      <p>This starter is intentionally simple: plain HTML, CSS, and a touch of JavaScript. It’s ideal for posting UI code first, before wiring any backend.</p>
      <ul>
        <li>No build step or dependencies</li>
        <li>Responsive layout and theme switcher</li>
        <li>Card grid with live filter</li>
      </ul>
    </section>
  `;
}

function SidebarDemo() {
  return `
    <section class="container" style="margin-top:1rem;">
      <h2 style="margin-bottom:.75rem;">Sidebar (Glass) Demo</h2>
      <div class="glass-sidebar">
        <div class="glass-filter"></div>
        <div class="glass-overlay"></div>
        <div class="glass-specular"></div>
        <div class="glass-content">
          <div class="sidebar-header">
            <h3>Menu</h3>
          </div>
          <nav class="sidebar-nav">
            <a href="#" class="nav-item active"><i class="fas fa-home"></i><span>Home</span></a>
            <a href="#" class="nav-item"><i class="fas fa-user"></i><span>Profile</span></a>
            <a href="#" class="nav-item"><i class="fas fa-cog"></i><span>Settings</span></a>
            <a href="#" class="nav-item"><i class="fas fa-chart-bar"></i><span>Analytics</span></a>
            <a href="#" class="nav-item"><i class="fas fa-envelope"></i><span>Messages</span></a>
          </nav>
        </div>
      </div>
    </section>
  `;
}

function LoaderDemo() {
  return `
    <section class="container stack" style="--space:.75rem;margin-top:1rem;">
      <h2>Neon Loader</h2>
      <div class="neon-loader" role="status" aria-label="Loading">
        <div class="neon-loader-ring"></div>
      </div>
    </section>
  `;
}

function AccordionDemo() {
  return `
    <section class="container stack" style="--space:.75rem;margin-top:1rem;">
      <h2>Accordion</h2>
      <div class="accordion">
        <div class="accordion-item">
          <div class="accordion-header">
            <h3>Section 1</h3>
            <i class="fas fa-chevron-down"></i>
          </div>
          <div class="accordion-content">
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam dignissim diam ac enim finibus, ut luctus est porttitor. Etiam ultrices turpis tellus.</p>
          </div>
        </div>
        <div class="accordion-item">
          <div class="accordion-header">
            <h3>Section 2</h3>
            <i class="fas fa-chevron-down"></i>
          </div>
          <div class="accordion-content">
            <p>Integer hendrerit nunc id metus faucibus, a vestibulum arcu lacinia. Cras vehicula interdum augue, a dapibus eros egestas nec.</p>
          </div>
        </div>
        <div class="accordion-item">
          <div class="accordion-header">
            <h3>Section 3</h3>
            <i class="fas fa-chevron-down"></i>
          </div>
          <div class="accordion-content">
            <p>Praesent ullamcorper, dui at convallis aliquet, mauris massa varius justo, at condimentum ipsum lectus sit amet mi.</p>
          </div>
        </div>
      </div>
    </section>
  `;
}

function Footer() {
  const year = new Date().getFullYear();
  return `
    <footer>
      <div class="container cluster" style="--gap:.5rem;justify-content:space-between;">
        <span>&copy; ${year} UI Starter</span>
        <span>Built with vanilla HTML/CSS/JS</span>
      </div>
    </footer>
  `;
}

function App() {
  return [
    Navbar(),
    Hero(),
    Projects(),
    SidebarDemo(),
    LoaderDemo(),
    AccordionDemo(),
    FilterChipsDemo(),
    GridsDemo(),
    TabsDemo(),
    TimelineDemo(),
    StickyNavDemo(),
    InfiniteCardsDemo(),
    TextEffectsDemo(),
    MasonryDemo(),
    FeaturedGridDemo(),
    CheckboxDemo(),
    ImageComparisonDemo(),
    SpiroDemo(),
    About(),
    Footer(),
  ].join('\n');
}

// Render and event handling
function renderProjectsOnly() {
  const root = document.getElementById('app');
  const projectsEl = root.querySelector('#projects');
  if (projectsEl) {
    projectsEl.outerHTML = Projects();
  }
}

// Expose for glass.js to call when input changes
window.updateProjectsFilter = function updateProjectsFilter(q) {
  state.query = q;
  renderProjectsOnly();
};

function render() {
  const root = document.getElementById('app');
  root.innerHTML = App();

  // Event delegation
  root.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action="toggle-theme"]');
    if (btn) {
      e.preventDefault();
      toggleTheme();
    }

    // Accordion behavior: open one, close others
    const accHeader = e.target.closest('.accordion-header');
    if (accHeader) {
      e.preventDefault();
      const container = accHeader.closest('.accordion');
      const item = accHeader.closest('.accordion-item');
      if (!container || !item) return;
      const wasActive = item.classList.contains('active');
      container.querySelectorAll('.accordion-item').forEach((el) => el.classList.remove('active'));
      if (!wasActive) item.classList.add('active');
    }
  });

  // Initialize demo scripts after each render
  if (typeof window.initDemos === 'function') {
    window.initDemos();
  }
}

// Demo sections
function FilterChipsDemo() {
  return `
    <section class="container stack" style="--space:.75rem;margin-top:1rem;">
      <h2>Filter Chips</h2>
      <div class="filter-chips-container">
        <div class="filter-chips-wrapper">
          <div class="filter-chip active">
            <span class="filter-chip-icon"><i class="fas fa-code"></i></span>
            <span class="filter-chip-text">JavaScript</span>
            <button class="filter-chip-close" aria-label="Remove"><i class="fas fa-times"></i></button>
          </div>
          <div class="filter-chip">
            <span class="filter-chip-icon"><i class="fas fa-paint-brush"></i></span>
            <span class="filter-chip-text">CSS</span>
            <button class="filter-chip-close" aria-label="Remove"><i class="fas fa-times"></i></button>
          </div>
          <div class="filter-chip">
            <span class="filter-chip-icon"><i class="fas fa-table"></i></span>
            <span class="filter-chip-text">Frameworks</span>
            <button class="filter-chip-close" aria-label="Remove"><i class="fas fa-times"></i></button>
          </div>
          <div class="filter-chip">
            <span class="filter-chip-icon"><i class="fas fa-mobile-alt"></i></span>
            <span class="filter-chip-text">Responsive</span>
            <button class="filter-chip-close" aria-label="Remove"><i class="fas fa-times"></i></button>
          </div>
        </div>
        <div class="filter-chip-input-wrapper">
          <div class="filter-chip-input">
            <span class="filter-chip-input-icon"><i class="fas fa-plus"></i></span>
            <input type="text" placeholder="Add filter..." aria-label="Add filter" />
          </div>
        </div>
      </div>
    </section>
  `;
}

function GridsDemo() {
  return `
    <section class="container stack" style="--space:.75rem;margin-top:1rem;">
      <h2>Responsive Grid</h2>
      <div class="responsive-grid-container">
        <div class="responsive-grid">
          <div class="grid-item">1</div>
          <div class="grid-item">2</div>
          <div class="grid-item">3</div>
          <div class="grid-item">4</div>
          <div class="grid-item">5</div>
          <div class="grid-item">6</div>
        </div>
      </div>
      <h3>Fixed Grid</h3>
      <div class="fixed-grid">
        <div class="card">A</div>
        <div class="card">B</div>
        <div class="card">C</div>
      </div>
      <h3>Grid Areas</h3>
      <div class="grid-with-areas">
        <div class="header card">Header</div>
        <div class="sidebar card">Sidebar</div>
        <div class="main card">Main content</div>
        <div class="footer card">Footer</div>
      </div>
    </section>
  `;
}

function TabsDemo() {
  return `
    <section class="container stack" style="--space:.75rem;margin-top:1rem;">
      <h2>Tabs</h2>
      <div class="tabs-container">
        <div class="tabs">
          <button class="tab-btn active" data-tab="tab1"><i class="fas fa-home"></i><span>Home</span></button>
          <button class="tab-btn" data-tab="tab2"><i class="fas fa-user"></i><span>Profile</span></button>
          <button class="tab-btn" data-tab="tab3"><i class="fas fa-cog"></i><span>Settings</span></button>
        </div>
        <div class="tab-content-container">
          <div class="tab-content active" id="tab1"><h3>Home Tab</h3><p>This is the home tab content.</p></div>
          <div class="tab-content" id="tab2"><h3>Profile Tab</h3><p>User information would go here.</p></div>
          <div class="tab-content" id="tab3"><h3>Settings Tab</h3><p>Configuration options would go here.</p></div>
        </div>
      </div>
      <div class="tabs-container tabs-pills" style="margin-top:1rem;">
        <div class="tabs">
          <button class="tab-btn active" data-tab="ptab1">One</button>
          <button class="tab-btn" data-tab="ptab2">Two</button>
          <button class="tab-btn" data-tab="ptab3">Three</button>
        </div>
        <div class="tab-content-container">
          <div class="tab-content active" id="ptab1"><p>Pills tab 1</p></div>
          <div class="tab-content" id="ptab2"><p>Pills tab 2</p></div>
          <div class="tab-content" id="ptab3"><p>Pills tab 3</p></div>
        </div>
      </div>
      <div class="tabs-container tabs-vertical" style="margin-top:1rem;">
        <div class="tabs">
          <button class="tab-btn active" data-tab="vtab1">Alpha</button>
          <button class="tab-btn" data-tab="vtab2">Beta</button>
          <button class="tab-btn" data-tab="vtab3">Gamma</button>
        </div>
        <div class="tab-content-container">
          <div class="tab-content active" id="vtab1"><p>Vertical tab A</p></div>
          <div class="tab-content" id="vtab2"><p>Vertical tab B</p></div>
          <div class="tab-content" id="vtab3"><p>Vertical tab C</p></div>
        </div>
      </div>
    </section>
  `;
}

function TimelineDemo() {
  return `
    <section class="container stack" style="--space:.75rem;margin-top:1rem;">
      <h2>Timeline</h2>
      <div class="timeline-container">
        <div class="timeline">
          <div class="timeline-line"></div>
          <div class="timeline-item"><div class="timeline-dot"></div><div class="timeline-content"><div class="timeline-date">2023</div><h3>First Event</h3><p>Lorem ipsum dolor sit amet.</p></div></div>
          <div class="timeline-item"><div class="timeline-dot"></div><div class="timeline-content"><div class="timeline-date">2024</div><h3>Second Event</h3><p>Tempor incididunt ut labore.</p></div></div>
          <div class="timeline-item"><div class="timeline-dot"></div><div class="timeline-content"><div class="timeline-date">2025</div><h3>Third Event</h3><p>Exercitation ullamco laboris.</p></div></div>
        </div>
      </div>
    </section>
  `;
}

function StickyNavDemo() {
  return `
    <section class="container stack" style="--space:.75rem;margin-top:1rem;">
      <h2>Sticky Navigation</h2>
      <header class="sticky-nav">
        <div class="sticky-nav-container">
          <div class="sticky-nav-logo"><i class="fas fa-mountain"></i><span>StickyNav</span></div>
          <nav class="sticky-nav-menu"><ul><li><a href="#" class="active">Home</a></li><li><a href="#">Features</a></li><li><a href="#">Pricing</a></li><li><a href="#">Contact</a></li></ul></nav>
          <button class="sticky-nav-toggle" aria-label="Toggle menu"><i class="fas fa-bars"></i></button>
        </div>
      </header>
      <div class="content" style="height:200px"></div>
    </section>
  `;
}

function InfiniteCardsDemo() {
  return `
    <section class="container stack" style="--space:.75rem;margin-top:1rem;">
      <h2>Infinite Scroll Cards</h2>
      <div class="infinite-scroll-container">
        <div class="infinite-scroll-track">
          <div class="infinite-scroll-card"><div class="card-content"><i class="fas fa-star"></i><h3>Card 1</h3><p>Scroll to see more</p></div></div>
          <div class="infinite-scroll-card"><div class="card-content"><i class="fas fa-heart"></i><h3>Card 2</h3><p>Scroll to see more</p></div></div>
          <div class="infinite-scroll-card"><div class="card-content"><i class="fas fa-moon"></i><h3>Card 3</h3><p>Scroll to see more</p></div></div>
          <div class="infinite-scroll-card"><div class="card-content"><i class="fas fa-star"></i><h3>Card 1</h3><p>Scroll to see more</p></div></div>
          <div class="infinite-scroll-card"><div class="card-content"><i class="fas fa-heart"></i><h3>Card 2</h3><p>Scroll to see more</p></div></div>
          <div class="infinite-scroll-card"><div class="card-content"><i class="fas fa-moon"></i><h3>Card 3</h3><p>Scroll to see more</p></div></div>
        </div>
      </div>
    </section>
  `;
}

function TextEffectsDemo() {
  return `
    <section class="container stack" style="--space:.75rem;margin-top:1rem;">
      <h2>Text Hover Effects</h2>
      <div class="stack" style="--space:.5rem;">
        <div class="text-hover-effect-1">Underline Reveal</div>
        <div class="text-hover-effect-2 auto-character-wrap">Characters</div>
      </div>
    </section>
  `;
}

function MasonryDemo() {
  return `
    <section class="container stack" style="--space:.75rem;margin-top:1rem;">
      <h2>Masonry Grid</h2>
      <div class="masonry-container">
        <div class="masonry-grid">
          <div class="masonry-item small"><img src="https://source.unsplash.com/random/300x200?nature,1" alt="Nature image"><div class="masonry-item-content"><h3 class="masonry-item-title">Small Item</h3><p class="masonry-item-description">Short description here</p></div></div>
          <div class="masonry-item medium"><img src="https://source.unsplash.com/random/300x300?nature,2" alt="Nature image"><div class="masonry-item-content"><h3 class="masonry-item-title">Medium Item</h3><p class="masonry-item-description">This is a medium sized item</p></div></div>
          <div class="masonry-item large"><img src="https://source.unsplash.com/random/300x400?nature,3" alt="Nature image"><div class="masonry-item-content"><h3 class="masonry-item-title">Large Item</h3><p class="masonry-item-description">This is a large sized item with more content</p></div></div>
        </div>
      </div>
    </section>
  `;
}

function FeaturedGridDemo() {
  return `
    <section class="container stack" style="--space:.75rem;margin-top:1rem;">
      <h2>Featured Grid</h2>
      <div class="featured-grid-container">
        <div class="featured-grid">
          <div class="featured-grid-item featured-item">
            <span class="featured-badge">Featured</span>
            <img src="https://source.unsplash.com/random/600x400?nature" alt="Featured item" class="featured-grid-item-image">
            <div class="featured-grid-item-content">
              <h3 class="featured-grid-item-title">Featured Article</h3>
              <p class="featured-grid-item-description">This is a featured article with a larger card size and more prominent display compared to other cards in the grid.</p>
              <div class="featured-grid-item-footer"><span>May 15, 2025</span><span class="featured-grid-item-tag">Nature</span></div>
            </div>
          </div>
          <div class="featured-grid-item regular-item">
            <img src="https://source.unsplash.com/random/400x300?technology" alt="Regular item 1" class="featured-grid-item-image">
            <div class="featured-grid-item-content"><h3 class="featured-grid-item-title">Regular Card 1</h3><p class="featured-grid-item-description">A standard card in the grid layout.</p><div class="featured-grid-item-footer"><span>May 12, 2025</span><span class="featured-grid-item-tag">Tech</span></div></div>
          </div>
          <div class="featured-grid-item regular-item">
            <img src="https://source.unsplash.com/random/400x300?travel" alt="Regular item 2" class="featured-grid-item-image">
            <div class="featured-grid-item-content"><h3 class="featured-grid-item-title">Regular Card 2</h3><p class="featured-grid-item-description">Another standard card in the grid.</p><div class="featured-grid-item-footer"><span>May 10, 2025</span><span class="featured-grid-item-tag">Travel</span></div></div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function CheckboxDemo() {
  return `
    <section class="container stack" style="--space:.75rem;margin-top:1rem;">
      <h2>Animated Checkboxes</h2>
      <label class="animated-checkbox"><input type="checkbox" class="animated-checkbox-input"><span class="animated-checkbox-check"></span><span class="animated-checkbox-label">Basic Option</span></label>
      <label class="animated-checkbox"><input type="checkbox" class="animated-checkbox-input" checked><span class="animated-checkbox-check"></span><span class="animated-checkbox-label">Selected Option</span></label>
      <label class="animated-checkbox animated-checkbox-rounded"><input type="checkbox" class="animated-checkbox-input"><span class="animated-checkbox-check"></span><span class="animated-checkbox-label">Rounded Style</span></label>
      <label class="animated-checkbox animated-checkbox-pill"><input type="checkbox" class="animated-checkbox-input"><span class="animated-checkbox-check"></span><span class="animated-checkbox-label">Pill Style</span></label>
    </section>
  `;
}

function ImageComparisonDemo() {
  return `
    <section class="container stack" style="--space:.75rem;margin-top:1rem;">
      <h2>Image Comparison</h2>
      <div class="image-comparison">
        <div class="comparison-container">
          <div class="comparison-before"><img src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1200&auto=format&fit=crop" alt="Before image"><div class="comparison-label">BEFORE</div></div>
          <div class="comparison-after"><img src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop" alt="After image"><div class="comparison-label">AFTER</div></div>
          <div class="comparison-handle"><div class="handle-circle"><i class="fas fa-chevron-left"></i><i class="fas fa-chevron-right"></i></div></div>
        </div>
      </div>
    </section>
  `;
}

function SpiroDemo() {
  return `
    <section class="container stack" style="--space:.75rem;margin-top:1rem;">
      <h2>Spiro Loader</h2>
      <div class="spiro"><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div></div>
    </section>
  `;
}

// Accessibility helper
const style = document.createElement('style');
style.textContent = `.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}`;
document.head.appendChild(style);

document.addEventListener('DOMContentLoaded', () => {
  applyTheme(getSavedTheme());
  render();
});
