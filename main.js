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
