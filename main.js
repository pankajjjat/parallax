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
    panel.innerHTML = '<p class="explorer__name"></p><p class="explorer__desc"></p><a class="explorer__link link" href="services.html">Read the full brief</a>';
    body.appendChild(panel);

    const select = (button, desc) => {
      document.querySelectorAll('.family__btn').forEach((b) => b.removeAttribute('aria-current'));
      button.setAttribute('aria-current', 'true');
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
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'family__name family__btn';
        button.textContent = name.textContent;
        name.replaceWith(button);
        button.addEventListener('click', () => select(button, desc));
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
