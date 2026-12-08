// Initialize shared page behavior after the HTML and data scripts are ready.
document.addEventListener('DOMContentLoaded', () => {
  const isGitHubPagesPortfolio = window.location.hostname.toLowerCase() === 'ahensarch.github.io'
    && /^\/GithubPagesResume(?:\/|$)/.test(window.location.pathname);

  if (isGitHubPagesPortfolio) {
    const goatCounterScript = document.createElement('script');
    goatCounterScript.async = true;
    goatCounterScript.src = 'https://gc.zgo.at/count.js';
    goatCounterScript.dataset.goatcounter = 'https://ahensarch.goatcounter.com/count';
    document.head.append(goatCounterScript);

    document.querySelectorAll('[data-goatcounter-counter]').forEach(async counter => {
      const path = counter.dataset.goatcounterCounter;

      try {
        const response = await fetch(
          `https://ahensarch.goatcounter.com/counter/${encodeURIComponent(path)}.json`
        );
        if (response.status === 404 && path !== 'TOTAL') {
          counter.textContent = '0';
          return;
        }
        if (!response.ok) {
          throw new Error(`Counter request failed with status ${response.status}`);
        }

        const result = await response.json();
        if (typeof result.count !== 'string') {
          throw new Error('Counter response did not contain a formatted count');
        }
        counter.textContent = result.count;
      } catch (error) {
        console.error('Unable to load the public GoatCounter count:', error);
        counter.textContent = 'Unavailable';
      }
    });
  }

  // Keep the decorative paw cursor in sync with pointer movement and interactive elements.
  const cursorShell = document.querySelector('.cursor-shell');
  const cursorHome = cursorShell?.parentElement;

  if (cursorShell) {
    const moveCursor = (event) => {
      cursorShell.style.left = `${event.clientX}px`;
      cursorShell.style.top = `${event.clientY}px`;
    };

    window.addEventListener('pointermove', moveCursor);

    document.querySelectorAll('a, button, .project-card, .experience-card, .skill-chip').forEach(el => {
      el.addEventListener('pointerenter', () => {
        cursorShell.classList.add('is-interactive');
      });

      el.addEventListener('pointerleave', () => {
        cursorShell.classList.remove('is-interactive');
      });
    });
  }

  // Apply a saved theme preference, falling back to the visitor's operating-system setting.
  const themeToggle = document.querySelector('[data-theme-toggle]');
  const themeIcon = themeToggle?.querySelector('.theme-icon');

  const applyTheme = (theme) => {
    const isDark = theme === 'dark';
    document.body.classList.toggle('dark-theme', isDark);
    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', String(isDark));
      themeToggle.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
    }
    if (themeIcon) {
      themeIcon.textContent = isDark ? '☀️' : '🌙';
    }
    localStorage.setItem('portfolio-theme', theme);
  };

  const savedTheme = localStorage.getItem('portfolio-theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(savedTheme || (prefersDark ? 'dark' : 'light'));

  themeToggle?.addEventListener('click', () => {
    const nextTheme = document.body.classList.contains('dark-theme') ? 'light' : 'dark';
    applyTheme(nextTheme);
  });

  // Build the experience timeline and use a native dialog for each entry's full details.
  const experiences = window.portfolioExperience || [];
  const experienceTimeline = document.querySelector('[data-experience-timeline]');
  const experienceDialog = document.querySelector('#experience-dialog');

  if (experienceTimeline && experienceDialog) {
    const dialogCompany = experienceDialog.querySelector('[data-experience-company]');
    const dialogDates = experienceDialog.querySelector('[data-experience-dates]');
    const dialogRole = experienceDialog.querySelector('[data-experience-role]');
    const dialogDomain = experienceDialog.querySelector('[data-experience-domain]');
    const dialogSummary = experienceDialog.querySelector('[data-experience-summary]');
    const dialogHighlights = experienceDialog.querySelector('[data-experience-highlights]');

    experiences.forEach(experience => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'experience-card reveal';
      card.setAttribute('aria-haspopup', 'dialog');
      card.setAttribute('aria-label', `View ${experience.role} experience at ${experience.company}`);

      const content = document.createElement('span');
      content.className = 'experience-card-content';

      const company = document.createElement('span');
      company.className = 'experience-card-company';
      company.textContent = experience.company;

      const dates = document.createElement('time');
      dates.className = 'experience-card-dates';
      dates.textContent = experience.dates;

      const role = document.createElement('span');
      role.className = 'experience-card-role';
      role.textContent = experience.role;

      const domain = document.createElement('span');
      domain.className = 'experience-card-domain';
      domain.textContent = experience.Domain || experience.domain || '';

      const summary = document.createElement('span');
      summary.className = 'experience-card-summary';
      summary.textContent = experience.summary;

      const action = document.createElement('span');
      action.className = 'experience-card-action';
      action.textContent = 'Open details';

      content.append(company, role);
      if (domain.textContent) content.append(domain);
      content.append(summary, action);
      card.append(dates, content);
      card.addEventListener('click', () => {
        dialogCompany.textContent = experience.company;
        dialogDates.textContent = experience.location
          ? `${experience.dates} · ${experience.location}`
          : experience.dates;
        dialogRole.textContent = experience.role;
        dialogDomain.textContent = experience.Domain || experience.domain || '';
        dialogDomain.hidden = !dialogDomain.textContent;
        dialogSummary.textContent = experience.summary;
        dialogHighlights.replaceChildren();

        (experience.highlights || []).forEach(highlight => {
          const item = document.createElement('li');
          item.textContent = highlight;
          dialogHighlights.append(item);
        });

        if (cursorShell) experienceDialog.append(cursorShell);
        experienceDialog.showModal();
      });

      experienceTimeline.append(card);
    });

    experienceDialog.querySelector('.experience-dialog-close').addEventListener('click', () => {
      experienceDialog.close();
    });

    experienceDialog.addEventListener('close', () => {
      if (cursorShell && cursorHome) cursorHome.append(cursorShell);
      cursorShell?.classList.remove('is-interactive');
    });

    experienceDialog.addEventListener('click', event => {
      if (event.target === experienceDialog) experienceDialog.close();
    });
  }


  // Render project cards into any grid on the page, respecting an optional per-grid item limit.
  const portfolioProjects = window.portfolioProjects || [];
  const projectGrids = document.querySelectorAll('[data-project-grid]');

  projectGrids.forEach(grid => {
    const requestedLimit = Number(grid.dataset.limit);
    const projectsToShow = Number.isFinite(requestedLimit) && requestedLimit > 0
      ? portfolioProjects.slice(0, requestedLimit)
      : portfolioProjects;

    projectsToShow.forEach(project => {
      const card = document.createElement('article');
      card.className = 'project-card reveal';

      const glow = document.createElement('div');
      glow.className = 'card-glow';

      const content = document.createElement('div');
      content.className = 'card-content';

      const category = document.createElement('span');
      category.className = 'project-category';
      category.textContent = project.category;

      const title = document.createElement('h3');
      title.textContent = project.title;

      const description = document.createElement('p');
      description.textContent = project.description;

      content.append(category, title, description);

      if (Array.isArray(project.technologies) && project.technologies.length > 0) {
        const technologyList = document.createElement('ul');
        technologyList.className = 'tag-list';

        project.technologies.forEach(technology => {
          const tag = document.createElement('li');
          tag.textContent = technology;
          technologyList.append(tag);
        });

        content.append(technologyList);
      }

      const links = [
        { label: 'Documentation', url: project.documentationUrl },
        { label: 'Source Code', url: project.sourceUrl }
      ].filter(link => link.url);

      links.forEach(link => {
        const linkRow = document.createElement('div');
        linkRow.className = 'card-links';

        const anchor = document.createElement('a');
        anchor.href = link.url;
        anchor.target = '_blank';
        anchor.rel = 'noopener noreferrer';
        anchor.textContent = `${link.label} →`;
        linkRow.append(anchor);
        content.append(linkRow);
      });

      card.append(glow, content);
      grid.append(card);
    });
  });

  // Render skills from skills-data.js into any skills grid on the page.
  const portfolioSkills = window.portfolioSkills || [];
  const skillsGrids = document.querySelectorAll('[data-skills-grid]');

  skillsGrids.forEach(grid => {
    portfolioSkills.forEach(skill => {
      const chip = document.createElement('span');
      chip.className = 'skill-chip reveal';
      chip.textContent = skill;
      grid.append(chip);
    });
  });

  // Render certificates from certificates-data.js.
  const portfolioCertificates = window.portfolioCertificates || [];
  const certificatesGrid = document.querySelector('[data-certificates-grid]');

  if (certificatesGrid) {
    portfolioCertificates.forEach(certificate => {
      const card = document.createElement('article');
      card.className = 'profile-detail-card reveal';

      const type = document.createElement('span');
      type.className = 'profile-detail-type';
      type.textContent = certificate.type;

      const title = document.createElement('h3');
      title.textContent = certificate.title;

      card.append(type, title);

      if (certificate.description) {
        const description = document.createElement('p');
        description.textContent = certificate.description;
        card.append(description);
      }

      if (certificate.verificationUrl) {
        const link = document.createElement('a');
        link.className = 'profile-detail-link';
        link.href = certificate.verificationUrl;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.append(document.createTextNode('Verify credential '));

        const arrow = document.createElement('span');
        arrow.setAttribute('aria-hidden', 'true');
        arrow.textContent = '↗';
        link.append(arrow);
        card.append(link);
      }

      certificatesGrid.append(card);
    });
  }

  // Reveal content as it enters the viewport, then unobserve it to avoid repeat work.
  const revealElements = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  // Start the hero video when possible and leave the still image visible if playback fails.
  const heroVisual = document.querySelector('.hero-visual');
  const heroVideo = heroVisual?.querySelector('.hero-video');
  const cards = document.querySelectorAll('.project-card');

  if (heroVisual && heroVideo) {
    const useStillImage = () => {
      heroVisual.classList.remove('video-playing');
      heroVisual.classList.add('video-failed');
      heroVideo.pause();
    };

    heroVideo.addEventListener('playing', () => {
      heroVisual.classList.add('video-playing');
      heroVisual.classList.remove('video-failed');
    }, { once: true });

    heroVideo.addEventListener('error', useStillImage, { once: true });

    const playback = heroVideo.play();
    if (playback) {
      playback.then(() => {
        heroVisual.classList.add('video-playing');
        heroVisual.classList.remove('video-failed');
      }).catch(useStillImage);
    }
  }

  // Add pointer-driven tilt and ambient highlight effects to the hero illustration.
  if (heroVisual) {
    heroVisual.addEventListener('pointermove', (event) => {
      if (event.pointerType !== 'mouse') return;

      const rect = heroVisual.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;
      const rotateY = (px - 0.5) * 14;
      const rotateX = (0.5 - py) * 14;
      const pageX = (event.clientX / window.innerWidth) * 100;
      const pageY = (event.clientY / window.innerHeight) * 100;

      heroVisual.style.setProperty('--tilt-x', `${rotateX.toFixed(2)}deg`);
      heroVisual.style.setProperty('--tilt-y', `${rotateY.toFixed(2)}deg`);
      heroVisual.style.setProperty('--mouse-x', `${(px * 100).toFixed(1)}%`);
      heroVisual.style.setProperty('--mouse-y', `${(py * 100).toFixed(1)}%`);
      document.body.style.setProperty('--mouse-x', `${pageX}%`);
      document.body.style.setProperty('--mouse-y', `${pageY}%`);
    });

    heroVisual.addEventListener('pointerleave', () => {
      heroVisual.style.setProperty('--tilt-x', '0deg');
      heroVisual.style.setProperty('--tilt-y', '0deg');
      heroVisual.style.setProperty('--mouse-x', '50%');
      heroVisual.style.setProperty('--mouse-y', '50%');
      document.body.style.setProperty('--mouse-x', '50%');
      document.body.style.setProperty('--mouse-y', '50%');
    });
  }

  // Add subtle pointer tilt and neighbor movement to project cards on mouse devices.
  cards.forEach(card => {
    card.addEventListener('pointerenter', (event) => {
      if (event.pointerType !== 'mouse') return;

      card.classList.add('is-hovered');
      cards.forEach(otherCard => {
        if (otherCard !== card) otherCard.classList.add('is-shuffle-neighbor');
      });
    });

    card.addEventListener('pointermove', (event) => {
      if (event.pointerType !== 'mouse') return;

      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      const rotateY = (x - 0.5) * 5;
      const rotateX = (0.5 - y) * 5;

      card.style.setProperty('--mouse-x', `${(x * 100).toFixed(1)}%`);
      card.style.setProperty('--mouse-y', `${(y * 100).toFixed(1)}%`);
      card.style.setProperty('--card-tilt-x', `${rotateX.toFixed(2)}deg`);
      card.style.setProperty('--card-tilt-y', `${rotateY.toFixed(2)}deg`);
    });

    card.addEventListener('pointerleave', () => {
      card.classList.remove('is-hovered');
      card.style.setProperty('--card-tilt-x', '0deg');
      card.style.setProperty('--card-tilt-y', '0deg');
      cards.forEach(otherCard => otherCard.classList.remove('is-shuffle-neighbor'));
    });
  });

  document.querySelectorAll('a[href$=".pdf"]').forEach((link) => {
    link.addEventListener('click', () => {
      if (window.appInsights) {
        window.appInsights.trackEvent({ name: 'ResumeDownloaded' });
      }
    });
  });

});

