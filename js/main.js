const navToggle = document.querySelector('.nav-toggle');
const navList = document.querySelector('#site-nav-list');
const yearEl = document.querySelector('#year');

if (navToggle && navList) {
  navToggle.addEventListener('click', () => {
    const currentlyOpen = navList.dataset.open === 'true';
    navList.dataset.open = (!currentlyOpen).toString();
    navToggle.setAttribute('aria-expanded', (!currentlyOpen).toString());
  });

  navList.addEventListener('click', (event) => {
    if (event.target instanceof HTMLAnchorElement && navList.dataset.open === 'true') {
      navList.dataset.open = 'false';
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });
}

if (yearEl) {
  yearEl.textContent = new Date().getFullYear().toString();
}

const root = document.documentElement;
const themeToggle = document.querySelector('.theme-toggle');
const themeIcon = document.querySelector('.theme-icon');
const THEME_KEY = 'portfolio-theme';

// Subpages reference the icons as ../assets/..., so derive the prefix from the
// markup instead of hardcoding a root-relative path.
const iconBase = themeIcon
  ? themeIcon.getAttribute('src').replace(/theme-(?:light|dark)\.svg$/, '')
  : 'assets/icons/';

const setTheme = (theme) => {
  root.dataset.theme = theme;
  if (themeIcon) {
    themeIcon.src = `${iconBase}theme-${theme === 'light' ? 'light' : 'dark'}.svg`;
  }
  localStorage.setItem(THEME_KEY, theme);
};

if (themeToggle) {
  const storedTheme = localStorage.getItem(THEME_KEY);
  const fallbackTheme = root.dataset.theme === 'dark' ? 'dark' : 'light';
  let initialTheme = fallbackTheme;

  if (storedTheme === 'light' || storedTheme === 'dark') {
    initialTheme = storedTheme;
  } else if (!root.dataset.theme && window.matchMedia('(prefers-color-scheme: light)').matches) {
    initialTheme = 'light';
  }

  setTheme(initialTheme);

  themeToggle.addEventListener('click', () => {
    const current = root.dataset.theme === 'dark' ? 'dark' : 'light';
    setTheme(current === 'light' ? 'dark' : 'light');
  });
}

// Resume viewer: expand the PDF to fill the viewport without leaving the page.
const resumeViewer = document.querySelector('#resume-viewer');
const resumeExpand = document.querySelector('.resume-expand');

if (resumeViewer && resumeExpand) {
  const label = resumeExpand.querySelector('.resume-expand-label');

  const setExpanded = (expanded) => {
    resumeViewer.classList.toggle('is-expanded', expanded);
    document.body.classList.toggle('resume-expanded', expanded);
    resumeExpand.setAttribute('aria-expanded', expanded.toString());
    if (label) {
      label.textContent = expanded ? 'Close' : 'Expand';
    }
  };

  resumeExpand.addEventListener('click', () => {
    setExpanded(!resumeViewer.classList.contains('is-expanded'));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && resumeViewer.classList.contains('is-expanded')) {
      setExpanded(false);
    }
  });
}

