document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile nav toggle
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 2. Reading progress bar & active section highlight
  const progressBar = document.getElementById('progressBar');
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const navItems = Array.from(document.querySelectorAll('.nav-links a'));

  const updateScrollUI = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && docHeight > 0) {
      progressBar.style.width = `${Math.min(100, (scrollTop / docHeight) * 100)}%`;
    }

    let currentId = sections[0]?.id || '';
    for (const sec of sections) {
      if (sec.offsetTop - 130 <= scrollTop) {
        currentId = sec.id;
      }
    }

    navItems.forEach((a) => {
      a.classList.toggle('active', a.getAttribute('href') === `#${currentId}`);
    });
  };

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  // 3. Code viewer tabs
  const codeTabs = document.querySelectorAll('.code-tab');
  const codeBlocks = document.querySelectorAll('.code-block');

  codeTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      codeTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });
      codeBlocks.forEach((block) => {
        block.classList.toggle('active', block.id === `tab-${target}`);
      });
    });
  });

  // 4. Interactive demo video chapter jump
  const video = document.getElementById('demoVideo');
  const chapterBtns = Array.from(document.querySelectorAll('.chapter-btn'));

  const setActiveChapter = (timeSec) => {
    let chosen = chapterBtns[0];
    for (const btn of chapterBtns) {
      if (Number(btn.dataset.time) <= timeSec + 0.5) {
        chosen = btn;
      }
    }
    chapterBtns.forEach((btn) => btn.classList.toggle('active', btn === chosen));
  };

  chapterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const t = Number(btn.dataset.time || 0);
      setActiveChapter(t);
      if (!video) return;

      const seekAndPlay = () => {
        try {
          if (video.seekable && video.seekable.length > 0 && video.seekable.end(0) >= t) {
            video.currentTime = t;
          } else {
            video.currentTime = t;
          }
        } catch (_) {}
        video.play().catch(() => {});
      };

      if (video.readyState >= 1) {
        seekAndPlay();
      } else {
        video.addEventListener('loadedmetadata', seekAndPlay, { once: true });
        video.load();
      }
    });
  });

  if (video) {
    video.addEventListener('timeupdate', () => {
      setActiveChapter(video.currentTime);
    });
  }
});
