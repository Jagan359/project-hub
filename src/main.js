import './style.css'

const projects = [
  {
    name: 'Trade Atlas',
    category: 'Web',
    description: 'Trading portfolio combined',
    url: 'https://trade-atlas.jagan26.workers.dev/',
    label: 'Combined Portfolio',
    accent: '#c4f36b',
    shape: 'orbit',
  },
  {
    name: 'Property planner',
    category: 'Experiments',
    description: 'Small tool to plan your property investment',
    url: 'https://property-planner.jagan26.workers.dev/',
    label: 'IN PROGRESS',
    accent: '#f5a97f',
    shape: 'window',
  }
]

const categories = ['All', ...new Set(projects.map((project) => project.category))]
const app = document.querySelector('#app')

app.innerHTML = `
  <div class="page-shell">
    <header class="topbar">
      <a class="brand" href="#" aria-label="Index home">
        <span class="brand-mark" aria-hidden="true">i</span>
        <span>index<span class="brand-period">.</span></span>
      </a>
      <span class="topbar-note"><span class="status-dot"></span> A small corner of the internet</span>
    </header>

    <main>
      <section class="intro" aria-labelledby="page-title">
        <div class="intro-copy">
          <p class="eyebrow"><span class="eyebrow-line"></span> THE PROJECT DIRECTORY</p>
          <h1 id="page-title">Things I make<span class="title-period">.</span><br><span class="title-muted">All in one place.</span></h1>
          <p class="intro-description">A home for the projects, experiments, and ideas I put out into the world.</p>
        </div>
        <div class="hero-art" aria-hidden="true">
          <div class="hero-ring hero-ring-outer"></div>
          <div class="hero-ring hero-ring-inner"></div>
          <div class="hero-sun"></div>
          <div class="hero-orbit-dot"></div>
          <span class="hero-coordinate">34° 03' 08.4" N<br>118° 14' 37.2" W</span>
          <span class="hero-art-index">01 / MANY</span>
        </div>
      </section>

      <section class="directory" aria-labelledby="directory-title">
        <div class="directory-heading">
          <div>
            <p class="eyebrow section-eyebrow">THE COLLECTION</p>
            <h2 id="directory-title">Selected projects <span class="project-count" id="project-count"></span></h2>
          </div>
          <label class="search-box">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"></circle><path d="m16 16 4.5 4.5"></path></svg>
            <span class="visually-hidden">Search projects</span>
            <input id="project-search" type="search" placeholder="Find a project..." autocomplete="off">
            <kbd>/</kbd>
          </label>
        </div>

        <div class="directory-tools">
          <div class="filter-list" id="category-filters" aria-label="Filter projects by category"></div>
          <span class="directory-note"><span class="status-dot"></span> Links open in a new tab</span>
        </div>

        <div class="project-grid" id="project-grid"></div>
        <p class="empty-state" id="empty-state" hidden>No projects match that search. Try another name or category.</p>
      </section>
    </main>

    <footer class="footer">
      <span>Made with care<span class="footer-heart">.</span></span>
      <span>ONE PLACE, MANY DIRECTIONS <span class="footer-arrow">↗</span></span>
    </footer>
  </div>
`

const grid = document.querySelector('#project-grid')
const count = document.querySelector('#project-count')
const emptyState = document.querySelector('#empty-state')
const searchInput = document.querySelector('#project-search')
const filterList = document.querySelector('#category-filters')
let activeCategory = 'All'

function renderFilters() {
  filterList.innerHTML = categories.map((category) => `
    <button class="filter-chip${category === activeCategory ? ' is-active' : ''}" type="button" aria-pressed="${category === activeCategory}" data-category="${category}">
      ${category}
    </button>
  `).join('')

  filterList.querySelectorAll('button').forEach((button) => {
    button.addEventListener('click', () => {
      activeCategory = button.dataset.category
      renderFilters()
      renderProjects()
    })
  })
}

function renderProjects() {
  const searchTerm = searchInput.value.trim().toLowerCase()
  const visibleProjects = projects.filter((project) => {
    const matchesCategory = activeCategory === 'All' || project.category === activeCategory
    const matchesSearch = `${project.name} ${project.description} ${project.category}`.toLowerCase().includes(searchTerm)
    return matchesCategory && matchesSearch
  })

  count.textContent = String(visibleProjects.length).padStart(2, '0')
  emptyState.hidden = visibleProjects.length > 0
  grid.innerHTML = visibleProjects.map((project, index) => `
    <a class="project-card" href="${project.url}" target="_blank" rel="noopener noreferrer" style="--project-accent: ${project.accent}" aria-label="${project.name} — opens in a new tab">
      <div class="project-art art-${project.shape}">
        <span class="art-label">${project.label}</span>
        <span class="art-index">0${index + 1}</span>
        <span class="art-visual" aria-hidden="true">
          <span class="art-shape"></span>
          <span class="art-orbit"></span>
          <span class="art-line art-line-one"></span>
          <span class="art-line art-line-two"></span>
        </span>
        <span class="card-arrow" aria-hidden="true">
          <svg viewBox="0 0 20 20"><path d="M5 15 15 5M6 5h9v9"></path></svg>
        </span>
      </div>
      <div class="project-details">
        <div class="project-title-row">
          <h3>${project.name}</h3>
          <span class="project-category">${project.category}</span>
        </div>
        <p>${project.description}</p>
      </div>
    </a>
  `).join('')
}

searchInput.addEventListener('input', renderProjects)
document.addEventListener('keydown', (event) => {
  if (event.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
    event.preventDefault()
    searchInput.focus()
  }
})

renderFilters()
renderProjects()
