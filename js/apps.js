/**
 * App Registry — jmrunkle.github.io
 *
 * To add a new app to the Learning Hub, append a new object to the APPS array below.
 * CATEGORIES defines the canonical Classical Liberal Arts Academy (CLAA) display order;
 * categories appear automatically as filter pills and sections once they have at least one app.
 */

const CATEGORIES = [
  'English Language Arts',
  'Mathematics',
  'Foreign Language Arts',
  'Social Studies',
  'Science',
  'Trivium',
  'Quadrivium',
  'Philosophy',
  'Theology',
  'General'
];

const APPS = [
  {
    id: 'phonics-speller',
    title: 'Phonics Speller',
    description: "Spelling and phonics practice built around McGuffey's Eclectic Spelling Book lessons.",
    url: 'https://jmrunkle.github.io/phonics-speller/',
    category: 'English Language Arts',
    accentColor: '#d97706', // warm amber / gold
    icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 5.5C5 4 8.5 4.2 12 6.5c3.5-2.3 7-2.5 10-1v13c-3-1.5-6.5-1.3-10 1-3.5-2.3-7-2.5-10-1v-13Z"/><path d="M12 6.5v13"/></svg>'
  },
  {
    id: 'sound-sprout',
    title: 'Sound Sprout',
    description: 'Zero-text, audio-first letter sounds and CVC word blending garden for toddlers and pre-readers.',
    url: 'https://jmrunkle.github.io/sound-sprout/',
    category: 'English Language Arts',
    accentColor: '#43a047', // sunlit sprout green
    icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 20h10"/><path d="M10 20c5.5-2.5.8-6.4 3-10"/><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8Z"/><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2Z"/></svg>'
  },
  {
    id: 'star-navigator',
    title: 'Star Navigator',
    description: 'Addition and multiplication table mastery with mental math tricks and jump-ahead warp tests.',
    url: 'https://jmrunkle.github.io/star-navigator/',
    category: 'Mathematics',
    accentColor: '#4f46e5', // deep indigo / starlight blue
    icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.5 14.6 9.4 21.5 12l-6.9 2.6L12 21.5l-2.6-6.9L2.5 12l6.9-2.6L12 2.5Z"/><circle cx="19" cy="5" r="1" fill="currentColor" stroke="none"/></svg>'
  },
  {
    id: 'lantern-memory',
    title: 'Lantern Memory',
    description: 'Progressive memory work for prayers and Catechism Q&A with fade peeks and phrase tiles.',
    url: 'https://jmrunkle.github.io/lantern-memory/',
    category: 'General',
    accentColor: '#b5485d', // warm lantern plum
    icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.5 4h5"/><path d="M12 2v2"/><path d="M8 7h8l1.2 10.5a2 2 0 0 1-2 2.2H8.8a2 2 0 0 1-2-2.2L8 7Z"/><path d="M9 7V5.5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 5.5V7"/><path d="M12 11.2c1.1 1.3 1.6 2.1 1.6 3a1.6 1.6 0 0 1-3.2 0c0-.9.5-1.7 1.6-3Z"/></svg>'
  },
  {
    id: 'grammar-quest',
    title: 'Grammar Quest',
    description: 'Medieval quest to master all eight parts of speech through sorting, sentence tagging, and full-sentence dissection.',
    url: 'https://jmrunkle.github.io/grammar-quest/',
    category: 'English Language Arts',
    accentColor: '#2e6f40', // medieval forest green
    icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.5 19.5 5.5v6c0 4.6-3.1 8.4-7.5 10-4.4-1.6-7.5-5.4-7.5-10v-6L12 2.5Z"/><path d="M12 7.2v9.6"/><path d="M9.5 13.8h5"/></svg>'
  },
  {
    id: 'fable-grove',
    title: 'Fable Grove',
    description: "Explore 399 of Aesop's Fables with audio narrations, expositions, hide-and-reveal morals, and comprehension quizzes.",
    url: 'https://jmrunkle.github.io/fable-grove/',
    category: 'Philosophy',
    accentColor: '#4A6B53', // classic woodland moss green
    icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.5c1.6 0 2.3 1.7 2.3 3 1.2-.4 2.6.3 2.8 1.6.1 1.1-.4 1.9-1.2 2.4 1.2.3 2 1.6 1.6 3-.4 1.2-1.5 1.7-2.6 1.6.8.6 1.2 1.7.6 2.8-.6 1.1-1.9 1.5-3.2 1.2h-.6c-1.3.3-2.6-.1-3.2-1.2-.6-1.1-.2-2.2.6-2.8-1.1.1-2.2-.4-2.6-1.6-.4-1.4.4-2.7 1.6-3-.8-.5-1.3-1.3-1.2-2.4.2-1.3 1.6-2 2.8-1.6 0-1.3.7-3 2.3-3Z"/><path d="M12 7.5v14"/><path d="M12 11.5l2.5-1.8"/><path d="M12 14.5l-2.5-1.8"/></svg>'
  },
  {
    id: 'stathmos-greek',
    title: 'Stathmos Greek',
    description: 'Classical and Biblical Greek alphabet practice with audio flashcards and spaced repetition.',
    url: 'https://jmrunkle.github.io/stathmos-greek/',
    category: 'Foreign Language Arts',
    accentColor: '#0284c7', // Aegean sea blue
    icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19h5.2c-1.8-1.5-3-3.9-3-6.7C6.2 7.8 8.8 4.5 12 4.5s5.8 3.3 5.8 7.8c0 2.8-1.2 5.2-3 6.7H20"/></svg>'
  },
  {
    id: 'via-romana',
    title: 'Via Romana',
    description: "Classical Latin vocabulary journey from John Ray's Nomenclator Classicus with spaced repetition, English derivatives, and form builders.",
    url: 'https://jmrunkle.github.io/via-romana/',
    category: 'Foreign Language Arts',
    accentColor: '#8c2323', // Imperial crimson
    icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3.5h12"/><path d="M6 7h12"/><path d="M6 3.5a1.75 1.75 0 0 0 0 3.5"/><path d="M18 3.5a1.75 1.75 0 0 1 0 3.5"/><path d="M8.5 7v10"/><path d="M12 7v10"/><path d="M15.5 7v10"/><path d="M6.5 17h11"/><path d="M4.5 20.5h15"/></svg>'
  }
];

