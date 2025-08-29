// Shared helpers
function wrapCharacters(selector) {
  document.querySelectorAll(selector).forEach((element) => {
    if (element.dataset.wrapped === '1') return;
    const text = element.textContent;
    element.textContent = '';
    for (let i = 0; i < text.length; i++) {
      const span = document.createElement('span');
      span.textContent = text[i];
      element.appendChild(span);
    }
    element.dataset.wrapped = '1';
  });
}

function initFilterChips() {
  document.querySelectorAll('.filter-chips-container').forEach((root) => {
    const wrapper = root.querySelector('.filter-chips-wrapper');
    const input = root.querySelector('.filter-chip-input input');
    if (!wrapper) return;

    // Toggle active on chip click
    wrapper.addEventListener('click', (e) => {
      const chip = e.target.closest('.filter-chip');
      if (chip && !e.target.closest('.filter-chip-close')) {
        chip.classList.toggle('active');
      }
    });

    // Remove chip on close
    wrapper.addEventListener('click', (e) => {
      const close = e.target.closest('.filter-chip-close');
      if (close) {
        const chip = close.closest('.filter-chip');
        chip.addEventListener('animationend', () => chip.remove(), { once: true });
        chip.classList.add('removing');
        chip.style.animation = 'chipRemove 0.3s forwards';
      }
    });

    // Add new chip on Enter
    if (input) {
      input.addEventListener('keyup', function (e) {
        if (e.key === 'Enter' && this.value.trim() !== '') {
          const value = this.value.trim();
          const chip = document.createElement('div');
          chip.className = 'filter-chip active';
          chip.innerHTML = `
            <span class="filter-chip-icon"><i class="fas fa-tag"></i></span>
            <span class="filter-chip-text"></span>
            <button class="filter-chip-close" aria-label="Remove"><i class="fas fa-times"></i></button>
          `;
          chip.querySelector('.filter-chip-text').textContent = value;
          wrapper.appendChild(chip);
          this.value = '';
          chip.style.animation = 'chipAdd 0.3s forwards';
        }
      });
    }
  });
}

function initTabs() {
  const containers = document.querySelectorAll('.tabs-container');
  containers.forEach((container) => {
    const buttons = container.querySelectorAll('.tab-btn');
    const contents = container.querySelectorAll('.tab-content');
    buttons.forEach((button) => {
      button.addEventListener('click', () => {
        const id = button.dataset.tab;
        buttons.forEach((b) => b.classList.remove('active'));
        button.classList.add('active');
        contents.forEach((c) => c.classList.remove('active'));
        const active = container.querySelector('#' + id);
        if (active) active.classList.add('active');
      });
    });
  });
}

function initTimeline() {
  const items = document.querySelectorAll('.timeline-item');
  if (!items.length) return;

  function isInViewport(el) {
    const rect = el.getBoundingClientRect();
    return rect.top <= (window.innerHeight || document.documentElement.clientHeight) * 0.8 && rect.bottom >= 0;
  }

  function onScroll() { items.forEach((i) => { if (isInViewport(i)) i.classList.add('active'); }); }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('load', onScroll, { once: true });
  onScroll();
}

function initStickyNav() {
  const nav = document.querySelector('.sticky-nav');
  const menuToggle = document.querySelector('.sticky-nav-toggle');
  const menu = document.querySelector('.sticky-nav-menu');
  if (!nav) return;

  const onScroll = () => {
    if (window.scrollY > 50) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (menuToggle && menu) {
    menuToggle.addEventListener('click', () => {
      menu.classList.toggle('mobile-active');
      const icon = menuToggle.querySelector('i');
      if (!icon) return;
      if (icon.classList.contains('fa-bars')) { icon.classList.replace('fa-bars', 'fa-times'); }
      else { icon.classList.replace('fa-times', 'fa-bars'); }
    });

    const links = menu.querySelectorAll('a');
    links.forEach((link) => link.addEventListener('click', function () {
      if (window.innerWidth <= 768) {
        menu.classList.remove('mobile-active');
        const icon = menuToggle.querySelector('i');
        if (icon) { icon.classList.remove('fa-times'); icon.classList.add('fa-bars'); }
      }
      links.forEach((l) => l.classList.remove('active'));
      this.classList.add('active');
    }));
  }

  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
      menu?.classList.remove('mobile-active');
      const icon = menuToggle?.querySelector('i');
      if (icon && icon.classList.contains('fa-times')) { icon.classList.remove('fa-times'); icon.classList.add('fa-bars'); }
    }
  });
}

