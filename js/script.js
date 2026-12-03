// Mobile Menu Toggle
const mobileToggle = document.getElementById('mobileToggle');
const navbar = document.getElementById('navbar');

if (mobileToggle && navbar) {
  mobileToggle.addEventListener('click', () => {
    const isOpen = navbar.classList.toggle('open');
    mobileToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navbar.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navbar.classList.remove('open');
      mobileToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Highlight active header link based on current page
(function highlightCurrentPage() {
  const path = window.location.pathname;
  const page = path === '/' || path === '' ? 'index.html' : path.split('/').pop();
  const normalizedPage = page.endsWith('.html') ? page : `${page}.html`;

  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === normalizedPage || (normalizedPage === 'index.html' && href === 'index.html')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
})();

// Pre-select Service on Contact Page via URL query parameter (?service=...)
(function preselectServiceFromUrl() {
  const selectEl = document.getElementById('serviceSelect');
  if (!selectEl) return;

  const params = new URLSearchParams(window.location.search);
  const serviceParam = params.get('service');
  if (!serviceParam) return;

  const options = Array.from(selectEl.options);
  const match = options.find(opt => opt.value.toLowerCase() === serviceParam.toLowerCase());
  if (match) {
    selectEl.value = match.value;
  }
})();

// Interactive Service Category Filter (services.html)
(function initServiceFilters() {
  const filterBtns = document.querySelectorAll('.service-filter-btn');
  const serviceCards = document.querySelectorAll('.service-card[data-category]');
  if (!filterBtns.length || !serviceCards.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const category = btn.getAttribute('data-filter');
      serviceCards.forEach(card => {
        if (category === 'all' || card.getAttribute('data-category') === category) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
})();

// Interactive Industry Filter & Search (industries.html)
(function initIndustryFilters() {
  const filterBtns = document.querySelectorAll('.industry-filter-btn');
  const searchInput = document.getElementById('industrySearch');
  const industryCards = document.querySelectorAll('.industry-card[data-sector]');
  const countEl = document.getElementById('industriesCount');
  const emptyEl = document.getElementById('industriesEmpty');

  if (!industryCards.length) return;

  let activeSector = 'all';

  function applyIndustryFilter() {
    const query = (searchInput ? searchInput.value : '').trim().toLowerCase();
    let visibleCount = 0;

    industryCards.forEach(card => {
      const sector = card.getAttribute('data-sector') || '';
      const text = card.textContent.toLowerCase();
      const matchesSector = activeSector === 'all' || sector === activeSector;
      const matchesQuery = !query || text.includes(query);

      if (matchesSector && matchesQuery) {
        card.style.display = 'flex';
        visibleCount += 1;
      } else {
        card.style.display = 'none';
      }
    });

    if (countEl) {
      countEl.textContent = `Showing ${visibleCount} of ${industryCards.length} sectors`;
    }

    if (emptyEl) {
      emptyEl.style.display = visibleCount === 0 ? 'block' : 'none';
    }
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeSector = btn.getAttribute('data-sector') || 'all';
      applyIndustryFilter();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', applyIndustryFilter);
  }
})();

window.addEventListener('DOMContentLoaded', () => {

    const params = new URLSearchParams(window.location.search);

    // Contact Form
    if (params.get('contact_success') === 'true') {

        const msg = document.getElementById(
            'contactSuccessMessage'
        );

        if (msg) {
            msg.style.display = 'block';
        }
    }

    // Business Form
    if (params.get('business_success') === 'true') {

        const msg = document.getElementById(
            'businessSuccessMessage'
        );

        if (msg) {
            msg.style.display = 'block';
        }
    }

    // Remove URL parameters
    window.history.replaceState(
        {},
        document.title,
        window.location.pathname + window.location.hash
    );
});
