(() => {
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  const progress = document.querySelector('.progress span');
  if (progress) {
    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const value = max > 0 ? window.scrollY / max : 0;
      document.documentElement.style.setProperty('--progress', value.toFixed(4));
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    updateProgress();
  }

  const reveals = [...document.querySelectorAll('.reveal')];
  if (reveals.length) {
    if (reduce.matches) {
      reveals.forEach((element) => element.classList.add('is-in'));
    } else {
      const reveal = () => {
        for (const element of reveals) {
          if (!element.classList.contains('is-in') && element.getBoundingClientRect().top < window.innerHeight * 0.88) {
            element.classList.add('is-in');
          }
        }
      };
      window.addEventListener('scroll', reveal, { passive: true });
      window.addEventListener('resize', reveal);
      reveal();
    }
  }

  // Line glyphs for the services explorer, drawn as inline SVG
  const ICONS = {
    cube: '<path d="M12 3 21 8v8l-9 5-9-5V8l9-5Z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
    layout: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M9 9v11"/>',
    orbit: '<circle cx="12" cy="12" r="3"/><ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(-20 12 12)"/>',
    text: '<path d="M4 6h16M4 11h12M4 16h8"/>',
    target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/>',
    network: '<circle cx="12" cy="5" r="2"/><circle cx="5" cy="18" r="2"/><circle cx="19" cy="18" r="2"/><path d="M12 7v4M10 13l-4 3M14 13l4 3"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    chart: '<path d="M4 20V4M4 20h16"/><path d="M8 16v-5M13 16V8M18 16v-3"/>',
    loop: '<path d="M20 12a8 8 0 1 1-3-6.2"/><path d="M20 4v5h-5"/>',
    page: '<path d="M6 3h8l4 4v14H6V3Z"/><path d="M14 3v4h4M9 12h6M9 16h4"/>',
    send: '<path d="M3 11v3l14 6V5L3 11Z"/><path d="M7 13v5"/>',
    pin: '<path d="M12 21s-6-5.5-6-10a6 6 0 1 1 12 0c0 4.5-6 10-6 10Z"/><circle cx="12" cy="10.5" r="2"/>',
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18"/>',
  };
  const ICON_FOR = {
    'Brand strategy': 'cube',
    'Web design and build': 'layout',
    '3D and motion': 'orbit',
    'Content and copy': 'text',
    'UX and CRO': 'target',
    'SEO': 'search',
    'AI search optimization': 'spark',
    'Local SEO': 'pin',
    'Paid search': 'target',
    'Paid social': 'user',
    'Programmatic display': 'network',
    'Influencer and UGC': 'user',
    'Affiliate and partnerships': 'network',
    'Digital PR': 'send',
    'Landing pages': 'page',
    'Email and lifecycle': 'mail',
    'Automation and CRM': 'network',
    'Analytics and attribution': 'chart',
    'Community and social': 'user',
    'Retention and loyalty': 'loop',
  };
  const glyph = (name) => `<svg class="svc-glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.cube}</svg>`;

  // Services explorer: upgrades the static family lists into tabs + a detail panel
  const families = document.querySelector('.families');
  if (families) {
    const groups = [...families.querySelectorAll('.family')];
    const explorer = document.createElement('div');
    explorer.className = 'explorer';
    families.parentNode.insertBefore(explorer, families);

    const tabs = document.createElement('div');
    tabs.className = 'explorer__tabs';
    tabs.setAttribute('role', 'tablist');
    tabs.setAttribute('aria-label', 'Service families');
    explorer.appendChild(tabs);

    const body = document.createElement('div');
    body.className = 'explorer__body';
    explorer.appendChild(body);
    body.appendChild(families);
    families.classList.add('explorer__list');

    const panel = document.createElement('aside');
    panel.className = 'explorer__detail';
    panel.innerHTML = '<div class="explorer__glyph" aria-hidden="true"></div><p class="explorer__name"></p><p class="explorer__desc"></p><a class="explorer__link link" href="services.html">Read the full brief</a>';
    body.appendChild(panel);

    const select = (button, desc, icon) => {
      document.querySelectorAll('.family__btn').forEach((b) => b.removeAttribute('aria-current'));
      button.setAttribute('aria-current', 'true');
      panel.querySelector('.explorer__glyph').innerHTML = glyph(icon);
      panel.querySelector('.explorer__name').textContent = button.textContent;
      panel.querySelector('.explorer__desc').textContent = desc;
      panel.classList.remove('is-in');
      void panel.offsetWidth;
      panel.classList.add('is-in');
    };

    const tabButtons = groups.map((group, index) => {
      group.id = `family-panel-${index}`;
      group.setAttribute('role', 'tabpanel');
      group.tabIndex = 0;
      const tab = document.createElement('button');
      tab.type = 'button';
      tab.className = 'explorer__tab';
      tab.id = `family-tab-${index}`;
      tab.textContent = group.querySelector('.family__title').textContent;
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-controls', group.id);
      tab.setAttribute('aria-selected', index === 0 ? 'true' : 'false');
      tab.tabIndex = index === 0 ? 0 : -1;
      group.setAttribute('aria-labelledby', tab.id);
      tabs.appendChild(tab);
      return tab;
    });

    const activateFamily = (index, focus = false) => {
      tabButtons.forEach((tab, i) => {
        const active = i === index;
        tab.setAttribute('aria-selected', String(active));
        tab.tabIndex = active ? 0 : -1;
        groups[i].hidden = !active;
      });
      const first = groups[index].querySelector('.family__btn');
      if (first) first.click();
      if (focus) tabButtons[index].focus();
    };

    tabButtons.forEach((tab, index) => {
      tab.addEventListener('click', () => activateFamily(index));
      tab.addEventListener('keydown', (event) => {
        const keys = ['ArrowLeft', 'ArrowRight', 'Home', 'End'];
        if (!keys.includes(event.key)) return;
        event.preventDefault();
        let next = index;
        if (event.key === 'ArrowLeft') next = (index - 1 + tabButtons.length) % tabButtons.length;
        if (event.key === 'ArrowRight') next = (index + 1) % tabButtons.length;
        if (event.key === 'Home') next = 0;
        if (event.key === 'End') next = tabButtons.length - 1;
        activateFamily(next, true);
      });
    });

    groups.forEach((group) => {
      group.querySelectorAll('.family__item').forEach((item) => {
        const name = item.querySelector('.family__name');
        const desc = item.querySelector('.family__desc')?.textContent || '';
        const icon = ICON_FOR[name.textContent] || 'cube';
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'family__name family__btn';
        button.textContent = name.textContent;
        button.insertAdjacentHTML('afterbegin', glyph(icon));
        name.replaceWith(button);
        button.addEventListener('click', () => select(button, desc, icon));
      });
    });

    activateFamily(0);
  }

  document.querySelectorAll('.tilt').forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      if (!fine.matches || reduce.matches) return;
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.setProperty('--ry', `${(x * 8).toFixed(2)}deg`);
      card.style.setProperty('--rx', `${(-y * 8).toFixed(2)}deg`);
    });
    card.addEventListener('pointerleave', () => {
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
    });
  });

  const form = document.getElementById('brief');
  const status = document.getElementById('form-status');
  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const name = String(data.get('name') || '');
      const email = String(data.get('email') || '');
      const project = String(data.get('project') || '');
      const subject = encodeURIComponent(`New project brief from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${project}`);
      window.location.href = `mailto:hello@parallax.studio?subject=${subject}&body=${body}`;
      if (status) status.textContent = 'Your mail app should be open with the brief ready to send.';
    });
  }
})();