/* ==========================================================================
   Renderer — no edits needed below when adding apps to APPS above
   ========================================================================== */

(function initLearningHub() {
  const filtersEl = document.getElementById('category-filters');
  const hubEl = document.getElementById('app-hub');

  if (!filtersEl || !hubEl) {
    return;
  }

  // Collect populated categories in canonical CLAA order, then append any extras.
  const usedCategories = new Set(APPS.map((app) => app.category));
  const categories = CATEGORIES.filter((category) => usedCategories.has(category));
  for (const app of APPS) {
    if (!categories.includes(app.category)) {
      categories.push(app.category);
    }
  }

  let activeCategory = 'All';

  function renderFilters() {
    const options = ['All', ...categories];
    filtersEl.textContent = '';

    for (const label of options) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'filter-pill';
      button.textContent = label;
      button.setAttribute('aria-pressed', String(label === activeCategory));

      button.addEventListener('click', () => {
        if (activeCategory === label) {
          return;
        }
        activeCategory = label;
        renderFilters();
        renderHub();
      });

      filtersEl.appendChild(button);
    }
  }

  function createAppCard(app) {
    const card = document.createElement('a');
    card.className = 'app-card';
    card.href = app.url;
    card.dataset.appId = app.id;
    card.style.setProperty('--card-accent', app.accentColor);

    const iconBadge = document.createElement('div');
    iconBadge.className = 'app-icon';
    iconBadge.setAttribute('aria-hidden', 'true');
    iconBadge.innerHTML = app.icon;

    const title = document.createElement('h3');
    title.className = 'app-title';
    title.textContent = app.title;

    const description = document.createElement('p');
    description.className = 'app-description';
    description.textContent = app.description;

    const openRow = document.createElement('span');
    openRow.className = 'app-open';
    openRow.textContent = 'Open ';

    const arrow = document.createElement('span');
    arrow.className = 'app-open-arrow';
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '→';
    openRow.appendChild(arrow);

    card.append(iconBadge, title, description, openRow);
    return card;
  }

  function renderHub() {
    hubEl.textContent = '';

    const visibleCategories = activeCategory === 'All'
      ? categories
      : [activeCategory];

    let renderedCount = 0;

    for (const category of visibleCategories) {
      const appsInCategory = APPS.filter((app) => app.category === category);
      if (appsInCategory.length === 0) {
        continue;
      }

      const section = document.createElement('section');
      section.className = 'category-section';
      const headingId = 'section-' + category.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      section.setAttribute('aria-labelledby', headingId);

      const header = document.createElement('div');
      header.className = 'category-header';

      const heading = document.createElement('h2');
      heading.className = 'category-heading';
      heading.id = headingId;
      heading.textContent = category;

      const count = document.createElement('span');
      count.className = 'category-count';
      count.textContent = String(appsInCategory.length);
      count.setAttribute('aria-label', `${appsInCategory.length} ${appsInCategory.length === 1 ? 'app' : 'apps'}`);

      const rule = document.createElement('div');
      rule.className = 'category-rule';
      rule.setAttribute('aria-hidden', 'true');

      header.append(heading, count, rule);

      const grid = document.createElement('div');
      grid.className = 'app-grid';

      for (const app of appsInCategory) {
        grid.appendChild(createAppCard(app));
        renderedCount += 1;
      }

      section.append(header, grid);
      hubEl.appendChild(section);
    }

    if (renderedCount === 0) {
      const empty = document.createElement('p');
      empty.className = 'empty-state';
      empty.textContent = 'No apps found in this category.';
      hubEl.appendChild(empty);
    }
  }

  renderFilters();
  renderHub();
})();
