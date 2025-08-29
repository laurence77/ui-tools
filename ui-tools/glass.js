document.addEventListener('DOMContentLoaded', () => {
  const dispMap = document.querySelector('#glass-distortion feDisplacementMap');

  // Setup Glass Search components
  document.querySelectorAll('.glass-search').forEach((root) => {
    const input = root.querySelector('.search-input');
    const clearBtn = root.querySelector('.search-clear');
    const suggestions = root.querySelector('.search-suggestions');
    const container = root.querySelector('.search-container');

    // Pointer highlight
    root.addEventListener('mousemove', (e) => {
      const rect = root.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const specular = root.querySelector('.glass-specular');
      if (specular) {
        specular.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.05) 30%, rgba(255,255,255,0) 60%)`;
      }
    });
    root.addEventListener('mouseleave', () => {
      if (dispMap) dispMap.setAttribute('scale', '77');
      const specular = root.querySelector('.glass-specular');
      if (specular) specular.style.background = 'none';
    });

    if (input) {
      input.addEventListener('focus', () => {
        suggestions?.classList.add('active');
        container?.classList.add('expanded');
      });
      input.addEventListener('blur', (e) => {
        if (!e.relatedTarget || !e.relatedTarget.closest('.search-suggestions')) {
          setTimeout(() => {
            suggestions?.classList.remove('active');
            container?.classList.remove('expanded');
          }, 200);
        }
      });
      input.addEventListener('input', (e) => {
        const val = e.target.value || '';
        if (val.length) suggestions?.classList.add('active');
        if (typeof window.updateProjectsFilter === 'function') {
          window.updateProjectsFilter(val);
        }
      });
    }

    if (clearBtn && input) {
      clearBtn.addEventListener('click', () => {
        input.value = '';
        input.focus();
        suggestions?.classList.remove('active');
        if (typeof window.updateProjectsFilter === 'function') {
          window.updateProjectsFilter('');
        }
      });
    }

    root.querySelectorAll('.suggestion-group li').forEach((li) => {
      li.addEventListener('click', () => {
        const text = li.textContent.trim();
        if (input) input.value = text;
        suggestions?.classList.remove('active');
        input?.focus();
        if (typeof window.updateProjectsFilter === 'function') {
          window.updateProjectsFilter(text);
        }
      });
    });
  });

  // Setup Glass Sidebar components
  document.querySelectorAll('.glass-sidebar').forEach((root) => {
    root.addEventListener('mousemove', (e) => {
      const rect = root.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      // animate specular
      const specular = root.querySelector('.glass-specular');
      if (specular) {
        specular.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0.05) 30%, rgba(255,255,255,0) 60%)`;
      }
      // optional: vary filter intensity slightly with position
      if (dispMap) {
        const scale = Math.round(Math.min((x / rect.width) * 100, (y / rect.height) * 100));
        dispMap.setAttribute('scale', String(Math.max(30, Math.min(90, scale))));
      }
    });
    root.addEventListener('mouseleave', () => {
      if (dispMap) dispMap.setAttribute('scale', '77');
      const specular = root.querySelector('.glass-specular');
      if (specular) specular.style.background = 'none';
    });

    // Active nav state
    const navItems = root.querySelectorAll('.nav-item');
    navItems.forEach((item) => {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        navItems.forEach((n) => n.classList.remove('active'));
        item.classList.add('active');
      });
    });
  });
});