function initMasonry() {
  const items = document.querySelectorAll('.masonry-item');
  if (!items.length) return;
  function setItemSpan(item) {
    const height = item.getBoundingClientRect().height;
    const rowSpan = Math.ceil((height + 8) / (10 + 8));
    item.style.gridRowEnd = `span ${rowSpan}`;
  }
  function calculateHeightSpan(item) {
    const image = item.querySelector('img');
    if (image) {
      if (image.complete) setItemSpan(item);
      else image.addEventListener('load', () => setItemSpan(item));
    } else setItemSpan(item);
  }
  items.forEach(calculateHeightSpan);
  window.addEventListener('resize', () => items.forEach(calculateHeightSpan));
}

function initFeaturedGrid() {
  const gridItems = document.querySelectorAll('.featured-grid-item');
  if (!gridItems.length || !('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  gridItems.forEach((it) => observer.observe(it));

  const badge = document.querySelector('.featured-badge');
  if (badge) {
    setInterval(() => {
      badge.classList.add('pulse');
      setTimeout(() => badge.classList.remove('pulse'), 1000);
    }, 3000);
  }
}

function initCheckboxes() {
  const checkboxes = document.querySelectorAll('.animated-checkbox-input');
  if (!checkboxes.length) return;
  function addRippleEffect(checkbox) {
    const label = checkbox.closest('.animated-checkbox');
    const checkmark = label.querySelector('.animated-checkbox-check');
    const existing = checkmark.querySelector('.ripple');
    if (existing) existing.remove();
    const ripple = document.createElement('span'); ripple.classList.add('ripple'); checkmark.appendChild(ripple);
    const size = Math.max(checkmark.offsetWidth, checkmark.offsetHeight) * 2.5;
    ripple.style.width = size + 'px'; ripple.style.height = size + 'px';
    ripple.style.left = -(size - checkmark.offsetWidth) / 2 + 'px';
    ripple.style.top = -(size - checkmark.offsetHeight) / 2 + 'px';
    setTimeout(() => ripple.remove(), 600);
  }
  checkboxes.forEach((cb) => {
    cb.addEventListener('keydown', function (e) {
      if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault(); this.checked = !this.checked; this.dispatchEvent(new Event('change', { bubbles: true })); addRippleEffect(this);
      }
    });
    cb.addEventListener('change', function () { addRippleEffect(this); });
  });
  // Inject ripple styles once
  if (!document.getElementById('ripple-styles')) {
    const style = document.createElement('style'); style.id = 'ripple-styles';
    style.textContent = `
      .animated-checkbox-check{overflow:hidden;position:relative}
      .ripple{position:absolute;background-color:rgba(52,152,219,.3);border-radius:50%;transform:scale(0);animation:ripple .6s linear;pointer-events:none}
      @keyframes ripple{to{transform:scale(1);opacity:0}}
      @media (prefers-color-scheme: dark){.ripple{background-color:rgba(77,171,247,.3)}}
    `; document.head.appendChild(style);
  }
}

function initImageComparison() {
  document.querySelectorAll('.image-comparison').forEach((slider) => {
    const container = slider.querySelector('.comparison-container');
    const after = slider.querySelector('.comparison-after');
    const handle = slider.querySelector('.comparison-handle');
    if (!container || !after || !handle) return;

    let isResizing = false;
    const start = (e) => { e.preventDefault(); isResizing = true; container.classList.add('active'); };
    const stop = () => { isResizing = false; container.classList.remove('active'); };
    const move = (e) => {
      if (!isResizing) return;
      const rect = container.getBoundingClientRect();
      let clientX = e.clientX; if (e.type === 'touchmove') clientX = e.touches[0].clientX;
      const pos = ((clientX - rect.left) / rect.width) * 100; const pct = Math.min(Math.max(pos, 0), 100);
      after.style.width = pct + '%'; handle.style.left = pct + '%'; handle.setAttribute('aria-valuenow', Math.round(pct));
    };

    handle.addEventListener('mousedown', start); handle.addEventListener('touchstart', start);
    document.addEventListener('mousemove', move); document.addEventListener('mouseup', stop);
    document.addEventListener('touchmove', move); document.addEventListener('touchend', stop);

    // Accessibility
    handle.setAttribute('tabindex', '0'); handle.setAttribute('role', 'slider'); handle.setAttribute('aria-label', 'Image comparison slider');
    handle.setAttribute('aria-valuemin', '0'); handle.setAttribute('aria-valuemax', '100'); handle.setAttribute('aria-valuenow', '50');
  });
}

function initTextEffects() { wrapCharacters('.auto-character-wrap'); }

function initDemos() {
  initFilterChips();
  initTabs();
  initTimeline();
  initStickyNav();
  initMasonry();
  initFeaturedGrid();
  initCheckboxes();
  initImageComparison();
  initTextEffects();
}

window.initDemos = initDemos;
document.addEventListener('DOMContentLoaded', initDemos);

