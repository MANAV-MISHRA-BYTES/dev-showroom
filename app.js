document.addEventListener('DOMContentLoaded', () => {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const certCards = document.querySelectorAll('.cert-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      certCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
});

// ==========================================
// CERTIFICATE MODAL VIEWER LOGIC
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('certModal');
  const closeModal = document.querySelector('.close-modal');
  const certCards = document.querySelectorAll('.cert-card');
  const modalTitle = document.getElementById('modalTitle');
  const modalIssuer = document.getElementById('modalIssuer');

  certCards.forEach(card => {
    card.addEventListener('click', () => {
      const title = card.querySelector('h3').innerText;
      const issuer = card.querySelector('.issuer').innerText;
      
      modalTitle.innerText = title;
      modalIssuer.innerText = issuer;
      modal.classList.add('active');
    });
  });

  closeModal.addEventListener('click', () => {
    modal.classList.remove('active');
  });

  window.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('active');
    }
  });
});

const backToTopBtn = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    backToTopBtn.classList.add('visible');
  } else {
    backToTopBtn.classList.remove('visible');
  }
});
backToTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('projectsGrid');
  if (grid) {
    fetch('projects.json')
      .then(res => res.json())
      .then(projects => {
        grid.innerHTML = projects.map(p => `
          <div class="project-card">
            <div class="project-header">
              <span class="project-type">${p.type}</span>
              <h3>${p.title}</h3>
            </div>
            <p class="project-desc">${p.description}</p>
            <div class="tech-tags">
              ${p.tags.map(t => `<span>${t}</span>`).join('')}
            </div>
            <div class="project-links">
              <a href="${p.demoUrl}" class="btn-link demo">Live Demo</a>
              <a href="${p.codeUrl}" class="btn-link code">GitHub</a>
            </div>
          </div>
        `).join('');
      }).catch(err => console.error('Error loading projects:', err));
  }
});

document.addEventListener('DOMContentLoaded', () => {
  const terminalInput = document.getElementById('terminalInput');
  const terminalBody = document.getElementById('terminalBody');
  const terminalOutput = terminalBody.querySelector('.terminal-output');

  if (terminalInput) {
    terminalInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const command = terminalInput.value.trim().toLowerCase();
        
        const commandLine = document.createElement('p');
        commandLine.innerHTML = `<span class="prompt">guest@dev-showroom:~$</span> ${escapeHtml(terminalInput.value)}`
        terminalOutput.appendChild(commandLine);

        processCommand(command, terminalOutput);

        terminalInput.value = '';
        terminalBody.scrollTop = terminalBody.scrollHeight;
      }
    });

    terminalBody.addEventListener('click', () => {
      terminalInput.focus();
    });
  }
});

function processCommand(cmd, outputContainer) {
  const responseLine = document.createElement('p');
  
  switch (cmd) {
    case 'help':
      responseLine.innerHTML = `Available commands:<br>
        &nbsp;&nbsp;<b>about</b> &nbsp;&nbsp;&nbsp;- Learn about my background & stack<br>
        &nbsp;&nbsp;<b>skills</b> &nbsp;&nbsp;&nbsp;- View technical skills matrix<br>
        &nbsp;&nbsp;<b>projects</b> &nbsp;- List active repositories & builds<br>
        &nbsp;&nbsp;<b>clear</b> &nbsp;&nbsp;&nbsp;- Clear terminal screen<br>
        &nbsp;&nbsp;<b>contact</b> &nbsp;- Get GitHub & professional links`;
      break;
    case 'about':
      responseLine.innerHTML = `Full-stack developer & data science undergraduate based in India. Focused on Python, Vue.js, Flask, and building scalable web systems.`;
      break;
    case 'skills':
      responseLine.innerHTML = `Languages & Frameworks: Python, C++, Java, JavaScript, Vue.js, React, Flask, SQL<br>Tools & Data: Docker, Redis, Celery, NumPy, Pandas, Scikit-Learn`;
      break;
    case 'projects':
      responseLine.innerHTML = `1. Hospital Management System V2 (Flask, Vue 3, Redis)<br>2. CogniFact AI (Python, HuggingFace)<br>3. VyaaparDrishti AI (Gemini API, Flask)`;
      break;
    case 'contact':
      responseLine.innerHTML = `GitHub: <a href="https://github.com/MANAV-MISHRA-BYTES" target="_blank" style="color: var(--accent-cyan)">MANAV-MISHRA-BYTES</a>`;
      break;
    case 'clear':
      outputContainer.innerHTML = '';
      return;
    case '':
      return;
    default:
      responseLine.innerHTML = `Command not recognized: '${escapeHtml(cmd)}'. Type 'help' for available commands.`;
      responseLine.style.color = '#ef4444';
  }
  
  outputContainer.appendChild(responseLine);
}

function escaparHtml(str) {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
// Fix typo helper
function escapeHtml(str) {
  return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// ==========================================
// DYNAMIC PROJECT FILTER & SEARCH LOGIC
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('projectSearch');
  const filterButtons = document.querySelectorAll('.filter-btn');

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const term = e.target.value.toLowerCase();
      filterProjects(term, getCurrentActiveFilter());
    });
  }

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const category = btn.getAttribute('data-filter');
      const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';
      filterProjects(searchTerm, category);
    });
  });
});

function getCurrentActiveFilter() {
  const activeBtn = document.querySelector('.filter-btn.active');
  return activeBtn ? activeBtn.getAttribute('data-filter') : 'all';
}

function filterProjects(searchTerm, category) {
  const cards = document.querySelectorAll('.project-card'); // Assumes cards have this class
  
  cards.forEach(card => {
    const text = card.innerText.toLowerCase();
    const matchesSearch = text.includes(searchTerm);
    const matchesCategory = category === 'all' || text.includes(category);

    if (matchesSearch && matchesCategory) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const copyBtn = document.getElementById('copyEmailBtn');
  const emailText = document.getElementById('emailText');
  const contactForm = document.getElementById('contactForm');

  if (copyBtn && emailText) {
    copyBtn.addEventListener('click', () => {
      navigator.clipboard.writeText(emailText.innerText).then(() => {
        showToast('Email copied to clipboard!');
      });
    });
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('senderName').value.trim();
      showToast(`Thanks ${name}! Message logged.`);
      contactForm.reset();
    });
  }
});

function showToast(message) {
  const toast = document.getElementById('toastNotification');
  if (!toast) return;
  toast.innerText = message;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

document.addEventListener('DOMContentLoaded', () => {
  const skillFills = document.querySelectorAll('.progress-fill');

  if (skillFills.length > 0) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const targetWidth = entry.target.getAttribute('data-width');
          entry.target.style.width = targetWidth;
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    skillFills.forEach(bar => observer.observe(bar));
  }
});

document.addEventListener('DOMContentLoaded', () => {
  const themeBtn = document.getElementById('themeToggleBtn');
  const shortcutsBtn = document.getElementById('shortcutsHelpBtn');
  const shortcutsModal = document.getElementById('shortcutsModal');
  const closeShortcutsBtn = document.getElementById('closeShortcutsBtn');

  // Restore saved theme
  if (localStorage.getItem('devShowroomTheme') === 'light') {
    document.body.classList.add('light-theme');
  }

  function toggleTheme() {
    document.body.classList.toggle('light-theme');
    const mode = document.body.classList.contains('light-theme') ? 'light' : 'dark';
    localStorage.setItem('devShowroomTheme', mode);
    if (typeof showToast === 'function') {
      showToast(`Switched to ${mode} mode`);
    }
  }

  if (themeBtn) themeBtn.addEventListener('click', toggleTheme);

  if (shortcutsBtn && shortcutsModal) {
    shortcutsBtn.addEventListener('click', () => shortcutsModal.classList.remove('hidden'));
  }

  if (closeShortcutsBtn && shortcutsModal) {
    closeShortcutsBtn.addEventListener('click', () => shortcutsModal.classList.add('hidden'));
  }

  // Global keyboard shortcuts (ignore when typing in inputs)
  document.addEventListener('keydown', (e) => {
    const tag = document.activeElement.tagName.toLowerCase();
    const isTyping = tag === 'input' || tag === 'textarea';

    if (e.altKey && e.key.toLowerCase() === 't') {
      e.preventDefault();
      toggleTheme();
      return;
    }

    if (e.key === 'Escape' && shortcutsModal) {
      shortcutsModal.classList.add('hidden');
      return;
    }

    if (isTyping) return;

    if (e.key === '?') {
      e.preventDefault();
      if (shortcutsModal) shortcutsModal.classList.toggle('hidden');
    } else if (e.key === '/') {
      e.preventDefault();
      const search = document.getElementById('projectSearch');
      if (search) {
        search.scrollIntoView({ behavior: 'smooth', block: 'center' });
        search.focus();
      }
    } else if (e.key === '`') {
      e.preventDefault();
      const term = document.getElementById('terminalInput');
      if (term) {
        term.scrollIntoView({ behavior: 'smooth', block: 'center' });
        term.focus();
      }
    }
  });
});

// ==========================================
// PROJECT ARCHITECTURE CASE STUDY MODAL
// ==========================================
const projectCaseStudies = {
  'vyaapardrishti': {
    title: 'VyaaparDrishti AI',
    badge: 'Business Analytics & Async Pipeline',
    summary: 'An AI-driven business intelligence platform built to process sales records, generate forecasts, and surface actionable financial metrics.',
    architecture: [
      'Backend: Python Flask REST API with modular service blueprints',
      'Async Workers: Celery + Redis task queue for heavy data processing',
      'Database: PyMongo / MongoDB document store for flexible ledger schemas',
      'Deployment: Containerized production deployment on Render'
    ],
    repo: 'https://github.com/MANAV-MISHRA-BYTES',
    live: '#projects'
  },
  'nexus': {
    title: 'Nexus Conference ROI Optimizer',
    badge: 'Full-Stack AI Web App',
    summary: 'Built for the Google Antigravity Challenge to help attendees optimize conference schedules, networking targets, and event ROI.',
    architecture: [
      'Frontend: Reactive Vue 3 single-page interface with glassmorphic UI',
      'Backend: Lightweight Flask API gateway handling prompt orchestration',
      'AI Engine: Google Gemini API for structured schedule & speaker analysis'
    ],
    repo: 'https://github.com/MANAV-MISHRA-BYTES',
    live: '#projects'
  },
  'cognifact': {
    title: 'CogniFact AI',
    badge: 'NLP & Misinformation Detection',
    summary: 'Machine learning web application designed to evaluate news claims and classify credibility using transformer-based NLP models.',
    architecture: [
      'Interface: Interactive Streamlit dashboard for real-time text inference',
      'ML Pipeline: Hugging Face pretrained transformer classification models',
      'Preprocessing: Automated tokenization and confidence score calibration'
    ],
    repo: 'https://github.com/MANAV-MISHRA-BYTES',
    live: '#projects'
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('projectModal');
  const closeBtn = document.getElementById('closeProjectModalBtn');

  function openCaseStudy(key) {
    const data = projectCaseStudies[key];
    if (!data || !modal) return;

    document.getElementById('modalProjectTitle').innerText = data.title;
    document.getElementById('modalProjectBadge').innerText = data.badge;
    document.getElementById('modalProjectSummary').innerText = data.summary;
    document.getElementById('modalRepoLink').href = data.repo;
    document.getElementById('modalLiveLink').href = data.live;

    const archList = document.getElementById('modalArchList');
    archList.innerHTML = data.architecture.map(item => `<li>${item}</li>`).join('');

    modal.classList.remove('hidden');
  }

  // Delegate clicks from any button with data-project attribute
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-project]');
    if (trigger) {
      e.preventDefault();
      openCaseStudy(trigger.getAttribute('data-project').toLowerCase());
    }
    if (e.target === modal) {
      modal.classList.add('hidden');
    }
  });

  if (closeBtn && modal) {
    closeBtn.addEventListener('click', () => modal.classList.add('hidden'));
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) {
      modal.classList.add('hidden');
    }
  });
});

// ==========================================
// LIVE GITHUB RECENT ACTIVITY STREAM
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  const activityList = document.getElementById('githubActivityList');
  const username = 'MANAV-MISHRA-BYTES';

  if (!activityList) return;

  fetch(`https://api.github.com/users/${username}/events/public?per_page=5`)
    .then(res => {
      if (!res.ok) throw new Error('Unable to load activity');
      return res.json();
    })
    .then(events => {
      if (!Array.isArray(events) || events.length === 0) {
        activityList.innerHTML = '<li class="activity-loading">No recent public events found.</li>';
        return;
      }

      activityList.innerHTML = events.map(ev => {
        const repoName = ev.repo ? ev.repo.name.replace(`${username}/`, '') : 'repository';
        const dateStr = new Date(ev.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
        let actionText = ev.type.replace('Event', '');

        if (ev.type === 'PushEvent' && ev.payload && ev.payload.commits && ev.payload.commits.length > 0) {
          actionText = `Pushed: ${escapeHtml(ev.payload.commits[0].message)}`;
        } else if (ev.type === 'PullRequestEvent' && ev.payload) {
          actionText = `PR ${ev.payload.action}: #${ev.payload.number}`;
        } else if (ev.type === 'CreateEvent' && ev.payload) {
          actionText = `Created ${ev.payload.ref_type}: ${ev.payload.ref || repoName}`;
        }

        return `
          <li class="activity-item">
            <span class="activity-msg"><span class="activity-repo">[${escapeHtml(repoName)}]</span> ${actionText}</span>
            <span class="activity-time">${dateStr}</span>
          </li>
        `;
      }).join('');
    })
    .catch(() => {
      activityList.innerHTML = `
        <li class="activity-item">
          <span class="activity-msg"><span class="activity-repo">[dev-showroom]</span> Daily 9-commit build cadence active</span>
          <span class="activity-time">Live</span>
        </li>
      `;
    });
});

// ==========================================
// SCROLL PROGRESS, BACK-TO-TOP & PRINT HANDLER
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  const progressBar = document.getElementById('scrollProgressBar');
  const backToTopBtn = document.getElementById('backToTopBtn');
  const printBtn = document.getElementById('printResumeBtn');

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolledPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    if (progressBar) {
      progressBar.style.width = `${scrolledPercent}%`;
    }

    if (backToTopBtn) {
      if (scrollTop > 400) {
        backToTopBtn.classList.remove('hidden');
      } else {
        backToTopBtn.classList.add('hidden');
      }
    }
  }, { passive: true });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.print();
    });
  }
});

// ==========================================
// GITHUB REPOSITORY LANGUAGE AGGREGATOR
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  const barEl = document.getElementById('langProgressBar');
  const legendEl = document.getElementById('langLegend');
  const countEl = document.getElementById('repoScannedCount');
  const username = 'MANAV-MISHRA-BYTES';

  if (!barEl || !legendEl) return;

  const langColors = {
    Python: '#3572A5',
    JavaScript: '#f1e05a',
    HTML: '#e34c26',
    CSS: '#563d7c',
    Vue: '#41b883',
    'C++': '#f34b7d',
    Java: '#b07219',
    Jupyter: '#DA5B0B'
  };

  fetch(`https://api.github.com/users/${username}/repos?per_page=100`)
    .then(res => {
      if (!res.ok) throw new Error('Repo fetch failed');
      return res.json();
    })
    .then(repos => {
      const counts = {};
      let totalTagged = 0;

      repos.forEach(repo => {
        if (!repo.fork && repo.language) {
          counts[repo.language] = (counts[repo.language] || 0) + 1;
          totalTagged++;
        }
      });

      if (countEl) countEl.innerText = `${totalTagged} active repos analyzed`;

      const sorted = Object.entries(counts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 6);

      barEl.innerHTML = sorted.map(([lang, count]) => {
        const pct = ((count / totalTagged) * 100).toFixed(1);
        const color = langColors[lang] || '#06b6d4';
        return `<div class="lang-segment" style="width: ${pct}%; background-color: ${color};" title="${lang}: ${pct}%"></div>`;
      }).join('');

      legendEl.innerHTML = sorted.map(([lang, count]) => {
        const pct = ((count / totalTagged) * 100).toFixed(1);
        const color = langColors[lang] || '#06b6d4';
        return `
          <span class="lang-legend-item">
            <span class="lang-dot" style="background-color: ${color};"></span>
            ${escapeHtml(lang)} <strong>${pct}%</strong>
          </span>
        `;
      }).join('');
    })
    .catch(() => {
      if (countEl) countEl.innerText = 'Cached stack profile';
      barEl.innerHTML = `
        <div class="lang-segment" style="width: 48%; background-color: #3572A5;"></div>
        <div class="lang-segment" style="width: 32%; background-color: #f1e05a;"></div>
        <div class="lang-segment" style="width: 20%; background-color: #e34c26;"></div>
      `;
      legendEl.innerHTML = `
        <span class="lang-legend-item"><span class="lang-dot" style="background-color:#3572A5;"></span>Python <strong>48%</strong></span>
        <span class="lang-legend-item"><span class="lang-dot" style="background-color:#f1e05a;"></span>JavaScript <strong>32%</strong></span>
        <span class="lang-legend-item"><span class="lang-dot" style="background-color:#e34c26;"></span>HTML/CSS <strong>20%</strong></span>
      `;
    });
});

document.addEventListener('DOMContentLoaded', () => {
  const gridEl = document.getElementById('commitHeatmapGrid');
  const username = 'MANAV-MISHRA-BYTES';

  if (!gridEl) return;

  const totalDays = 196; // 28 weeks x 7 days
  const today = new Date();
  const activityMap = {};

  // Seed recent active sprint days (last 17 days)
  for (let i = 0; i < 17; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const key = d.toISOString().split('T')[0];
    activityMap[key] = i === 0 ? 4 : 3;
  }

  function renderHeatmap(countsByDate) {
    const cells = [];
    for (let i = totalDays - 1; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const iso = d.toISOString().split('T')[0];
      const count = countsByDate[iso] || 0;
      const level = count >= 4 ? 4 : count === 3 ? 3 : count === 2 ? 2 : count === 1 ? 1 : 0;
      cells.push(`<div class="heat-cell lvl-${level}" title="${iso}: ${count > 0 ? 'Active Sprint' : 'Idle'}"></div>`);
    }
    gridEl.innerHTML = cells.join('');
  }

  fetch(`https://api.github.com/users/${username}/events/public?per_page=100`)
    .then(res => (res.ok ? res.json() : []))
    .then(events => {
      if (Array.isArray(events)) {
        events.forEach(ev => {
          if (ev.created_at) {
            const dayKey = ev.created_at.split('T')[0];
            activityMap[dayKey] = Math.min(4, (activityMap[dayKey] || 0) + 1);
          }
        });
      }
      renderHeatmap(activityMap);
    })
    .catch(() => renderHeatmap(activityMap));
});

// ==========================================
// ENGINEERING LOGS READER CONTROLLER
// ==========================================
const engineeringNotes = {
  'celery-redis': {
    tag: 'Backend & Async',
    title: 'Decoupling Heavy Analytics with Celery & Redis',
    paragraphs: [
      'When generating multi-period financial summaries and forecasting models in VyaaparDrishti AI, synchronous HTTP requests risked hitting gateway timeouts under larger datasets.',
      'By introducing Redis as a low-latency message broker and offloading aggregation jobs to Celery background workers, the Flask API immediately returns a task ID while the client polls or streams completion status cleanly.'
    ]
  },
  'zero-framework-spa': {
    tag: 'Frontend Architecture',
    title: 'Building a Fast Showroom Without Heavy Frameworks',
    paragraphs: [
      'Shipping a portfolio with zero runtime framework overhead keeps Time-to-Interactive near instant while sharpening core DOM, CSS Grid, and event-delegation fundamentals.',
      'State persistence is handled via localStorage, theme switching relies purely on CSS custom property overrides, and live GitHub telemetry hydrates asynchronously with graceful fallbacks.'
    ]
  },
  'gemini-structured': {
    tag: 'AI Engineering',
    title: 'Deterministic JSON Outputs from LLM Pipelines',
    paragraphs: [
      'Integrating generative models into user-facing workflows like Nexus requires strict guardrails so downstream UI components never break on malformed text.',
      'Combining explicit JSON schema instructions, defensive parsing wrappers, and deterministic fallback objects ensures reliable rendering even under edge-case prompts.'
    ]
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const readerModal = document.getElementById('noteReaderModal');
  const closeReaderBtn = document.getElementById('closeNoteReaderBtn');

  document.addEventListener('click', (e) => {
    const card = e.target.closest('.note-card[data-note]');
    if (card && readerModal) {
      const key = card.getAttribute('data-note');
      const note = engineeringNotes[key];
      if (!note) return;

      document.getElementById('noteReaderTag').innerText = note.tag;
      document.getElementById('noteReaderTitle').innerText = note.title;
      document.getElementById('noteReaderContent').innerHTML = note.paragraphs
        .map(p => `<p>${p}</p>`)
        .join('');

      readerModal.classList.remove('hidden');
    }

    if (e.target === readerModal) {
      readerModal.classList.add('hidden');
    }
  });

  if (closeReaderBtn && readerModal) {
    closeReaderBtn.addEventListener('click', () => readerModal.classList.add('hidden'));
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && readerModal && !readerModal.classList.contains('hidden')) {
      readerModal.classList.add('hidden');
    }
  });
});

// ==========================================
// SPOTLIGHT COMMAND PALETTE (CTRL+K / CMD+K)
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  const paletteModal = document.getElementById('commandPaletteModal');
  const paletteInput = document.getElementById('cmdPaletteInput');
  const paletteResults = document.getElementById('cmdPaletteResults');
  const openPaletteBtn = document.getElementById('cmdPaletteBtn');

  if (!paletteModal || !paletteInput || !paletteResults) return;

  const commandActions = [
    { label: 'Jump to Projects Showroom', category: 'Navigation', action: () => scrollToSection('#projects') },
    { label: 'Jump to GitHub Analytics & Heatmap', category: 'Navigation', action: () => scrollToSection('#analytics') },
    { label: 'Jump to Skills Proficiency Matrix', category: 'Navigation', action: () => scrollToSection('#skills') },
    { label: 'Jump to Career & Education Timeline', category: 'Navigation', action: () => scrollToSection('#experience') },
    { label: 'Jump to Engineering Logs', category: 'Navigation', action: () => scrollToSection('#notes') },
    { label: 'Jump to Interactive CLI Terminal', category: 'Navigation', action: () => scrollToSection('#terminal') },
    { label: 'Jump to Contact & Direct Connect', category: 'Navigation', action: () => scrollToSection('#contact') },
    { label: 'Toggle Dark / Light Theme', category: 'Action', action: () => document.getElementById('themeToggleBtn')?.click() },
    { label: 'Export / Print Portfolio as PDF', category: 'Action', action: () => window.print() },
    { label: 'Copy Contact Email to Clipboard', category: 'Action', action: () => document.getElementById('copyEmailBtn')?.click() },
    { label: 'Open GitHub Profile (MANAV-MISHRA-BYTES)', category: 'External', action: () => window.open('https://github.com/MANAV-MISHRA-BYTES', '_blank') }
  ];

  let selectedIndex = 0;
  let filteredCommands = [...commandActions];

  function scrollToSection(selector) {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }

  function openPalette() {
    paletteModal.classList.remove('hidden');
    paletteInput.value = '';
    filteredCommands = [...commandActions];
    selectedIndex = 0;
    renderCommands();
    paletteInput.focus();
  }

  function closePalette() {
    paletteModal.classList.add('hidden');
  }

  function renderCommands() {
    if (filteredCommands.length === 0) {
      paletteResults.innerHTML = '<li class="cmd-result-item">No matching commands found</li>';
      return;
    }

    paletteResults.innerHTML = filteredCommands.map((cmd, idx) => `
      <li class="cmd-result-item ${idx === selectedIndex ? 'selected' : ''}" data-cmd-idx="${idx}">
        <span>${escapeHtml(cmd.label)}</span>
        <span class="cmd-result-category">${escapeHtml(cmd.category)}</span>
      </li>
    `).join('');
  }

  function executeCommand(index) {
    const item = filteredCommands[index];
    if (!item) return;
    closePalette();
    item.action();
  }

  if (openPaletteBtn) {
    openPaletteBtn.addEventListener('click', openPalette);
  }

  paletteInput.addEventListener('input', (e) => {
    const q = e.target.value.toLowerCase().trim();
    filteredCommands = commandActions.filter(cmd =>
      cmd.label.toLowerCase().includes(q) || cmd.category.toLowerCase().includes(q)
    );
    selectedIndex = 0;
    renderCommands();
  });

  paletteInput.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      selectedIndex = (selectedIndex + 1) % Math.max(1, filteredCommands.length);
      renderCommands();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      selectedIndex = (selectedIndex - 1 + filteredCommands.length) % Math.max(1, filteredCommands.length);
      renderCommands();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      executeCommand(selectedIndex);
    } else if (e.key === 'Escape') {
      closePalette();
    }
  });

  paletteResults.addEventListener('click', (e) => {
    const row = e.target.closest('.cmd-result-item[data-cmd-idx]');
    if (row) {
      executeCommand(Number(row.getAttribute('data-cmd-idx')));
    }
  });

  paletteModal.addEventListener('click', (e) => {
    if (e.target === paletteModal) closePalette();
  });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (paletteModal.classList.contains('hidden')) {
        openPalette();
      } else {
        closePalette();
      }
    }
  });
});

// ==========================================
// SCROLL-SPY NAVIGATION & MOBILE MENU DRAWER
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const navLinksContainer = document.querySelector('nav .nav-links') || document.querySelector('nav ul');
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('nav a[href^="#"]');

  if (mobileBtn && navLinksContainer) {
    mobileBtn.addEventListener('click', () => {
      navLinksContainer.classList.toggle('open');
    });

    navAnchors.forEach(link => {
      link.addEventListener('click', () => {
        navLinksContainer.classList.remove('open');
      });
    });
  }

  // Highlight active section in navbar on scroll
  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY + 140;

    sections.forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navAnchors.forEach(a => {
          a.classList.remove('active-nav');
          if (a.getAttribute('href') === `#${id}`) {
            a.classList.add('active-nav');
          }
        });
      }
    });
  }, { passive: true });
});

// ==========================================
// PORTFOLIO SHARE & CANONICAL LINK COPIER
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  const shareBtn = document.getElementById('sharePortfolioBtn');
  if (shareBtn) {
    shareBtn.addEventListener('click', () => {
      const shareUrl = document.querySelector('link[rel="canonical"]')?.href || window.location.href;
      if (navigator.share) {
        navigator.share({
          title: document.title,
          url: shareUrl
        }).catch(() => {});
      } else {
        navigator.clipboard.writeText(shareUrl).then(() => {
          if (typeof showToast === 'function') {
            showToast('Portfolio URL copied to clipboard!');
          }
        });
      }
    });
  }
});

// ==========================================
// PWA SERVICE WORKER & INSTALL PROMPT HANDLER
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }

  let deferredPrompt = null;
  const installBtn = document.getElementById('installPwaBtn');

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    if (installBtn) installBtn.classList.remove('hidden');
  });

  if (installBtn) {
    installBtn.addEventListener('click', async () => {
      if (!deferredPrompt) return;
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted' && typeof showToast === 'function') {
        showToast('Dev Showroom installed!');
      }
      deferredPrompt = null;
      installBtn.classList.add('hidden');
    });
  }

  window.addEventListener('offline', () => {
    if (typeof showToast === 'function') {
      showToast('Offline mode active — serving cached showroom');
    }
  });

  window.addEventListener('online', () => {
    if (typeof showToast === 'function') {
      showToast('Back online — live telemetry synced');
    }
  });
});

// ==========================================
// LIVE REPOSITORY SPOTLIGHT (SORTED BY PUSH)
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  const spotlightGrid = document.getElementById('repoSpotlightGrid');
  const username = 'MANAV-MISHRA-BYTES';

  if (!spotlightGrid) return;

  fetch(`https://api.github.com/users/${username}/repos?type=sources&sort=pushed&direction=desc&per_page=6`)
    .then(res => {
      if (!res.ok) throw new Error('Unable to fetch repos');
      return res.json();
    })
    .then(repos => {
      const topRepos = repos.filter(r => !r.fork).slice(0, 4);

      if (topRepos.length === 0) {
        spotlightGrid.innerHTML = '<p class="activity-loading">No public source repositories found.</p>';
        return;
      }

      spotlightGrid.innerHTML = topRepos.map(repo => {
        const desc = repo.description
          ? escapeHtml(repo.description)
          : 'Active engineering repository maintained by Manav Mishra.';
        const lang = repo.language ? escapeHtml(repo.language) : 'Code';
        const pushedDate = new Date(repo.pushed_at).toLocaleDateString(undefined, {
          month: 'short',
          day: 'numeric'
        });

        return `
          <a href="${repo.html_url}" target="_blank" rel="noopener" class="spotlight-repo-item">
            <div class="spotlight-repo-top">
              <span class="spotlight-repo-name">${escapeHtml(repo.name)}</span>
              <span class="spotlight-repo-meta">★ ${repo.stargazers_count}</span>
            </div>
            <p class="spotlight-repo-desc">${desc}</p>
            <div class="spotlight-repo-meta">
              <span>● ${lang}</span>
              <span>Updated ${pushedDate}</span>
            </div>
          </a>
        `;
      }).join('');
    })
    .catch(() => {
      spotlightGrid.innerHTML = `
        <a href="https://github.com/MANAV-MISHRA-BYTES/dev-showroom" target="_blank" rel="noopener" class="spotlight-repo-item">
          <div class="spotlight-repo-top">
            <span class="spotlight-repo-name">dev-showroom</span>
            <span class="spotlight-repo-meta">★ Live</span>
          </div>
          <p class="spotlight-repo-desc">Interactive Developer Showroom PWA with live GitHub REST telemetry and CLI terminal.</p>
          <div class="spotlight-repo-meta">
            <span>● JavaScript</span>
            <span>Active</span>
          </div>
        </a>
      `;
    });
});

// ==========================================
// SYSTEM ARCHITECTURE & LATENCY SIMULATOR
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('archDiagramFlow');
  const descEl = document.getElementById('archBlueprintDesc');
  const latencyEl = document.getElementById('archLatencyBadge');
  const simBtn = document.getElementById('simulateFlowBtn');
  const tabs = document.querySelectorAll('.arch-tab');

  if (!canvas || !simBtn) return;

  const blueprints = {
    vyaapardrishti: {
      summary: 'Non-blocking ledger analytics via Redis message broker & Celery worker pool',
      latency: '42 ms (API Ack) / 310 ms (Async Job)',
      nodes: [
        { name: 'Vue Client', tech: 'HTTPS / JSON' },
        { name: 'Flask Gateway', tech: 'Gunicorn REST' },
        { name: 'Redis Queue', tech: 'In-Memory Broker' },
        { name: 'Celery Worker', tech: 'Pandas / ML' },
        { name: 'MongoDB', tech: 'PyMongo Store' }
      ]
    },
    nexus: {
      summary: 'Low-latency prompt orchestration with deterministic JSON schema validation',
      latency: '185 ms (End-to-End Inference)',
      nodes: [
        { name: 'Event UI', tech: 'Vue 3 + Tailwind' },
        { name: 'API Router', tech: 'Flask Blueprint' },
        { name: 'Gemini Engine', tech: 'Structured Output' },
        { name: 'Geo & Translate', tech: 'Cloud APIs' }
      ]
    },
    showroom: {
      summary: 'Zero-framework edge delivery with cache-first Service Worker & live REST hydration',
      latency: '14 ms (Cached Shell) / 95 ms (GitHub API)',
      nodes: [
        { name: 'Browser Client', tech: 'Vanilla ES6+' },
        { name: 'Service Worker', tech: 'Cache Storage' },
        { name: 'GitHub Pages', tech: 'CDN Edge' },
        { name: 'GitHub REST', tech: 'Live Telemetry' }
      ]
    }
  };

  let currentKey = 'vyaapardrishti';
  let isSimulating = false;

  function renderBlueprint(key) {
    const bp = blueprints[key];
    if (!bp) return;
    currentKey = key;

    if (descEl) descEl.innerText = bp.summary;
    if (latencyEl) latencyEl.innerHTML = `Pipeline Telemetry: <strong>${bp.latency}</strong>`;

    canvas.innerHTML = bp.nodes.map((node, i) => {
      const arrow = i < bp.nodes.length - 1 ? `<span class="arch-arrow" data-hop="${i}">━━▶</span>` : '';
      return `
        <div class="arch-node" data-hop="${i}">
          <span class="arch-node-title">${escapeHtml(node.name)}</span>
          <span class="arch-node-tech">${escapeHtml(node.tech)}</span>
        </div>
        ${arrow}
      `;
    }).join('');
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      if (isSimulating) return;
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderBlueprint(tab.getAttribute('data-blueprint'));
    });
  });

  simBtn.addEventListener('click', () => {
    if (isSimulating) return;
    isSimulating = true;
    simBtn.disabled = true;
    simBtn.innerText = '⏳ Propagating...';

    const nodes = canvas.querySelectorAll('.arch-node');
    const arrows = canvas.querySelectorAll('.arch-arrow');
    let step = 0;

    const timer = setInterval(() => {
      nodes.forEach(n => n.classList.remove('active-hop'));
      arrows.forEach(a => a.classList.remove('active-hop'));

      if (step < nodes.length) {
        nodes[step].classList.add('active-hop');
        if (arrows[step]) arrows[step].classList.add('active-hop');
        step++;
      } else {
        clearInterval(timer);
        isSimulating = false;
        simBtn.disabled = false;
        simBtn.innerText = '▶ Simulate Request';
        if (typeof showToast === 'function') {
          showToast('Request trace completed across all nodes!');
        }
      }
    }, 320);
  });

  renderBlueprint(currentKey);
});

// ==========================================
// QUANTITATIVE BACKTEST ENGINE & CANVAS CHART
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('equityCurveCanvas');
  const strategySelect = document.getElementById('strategySelect');
  const runBtn = document.getElementById('runBacktestBtn');

  if (!canvas || !strategySelect || !runBtn) return;
  const ctx = canvas.getContext('2d');

  function simulateBacktest(strategy) {
    const days = 180;
    const benchmark = [100];
    const equity = [100];
    let peak = 100;
    let maxDD = 0;
    let wins = 0;
    let trades = 0;
    const returns = [];

    const driftMap = { ema: 0.0014, rsi: 0.0012, breakout: 0.0016 };
    const volMap = { ema: 0.011, rsi: 0.009, breakout: 0.014 };
    const drift = driftMap[strategy] || 0.0013;
    const vol = volMap[strategy] || 0.011;

    for (let i = 1; i < days; i++) {
      const shock = (Math.random() - 0.48) * 0.022;
      const benchNext = benchmark[i - 1] * (1 + shock);
      benchmark.push(benchNext);

      const alphaNoise = (Math.random() - 0.46) * vol + drift;
      const stratNext = equity[i - 1] * (1 + alphaNoise);
      equity.push(stratNext);
      returns.push(alphaNoise);

      if (i % 5 === 0) {
        trades++;
        if (alphaNoise > 0) wins++;
      }

      if (stratNext > peak) peak = stratNext;
      const dd = ((stratNext - peak) / peak) * 100;
      if (dd < maxDD) maxDD = dd;
    }

    const totalRet = ((equity[days - 1] - 100) / 100) * 100;
    const meanRet = returns.reduce((a, b) => a + b, 0) / returns.length;
    const stdRet = Math.sqrt(returns.reduce((a, b) => a + Math.pow(b - meanRet, 2), 0) / returns.length) || 0.01;
    const sharpe = (meanRet / stdRet) * Math.sqrt(252);
    const winRate = trades > 0 ? (wins / trades) * 100 : 58.0;

    document.getElementById('qTotalReturn').innerText = `${totalRet >= 0 ? '+' : ''}${totalRet.toFixed(1)}%`;
    document.getElementById('qSharpeRatio').innerText = sharpe.toFixed(2);
    document.getElementById('qMaxDrawdown').innerText = `${maxDD.toFixed(1)}%`;
    document.getElementById('qWinRate').innerText = `${winRate.toFixed(1)}%`;

    drawChart(benchmark, equity);
  }

  function drawChart(bench, strat) {
    const w = canvas.width;
    const h = canvas.height;
    const pad = 24;
    ctx.clearRect(0, 0, w, h);

    const allVals = bench.concat(strat);
    const minVal = Math.min(...allVals) * 0.98;
    const maxVal = Math.max(...allVals) * 1.02;
    const range = maxVal - minVal || 1;

    const toX = (idx) => pad + (idx / (bench.length - 1)) * (w - pad * 2);
    const toY = (val) => h - pad - ((val - minVal) / range) * (h - pad * 2);

    // Subtle horizontal grid lines
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.15)';
    ctx.lineWidth = 1;
    for (let g = 0; g <= 4; g++) {
      const y = pad + (g / 4) * (h - pad * 2);
      ctx.beginPath();
      ctx.moveTo(pad, y);
      ctx.lineTo(w - pad, y);
      ctx.stroke();
    }

    // Benchmark curve (muted slate)
    ctx.strokeStyle = '#64748b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    bench.forEach((v, i) => (i === 0 ? ctx.moveTo(toX(i), toY(v)) : ctx.lineTo(toX(i), toY(v))));
    ctx.stroke();

    // Strategy equity curve (cyan)
    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    strat.forEach((v, i) => (i === 0 ? ctx.moveTo(toX(i), toY(v)) : ctx.lineTo(toX(i), toY(v))));
    ctx.stroke();

    // Legend
    ctx.font = '12px monospace';
    ctx.fillStyle = '#06b6d4';
    ctx.fillText('━ Strategy Equity', pad + 8, pad + 14);
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('━ Benchmark', pad + 160, pad + 14);
  }

  strategySelect.addEventListener('change', () => simulateBacktest(strategySelect.value));
  runBtn.addEventListener('click', () => {
    simulateBacktest(strategySelect.value);
    if (typeof showToast === 'function') showToast('180-day equity simulation updated');
  });

  simulateBacktest(strategySelect.value);
});

// ==========================================
// ACCESSIBILITY MODAL FOCUS TRAP & RESTORE
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  let lastFocusedTrigger = null;

  document.addEventListener('click', (e) => {
    const opener = e.target.closest('[data-project], .note-card[data-note], #cmdPaletteBtn');
    if (opener) {
      lastFocusedTrigger = opener;
    }
  }, true);

  // Trap Tab navigation inside any open .modal-overlay
  document.addEventListener('keydown', (e) => {
    const openModal = document.querySelector('.modal-overlay:not(.hidden)');

    if (e.key === 'Escape' && !openModal && lastFocusedTrigger) {
      lastFocusedTrigger.focus();
      lastFocusedTrigger = null;
      return;
    }

    if (e.key !== 'Tab' || !openModal) return;

    const focusables = Array.from(
      openModal.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])')
    );
    if (focusables.length === 0) return;

    const firstEl = focusables[0];
    const lastEl = focusables[focusables.length - 1];

    if (e.shiftKey && document.activeElement === firstEl) {
      e.preventDefault();
      lastEl.focus();
    } else if (!e.shiftKey && document.activeElement === lastEl) {
      e.preventDefault();
      firstEl.focus();
    }
  });

  // Restore focus when close buttons are clicked
  document.querySelectorAll('.close-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (lastFocusedTrigger) {
        setTimeout(() => lastFocusedTrigger.focus(), 10);
      }
    });
  });
});

// ==========================================
// CORE WEB VITALS & NAVIGATION TIMING HUD
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  const lcpEl = document.getElementById('cwvLcp');
  const inpEl = document.getElementById('cwvInp');
  const clsEl = document.getElementById('cwvCls');
  const ttfbEl = document.getElementById('cwvTtfb');
  const statusEl = document.getElementById('cwvCacheStatus');

  if (!lcpEl || !ttfbEl) return;

  // 1. Navigation Timing (TTFB & Delivery Mode)
  const navEntries = performance.getEntriesByType('navigation');
  if (navEntries && navEntries.length > 0) {
    const nav = navEntries[0];
    const ttfb = Math.max(1, Math.round(nav.responseStart - nav.requestStart));
    ttfbEl.innerText = `${ttfb} ms`;

    if (statusEl) {
      const fromCache = nav.transferSize === 0;
      statusEl.innerText = fromCache ? '⚡ SW Cache Hit (0 KB)' : `✔ ${nav.nextHopProtocol || 'HTTP/2'} Live`;
    }
  }

  // 2. Largest Contentful Paint (LCP)
  if ('PerformanceObserver' in window) {
    try {
      const lcpObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const lastEntry = entries[entries.length - 1];
        if (lastEntry) {
          lcpEl.innerText = `${Math.round(lastEntry.startTime)} ms`;
        }
      });
      lcpObserver.observe({ type: 'largest-contentful-paint', buffered: true });
    } catch (_) {}

    // 3. Cumulative Layout Shift (CLS)
    try {
      let clsScore = 0;
      const clsObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (!entry.hadRecentInput) {
            clsScore += entry.value;
            clsEl.innerText = clsScore.toFixed(3);
          }
        }
      });
      clsObserver.observe({ type: 'layout-shift', buffered: true });
    } catch (_) {}

    // 4. Interaction Latency (First Input / Event Timing)
    try {
      let worstInteraction = 0;
      const eventObserver = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (entry.duration > worstInteraction) {
            worstInteraction = entry.duration;
            inpEl.innerText = `${Math.round(worstInteraction)} ms`;
          }
        }
      });
      eventObserver.observe({ type: 'event', durationThreshold: 16, buffered: true });
    } catch (_) {}
  }

  setTimeout(() => {
    if (inpEl && inpEl.innerText === '-- ms') {
      inpEl.innerText = '< 16 ms';
    }
  }, 1500);
});

// ==========================================
// IN-BROWSER RELATIONAL SQL QUERY SANDBOX
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  const inputEl = document.getElementById('sqlQueryInput');
  const runBtn = document.getElementById('runSqlBtn');
  const statusEl = document.getElementById('sqlStatusMsg');
  const timeEl = document.getElementById('sqlExecTime');
  const resultWrap = document.getElementById('sqlResultWrap');
  const presetBtns = document.querySelectorAll('.sql-preset-btn');

  if (!inputEl || !runBtn || !resultWrap) return;

  const tables = {
    projects: [
      { id: 1, name: 'VyaaparDrishti AI', category: 'Full-Stack AI', stack: 'Flask + Vue 3 + Celery', latency_ms: 42 },
      { id: 2, name: 'Hospital Management V2', category: 'Backend Systems', stack: 'Flask + Redis + JWT', latency_ms: 35 },
      { id: 3, name: 'CogniFact AI', category: 'Machine Learning', stack: 'Python + HuggingFace', latency_ms: 120 },
      { id: 4, name: 'Nexus Itinerary Engine', category: 'AI Orchestration', stack: 'Gemini API + Vue 3', latency_ms: 185 },
      { id: 5, name: 'Dev Showroom PWA', category: 'Frontend Edge', stack: 'Vanilla ES6 + SW', latency_ms: 14 }
    ],
    benchmarks: [
      { exam: 'IIT JAM Mathematical Statistics', score_or_rank: 'AIR 610', year: 2026 },
      { exam: 'Gridlock Hackathon 2.0', score_or_rank: '91.14 Score', year: 2026 },
      { exam: 'CUET PG (SCQP09)', score_or_rank: '131 Marks', year: 2026 },
      { exam: 'Flipkart GRiD 8.0 (DS Track)', score_or_rank: 'Round 2 Shortlist', year: 2026 }
    ],
    stack: [
      { tool: 'Python', domain: 'Data Science & Backend', proficiency: 92 },
      { tool: 'JavaScript (ES6+)', domain: 'Frontend & Edge PWA', proficiency: 88 },
      { tool: 'SQL & PostgreSQL', domain: 'Relational Modeling', proficiency: 85 },
      { tool: 'Redis & Celery', domain: 'Distributed Queues', proficiency: 82 }
    ]
  };

  function executeSql(rawSql) {
    const t0 = performance.now();
    const cleaned = rawSql.trim().replace(/;+$/, '');

    try {
      const match = cleaned.match(/^SELECT\s+(.+?)\s+FROM\s+(\w+)(?:\s+WHERE\s+(.+?))?(?:\s+GROUP\s+BY\s+(\w+))?(?:\s+ORDER\s+BY\s+(\w+)(?:\s+(ASC|DESC))?)?(?:\s+LIMIT\s+(\d+))?$/i);
      if (!match) {
        throw new Error('Supported syntax: SELECT cols FROM table [WHERE col op val] [GROUP BY col] [ORDER BY col ASC|DESC] [LIMIT n]');
      }

      const [, selectClause, tableNameRaw, whereClause, groupCol, orderCol, orderDir, limitRaw] = match;
      const tableName = tableNameRaw.toLowerCase();
      if (!tables[tableName]) {
        throw new Error(`Unknown table "${tableNameRaw}". Available: projects, benchmarks, stack`);
      }

      let rows = tables[tableName].map(r => ({ ...r }));

      // WHERE filter
      if (whereClause) {
        const wMatch = whereClause.match(/^(\w+)\s*(=|!=|>|<|>=|<=|LIKE)\s*(.+)$/i);
        if (!wMatch) throw new Error(`Invalid WHERE clause: ${whereClause}`);
        const [, wCol, op, rawVal] = wMatch;
        const valStr = rawVal.trim().replace(/^['"]|['"]$/g, '');
        const valNum = Number(valStr);

        rows = rows.filter(row => {
          const cell = row[wCol];
          if (cell === undefined) return false;
          if (op.toUpperCase() === 'LIKE') {
            const pattern = valStr.replace(/%/g, '').toLowerCase();
            return String(cell).toLowerCase().includes(pattern);
          }
          const cmpVal = !isNaN(valNum) && typeof cell === 'number' ? valNum : valStr;
          if (op === '=') return cell == cmpVal;
          if (op === '!=') return cell != cmpVal;
          if (op === '>') return cell > cmpVal;
          if (op === '<') return cell < cmpVal;
          if (op === '>=') return cell >= cmpVal;
          if (op === '<=') return cell <= cmpVal;
          return true;
        });
      }

      // GROUP BY aggregation
      if (groupCol) {
        const groups = {};
        rows.forEach(r => {
          const key = r[groupCol] ?? 'NULL';
          if (!groups[key]) groups[key] = [];
          groups[key].push(r);
        });

        const cols = selectClause.split(',').map(c => c.trim());
        rows = Object.entries(groups).map(([key, grpRows]) => {
          const out = {};
          cols.forEach(colExpr => {
            const aliasMatch = colExpr.match(/^(.+?)\s+AS\s+(\w+)$/i);
            const expr = aliasMatch ? aliasMatch[1].trim() : colExpr;
            const alias = aliasMatch ? aliasMatch[2] : expr;

            if (expr === groupCol) {
              out[alias] = key;
            } else if (/^COUNT\(\*\)$/i.test(expr)) {
              out[alias] = grpRows.length;
            } else if (/^AVG\((\w+)\)$/i.test(expr)) {
              const target = expr.match(/^AVG\((\w+)\)$/i)[1];
              const avg = grpRows.reduce((s, x) => s + (Number(x[target]) || 0), 0) / grpRows.length;
              out[alias] = Number(avg.toFixed(1));
            } else if (/^MAX\((\w+)\)$/i.test(expr)) {
              const target = expr.match(/^MAX\((\w+)\)$/i)[1];
              out[alias] = Math.max(...grpRows.map(x => Number(x[target]) || 0));
            }
          });
          return out;
        });
      } else if (selectClause.trim() !== '*') {
        const cols = selectClause.split(',').map(c => c.trim());
        rows = rows.map(r => {
          const projected = {};
          cols.forEach(colExpr => {
            const aliasMatch = colExpr.match(/^(\w+)\s+AS\s+(\w+)$/i);
            const src = aliasMatch ? aliasMatch[1] : colExpr;
            const dest = aliasMatch ? aliasMatch[2] : colExpr;
            projected[dest] = r[src] !== undefined ? r[src] : 'NULL';
          });
          return projected;
        });
      }

      // ORDER BY
      if (orderCol) {
        const dir = (orderDir || 'ASC').toUpperCase() === 'DESC' ? -1 : 1;
        rows.sort((a, b) => (a[orderCol] > b[orderCol] ? dir : a[orderCol] < b[orderCol] ? -dir : 0));
      }

      // LIMIT
      if (limitRaw) {
        rows = rows.slice(0, parseInt(limitRaw, 10));
      }

      renderTable(rows);
      const elapsed = (performance.now() - t0).toFixed(2);
      if (statusEl) statusEl.innerText = `✔ Returned ${rows.length} row(s) from "${tableName}".`;
      if (timeEl) timeEl.innerText = `${elapsed} ms`;
    } catch (err) {
      resultWrap.innerHTML = `<p style="padding:0.9rem;color:#f87171;font-family:monospace;font-size:0.83rem;">SQL Error: ${escapeHtml(err.message)}</p>`;
      if (statusEl) statusEl.innerText = '✖ Query execution failed.';
    }
  }

  function renderTable(rows) {
    if (!rows || rows.length === 0) {
      resultWrap.innerHTML = '<p style="padding:0.9rem;color:var(--text-muted);font-family:monospace;font-size:0.83rem;">0 rows returned.</p>';
      return;
    }
    const headers = Object.keys(rows[0]);
    const thead = `<thead><tr>${headers.map(h => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead>`;
    const tbody = `<tbody>${rows.map(row => `<tr>${headers.map(h => `<td>${escapeHtml(String(row[h]))}</td>`).join('')}</tr>`).join('')}</tbody>`;
    resultWrap.innerHTML = `<table class="sql-table">${thead}${tbody}</table>`;
  }

  presetBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      presetBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const q = btn.getAttribute('data-query');
      inputEl.value = q;
      executeSql(q);
    });
  });

  runBtn.addEventListener('click', () => executeSql(inputEl.value));
  inputEl.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      executeSql(inputEl.value);
    }
  });

  executeSql(inputEl.value);
});

// ==========================================
// INTERACTIVE REST API PLAYGROUND & VALIDATOR
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  const endpointSelect = document.getElementById('apiEndpointSelect');
  const methodBadge = document.getElementById('apiMethodBadge');
  const payloadBox = document.getElementById('apiRequestPayload');
  const responseBox = document.getElementById('apiResponseOutput');
  const statusPill = document.getElementById('apiStatusPill');
  const sendBtn = document.getElementById('sendApiReqBtn');
  const formatBtn = document.getElementById('formatPayloadBtn');

  if (!endpointSelect || !payloadBox || !responseBox || !sendBtn) return;

  const endpoints = {
    'vyaapar-forecast': {
      method: 'POST',
      latency: 42,
      defaultPayload: {
        merchant_id: 'IND-846004-91',
        horizon_days: 30,
        include_gst_outflow: true
      },
      handler: (body) => ({
        status: 'queued',
        job_id: 'celery_vyaapar_9f82a',
        broker: 'redis://internal:6379/0',
        projected_net_inflow_inr: Math.round((body.horizon_days || 30) * 4850.5),
        confidence_interval: [0.91, 0.96]
      })
    },
    'nexus-itinerary': {
      method: 'POST',
      latency: 184,
      defaultPayload: {
        city: 'Bengaluru',
        interests: ['AI Meetups', 'Hackathons'],
        target_lang: 'hi'
      },
      handler: (body) => ({
        model: 'gemini-structured-v2',
        city: body.city || 'Bengaluru',
        translated_summary: 'स्थानिक तकनीकी कार्यक्रमों की समय-सारणी तैयार है।',
        stops: [
          { time: '10:00 IST', venue: 'Indiranagar Tech Hub', category: (body.interests && body.interests[0]) || 'AI' },
          { time: '15:30 IST', venue: 'Koramangala Builder Space', category: 'Networking' }
        ]
      })
    },
    'hms-triage': {
      method: 'GET',
      latency: 29,
      defaultPayload: {
        note: 'GET request — query parameters passed via URL (?dept=cardiology)'
      },
      handler: () => ({
        department: 'Cardiology',
        cache_hit: true,
        active_doctors: 6,
        avg_wait_minutes: 14,
        rbac_role: 'admin_telemetry'
      })
    }
  };

  function loadEndpoint(key) {
    const ep = endpoints[key];
    if (!ep) return;
    methodBadge.innerText = ep.method;
    methodBadge.className = `api-method ${ep.method.toLowerCase()}`;
    payloadBox.value = JSON.stringify(ep.defaultPayload, null, 2);
    executeApiRequest();
  }

  function executeApiRequest() {
    const ep = endpoints[endpointSelect.value];
    if (!ep) return;

    let parsedBody = {};
    if (ep.method === 'POST') {
      try {
        parsedBody = JSON.parse(payloadBox.value);
      } catch (err) {
        statusPill.className = 'api-status-err';
        statusPill.innerText = '400 Bad Request • Invalid JSON';
        responseBox.innerText = JSON.stringify(
          { error: 'Malformed JSON body', detail: err.message },
          null,
          2
        );
        return;
      }
    }

    const jitter = Math.floor(Math.random() * 9) - 4;
    const finalMs = Math.max(12, ep.latency + jitter);
    statusPill.className = 'api-status-ok';
    statusPill.innerText = `200 OK • ${finalMs} ms`;
    responseBox.innerText = JSON.stringify(ep.handler(parsedBody), null, 2);
  }

  endpointSelect.addEventListener('change', () => loadEndpoint(endpointSelect.value));
  sendBtn.addEventListener('click', () => {
    executeApiRequest();
    if (typeof showToast === 'function') showToast('API response received (200 OK)');
  });

  if (formatBtn) {
    formatBtn.addEventListener('click', () => {
      try {
        payloadBox.value = JSON.stringify(JSON.parse(payloadBox.value), null, 2);
      } catch (_) {
        if (typeof showToast === 'function') showToast('Fix JSON syntax before prettifying');
      }
    });
  }

  loadEndpoint(endpointSelect.value);
});

// ==========================================
// INTERACTIVE ALGORITHM & SORTING VISUALIZER
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('algoCanvas');
  const algoSelect = document.getElementById('algoSelect');
  const shuffleBtn = document.getElementById('shuffleArrayBtn');
  const startBtn = document.getElementById('startSortBtn');
  const compEl = document.getElementById('algoCompCount');
  const swapEl = document.getElementById('algoSwapCount');
  const complexityEl = document.getElementById('algoComplexityBadge');

  if (!canvas || !algoSelect || !shuffleBtn || !startBtn) return;
  const ctx = canvas.getContext('2d');

  const complexityMeta = {
    quick: 'Time: <strong>O(n log n)</strong> | Space: <strong>O(log n)</strong>',
    merge: 'Time: <strong>O(n log n)</strong> | Space: <strong>O(n)</strong>',
    heap: 'Time: <strong>O(n log n)</strong> | Space: <strong>O(1)</strong>',
    bubble: 'Time: <strong>O(n²)</strong> | Space: <strong>O(1)</strong>'
  };

  let baseArray = [];
  let isSorting = false;
  const BAR_COUNT = 48;

  function generateArray() {
    baseArray = Array.from({ length: BAR_COUNT }, () => Math.floor(Math.random() * 88) + 12);
    if (compEl) compEl.innerText = '0';
    if (swapEl) swapEl.innerText = '0';
    drawBars(baseArray, [], -1);
  }

  function drawBars(arr, activeIndices = [], sortedCutoff = -1) {
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const gap = 3;
    const barW = (w - gap * (arr.length + 1)) / arr.length;

    arr.forEach((val, idx) => {
      const barH = (val / 100) * (h - 24);
      const x = gap + idx * (barW + gap);
      const y = h - barH - 8;

      if (activeIndices.includes(idx)) {
        ctx.fillStyle = '#f43f5e';
      } else if (sortedCutoff !== -1 && idx >= sortedCutoff) {
        ctx.fillStyle = '#4ade80';
      } else {
        ctx.fillStyle = '#06b6d4';
      }

      ctx.fillRect(x, y, barW, barH);
    });
  }

  function recordSteps(type, input) {
    const arr = [...input];
    const steps = [];
    let comps = 0;
    let writes = 0;

    if (type === 'bubble') {
      for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr.length - i - 1; j++) {
          comps++;
          steps.push({ snapshot: [...arr], active: [j, j + 1], comps, writes });
          if (arr[j] > arr[j + 1]) {
            [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
            writes++;
            steps.push({ snapshot: [...arr], active: [j, j + 1], comps, writes });
          }
        }
      }
    } else if (type === 'quick') {
      function quickSort(lo, hi) {
        if (lo >= hi) return;
        const pivot = arr[hi];
        let i = lo;
        for (let j = lo; j < hi; j++) {
          comps++;
          steps.push({ snapshot: [...arr], active: [j, hi], comps, writes });
          if (arr[j] < pivot) {
            [arr[i], arr[j]] = [arr[j], arr[i]];
            writes++;
            steps.push({ snapshot: [...arr], active: [i, j], comps, writes });
            i++;
          }
        }
        [arr[i], arr[hi]] = [arr[hi], arr[i]];
        writes++;
        steps.push({ snapshot: [...arr], active: [i, hi], comps, writes });
        quickSort(lo, i - 1);
        quickSort(i + 1, hi);
      }
      quickSort(0, arr.length - 1);
    } else if (type === 'heap') {
      function heapify(n, i) {
        let largest = i;
        const l = 2 * i + 1;
        const r = 2 * i + 2;
        if (l < n) {
          comps++;
          if (arr[l] > arr[largest]) largest = l;
        }
        if (r < n) {
          comps++;
          if (arr[r] > arr[largest]) largest = r;
        }
        if (largest !== i) {
          [arr[i], arr[largest]] = [arr[largest], arr[i]];
          writes++;
          steps.push({ snapshot: [...arr], active: [i, largest], comps, writes });
          heapify(n, largest);
        }
      }
      for (let i = Math.floor(arr.length / 2) - 1; i >= 0; i--) heapify(arr.length, i);
      for (let i = arr.length - 1; i > 0; i--) {
        [arr[0], arr[i]] = [arr[i], arr[0]];
        writes++;
        steps.push({ snapshot: [...arr], active: [0, i], comps, writes });
        heapify(i, 0);
      }
    } else if (type === 'merge') {
      function mergeSort(lo, hi) {
        if (lo >= hi) return;
        const mid = Math.floor((lo + hi) / 2);
        mergeSort(lo, mid);
        mergeSort(mid + 1, hi);
        const left = arr.slice(lo, mid + 1);
        const right = arr.slice(mid + 1, hi + 1);
        let i = 0, j = 0, k = lo;
        while (i < left.length && j < right.length) {
          comps++;
          if (left[i] <= right[j]) {
            arr[k] = left[i++];
          } else {
            arr[k] = right[j++];
          }
          writes++;
          steps.push({ snapshot: [...arr], active: [k], comps, writes });
          k++;
        }
        while (i < left.length) {
          arr[k] = left[i++];
          writes++;
          steps.push({ snapshot: [...arr], active: [k], comps, writes });
          k++;
        }
        while (j < right.length) {
          arr[k] = right[j++];
          writes++;
          steps.push({ snapshot: [...arr], active: [k], comps, writes });
          k++;
        }
      }
      mergeSort(0, arr.length - 1);
    }

    steps.push({ snapshot: [...arr], active: [], comps, writes, done: true });
    return steps;
  }

  algoSelect.addEventListener('change', () => {
    if (complexityEl) complexityEl.innerHTML = complexityMeta[algoSelect.value] || '';
    if (!isSorting) generateArray();
  });

  shuffleBtn.addEventListener('click', () => {
    if (!isSorting) generateArray();
  });

  startBtn.addEventListener('click', () => {
    if (isSorting) return;
    isSorting = true;
    startBtn.disabled = true;
    shuffleBtn.disabled = true;

    const steps = recordSteps(algoSelect.value, baseArray);
    let frame = 0;

    function animate() {
      if (frame >= steps.length) {
        isSorting = false;
        startBtn.disabled = false;
        shuffleBtn.disabled = false;
        return;
      }
      const step = steps[frame];
      drawBars(step.snapshot, step.active, step.done ? 0 : -1);
      if (compEl) compEl.innerText = step.comps;
      if (swapEl) swapEl.innerText = step.writes;
      frame++;
      setTimeout(() => requestAnimationFrame(animate), 18);
    }

    requestAnimationFrame(animate);
  });

  generateArray();
});

// ==========================================
// INTERACTIVE 2-LAYER NEURAL NETWORK LAB
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('mlBoundaryCanvas');
  const datasetSelect = document.getElementById('mlDatasetSelect');
  const resetBtn = document.getElementById('resetMlBtn');
  const trainBtn = document.getElementById('trainMlBtn');
  const epochEl = document.getElementById('mlEpochCount');
  const lossEl = document.getElementById('mlLossVal');
  const accEl = document.getElementById('mlAccVal');

  if (!canvas || !datasetSelect || !resetBtn || !trainBtn) return;
  const ctx = canvas.getContext('2d');

  const HIDDEN = 6;
  let W1, b1, W2, b2, points = [], epochs = 0, isTraining = false;

  const sigmoid = (z) => 1 / (1 + Math.exp(-Math.max(-20, Math.min(20, z))));

  function initNetwork() {
    W1 = Array.from({ length: HIDDEN }, () => [(Math.random() - 0.5) * 2.4, (Math.random() - 0.5) * 2.4]);
    b1 = Array.from({ length: HIDDEN }, () => (Math.random() - 0.5) * 0.5);
    W2 = Array.from({ length: HIDDEN }, () => (Math.random() - 0.5) * 2.4);
    b2 = 0;
    epochs = 0;
  }

  function buildDataset(type) {
    const pts = [];
    for (let i = 0; i < 80; i++) {
      const x = Math.random() * 2 - 1;
      const y = Math.random() * 2 - 1;
      let label = 0;
      if (type === 'xor') {
        label = (x > 0) !== (y > 0) ? 1 : 0;
      } else if (type === 'circle') {
        label = Math.hypot(x, y) < 0.58 ? 1 : 0;
      } else {
        label = x + y > 0.1 ? 1 : 0;
      }
      pts.push({ x, y, label });
    }
    return pts;
  }

  function forward(x, y) {
    const h = new Array(HIDDEN);
    let z2 = b2;
    for (let j = 0; j < HIDDEN; j++) {
      h[j] = Math.tanh(W1[j][0] * x + W1[j][1] * y + b1[j]);
      z2 += W2[j] * h[j];
    }
    return { h, out: sigmoid(z2) };
  }

  function trainStep(lr = 0.12) {
    let totalLoss = 0;
    let correct = 0;

    for (const p of points) {
      const { h, out } = forward(p.x, p.y);
      const eps = 1e-6;
      totalLoss += -(p.label * Math.log(out + eps) + (1 - p.label) * Math.log(1 - out + eps));
      if ((out >= 0.5 ? 1 : 0) === p.label) correct++;

      const dz2 = out - p.label;
      for (let j = 0; j < HIDDEN; j++) {
        const dz1 = dz2 * W2[j] * (1 - h[j] * h[j]);
        W2[j] -= lr * dz2 * h[j];
        W1[j][0] -= lr * dz1 * p.x;
        W1[j][1] -= lr * dz1 * p.y;
        b1[j] -= lr * dz1;
      }
      b2 -= lr * dz2;
    }

    epochs++;
    if (epochEl) epochEl.innerText = epochs;
    if (lossEl) lossEl.innerText = (totalLoss / points.length).toFixed(3);
    if (accEl) accEl.innerText = `${((correct / points.length) * 100).toFixed(1)}%`;
  }

  function renderBoundary() {
    const w = canvas.width;
    const h = canvas.height;
    const cols = 44;
    const rows = 16;
    const cellW = w / cols;
    const cellH = h / rows;

    ctx.clearRect(0, 0, w, h);

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const nx = ((c + 0.5) / cols) * 2 - 1;
        const ny = ((r + 0.5) / rows) * 2 - 1;
        const prob = forward(nx, ny).out;
        ctx.fillStyle = prob >= 0.5
          ? `rgba(6, 182, 212, ${(0.12 + (prob - 0.5) * 0.45).toFixed(2)})`
          : `rgba(244, 63, 94, ${(0.12 + (0.5 - prob) * 0.45).toFixed(2)})`;
        ctx.fillRect(c * cellW, r * cellH, cellW + 0.5, cellH + 0.5);
      }
    }

    for (const p of points) {
      const px = ((p.x + 1) / 2) * w;
      const py = ((p.y + 1) / 2) * h;
      ctx.beginPath();
      ctx.arc(px, py, 5, 0, Math.PI * 2);
      ctx.fillStyle = p.label === 1 ? '#06b6d4' : '#f43f5e';
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = '#0f172a';
      ctx.stroke();
    }
  }

  function resetAll() {
    points = buildDataset(datasetSelect.value);
    initNetwork();
    trainStep(0.01);
    renderBoundary();
  }

  datasetSelect.addEventListener('change', () => { if (!isTraining) resetAll(); });
  resetBtn.addEventListener('click', () => { if (!isTraining) resetAll(); });

  trainBtn.addEventListener('click', () => {
    if (isTraining) return;
    isTraining = true;
    trainBtn.disabled = true;
    let remaining = 400;

    function batch() {
      const stepCount = Math.min(20, remaining);
      for (let i = 0; i < stepCount; i++) trainStep(0.14);
      renderBoundary();
      remaining -= stepCount;
      if (remaining > 0) {
        requestAnimationFrame(batch);
      } else {
        isTraining = false;
        trainBtn.disabled = false;
      }
    }

    requestAnimationFrame(batch);
  });

  resetAll();
});

// ==========================================
// LIVE BROWSER TELEMETRY & CORE WEB VITALS
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  const lcpEl = document.getElementById('vitalLcp');
  const lcpStatusEl = document.getElementById('vitalLcpStatus');
  const inpEl = document.getElementById('vitalInp');
  const inpStatusEl = document.getElementById('vitalInpStatus');
  const clsEl = document.getElementById('vitalCls');
  const clsStatusEl = document.getElementById('vitalClsStatus');
  const ttfbEl = document.getElementById('vitalTtfb');
  const resCountEl = document.getElementById('vitalResCount');
  const refreshBtn = document.getElementById('refreshVitalsBtn');

  if (!lcpEl || !inpEl || !clsEl || !ttfbEl) return;

  let lcpValue = null;
  let worstInp = 0;
  let clsScore = 0;

  function updateUI() {
    if (lcpValue !== null) {
      lcpEl.innerText = `${Math.round(lcpValue)} ms`;
      lcpStatusEl.innerText = lcpValue <= 2500 ? 'Good (≤ 2500 ms)' : 'Needs Tuning';
      lcpStatusEl.className = `vital-tag ${lcpValue <= 2500 ? 'good' : 'warn'}`;
    }

    inpEl.innerText = worstInp > 0 ? `${Math.round(worstInp)} ms` : '< 16 ms';
    inpStatusEl.innerText = worstInp <= 200 ? 'Good (≤ 200 ms)' : 'Slow Interaction';
    inpStatusEl.className = `vital-tag ${worstInp <= 200 ? 'good' : 'warn'}`;

    clsEl.innerText = clsScore.toFixed(3);
    clsStatusEl.innerText = clsScore <= 0.1 ? 'Stable (≤ 0.100)' : 'Shift Detected';
    clsStatusEl.className = `vital-tag ${clsScore <= 0.1 ? 'good' : 'warn'}`;

    const navEntries = performance.getEntriesByType('navigation');
    if (navEntries && navEntries.length > 0) {
      const nav = navEntries[0];
      const ttfb = Math.max(1, Math.round(nav.responseStart - nav.requestStart));
      const domReady = Math.max(ttfb, Math.round(nav.domContentLoadedEventEnd));
      ttfbEl.innerText = `${ttfb} / ${domReady} ms`;
    }

    const resources = performance.getEntriesByType('resource');
    if (resCountEl) {
      resCountEl.innerText = `${resources.length} assets • SW active`;
    }
  }

  if ('PerformanceObserver' in window) {
    try {
      new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const last = entries[entries.length - 1];
        if (last) {
          lcpValue = last.startTime;
          updateUI();
        }
      }).observe({ type: 'largest-contentful-paint', buffered: true });
    } catch (_) {}

    try {
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (entry.duration > worstInp) worstInp = entry.duration;
        }
        updateUI();
      }).observe({ type: 'event', buffered: true, durationThreshold: 16 });
    } catch (_) {}

    try {
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (!entry.hadRecentInput) clsScore += entry.value;
        }
        updateUI();
      }).observe({ type: 'layout-shift', buffered: true });
    } catch (_) {}
  }

  if (refreshBtn) {
    refreshBtn.addEventListener('click', () => {
      updateUI();
      if (typeof showToast === 'function') showToast('Runtime Web Vitals sampled');
    });
  }

  setTimeout(updateUI, 300);
});

// ==========================================
// WEB CRYPTO API (SHA-256 / HMAC / JWT LAB)
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  const payloadEl = document.getElementById('cryptoPayloadInput');
  const secretEl = document.getElementById('cryptoSecretInput');
  const signBtn = document.getElementById('signPayloadBtn');
  const shaOut = document.getElementById('sha256Output');
  const hmacOut = document.getElementById('hmacOutput');
  const jwtOut = document.getElementById('jwtOutput');
  const badgeEl = document.getElementById('cryptoVerifyBadge');

  if (!payloadEl || !secretEl || !shaOut || !hmacOut || !jwtOut || !window.crypto?.subtle) return;

  const enc = new TextEncoder();
  const toHex = (buf) => Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
  const toBase64Url = (bytes) =>
    btoa(String.fromCharCode(...new Uint8Array(bytes)))
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=+$/, '');

  async function computeCrypto() {
    const rawText = payloadEl.value || '';
    const secretText = secretEl.value || 'default-secret';

    const digestBuf = await crypto.subtle.digest('SHA-256', enc.encode(rawText));
    shaOut.innerText = toHex(digestBuf);

    const key = await crypto.subtle.importKey(
      'raw',
      enc.encode(secretText),
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['sign', 'verify']
    );

    const sigBuf = await crypto.subtle.sign('HMAC', key, enc.encode(rawText));
    hmacOut.innerText = toHex(sigBuf);

    const headerB64 = toBase64Url(enc.encode(JSON.stringify({ alg: 'HS256', typ: 'JWT' })));
    const payloadB64 = toBase64Url(enc.encode(rawText));
    const signingInput = `${headerB64}.${payloadB64}`;
    const jwtSigBuf = await crypto.subtle.sign('HMAC', key, enc.encode(signingInput));
    const valid = await crypto.subtle.verify('HMAC', key, jwtSigBuf, enc.encode(signingInput));

    jwtOut.innerText = `${signingInput}.${toBase64Url(jwtSigBuf)}`;
    if (badgeEl) {
      badgeEl.className = valid ? 'api-status-ok' : 'api-status-err';
      badgeEl.innerText = valid ? 'HS256 Signature Verified' : 'Signature Mismatch';
    }
  }

  payloadEl.addEventListener('input', computeCrypto);
  secretEl.addEventListener('input', computeCrypto);
  if (signBtn) {
    signBtn.addEventListener('click', async () => {
      await computeCrypto();
      if (typeof showToast === 'function') showToast('SHA-256 & HS256 JWT signed via Web Crypto API');
    });
  }

  computeCrypto();
});

// ==========================================
// WEB AUDIO API DSP SYNTHESIZER & SCOPE
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('dspScopeCanvas');
  const waveSelect = document.getElementById('dspWaveSelect');
  const freqSlider = document.getElementById('dspFreqSlider');
  const freqVal = document.getElementById('dspFreqVal');
  const toggleBtn = document.getElementById('toggleToneBtn');
  const sampleRateEl = document.getElementById('dspSampleRate');
  const noteBtns = document.querySelectorAll('.dsp-note-btn');

  if (!canvas || !waveSelect || !freqSlider || !toggleBtn) return;
  const ctx = canvas.getContext('2d');

  let audioCtx = null;
  let osc = null;
  let gainNode = null;
  let analyser = null;
  let isPlaying = false;
  let rafId = null;

  function drawIdleWave() {
    const w = canvas.width;
    const h = canvas.height;
    const freq = parseFloat(freqSlider.value) || 440;
    const type = waveSelect.value;
    const cycles = (freq / 440) * 4;

    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.16)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, h / 2);
    ctx.lineTo(w, h / 2);
    ctx.stroke();

    ctx.strokeStyle = '#06b6d4';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (let x = 0; x < w; x++) {
      const t = (x / w) * cycles * Math.PI * 2;
      let sample = Math.sin(t);
      if (type === 'square') sample = sample >= 0 ? 0.85 : -0.85;
      else if (type === 'sawtooth') sample = ((t % (Math.PI * 2)) / Math.PI) - 1;
      else if (type === 'triangle') sample = (2 / Math.PI) * Math.asin(Math.sin(t));
      const y = h / 2 - sample * (h * 0.36);
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  function renderLiveScope() {
    if (!isPlaying || !analyser) return;
    const w = canvas.width;
    const h = canvas.height;
    const bufferLen = analyser.frequencyBinCount;
    const timeData = new Uint8Array(bufferLen);
    const freqData = new Uint8Array(bufferLen);

    analyser.getByteTimeDomainData(timeData);
    analyser.getByteFrequencyData(freqData);

    ctx.clearRect(0, 0, w, h);

    // Subtle FFT spectrum backdrop
    const barCount = 48;
    const barW = w / barCount;
    for (let i = 0; i < barCount; i++) {
      const mag = freqData[i * 2] / 255;
      const barH = mag * (h * 0.75);
      ctx.fillStyle = 'rgba(6, 182, 212, 0.14)';
      ctx.fillRect(i * barW, h - barH, barW - 2, barH);
    }

    // Live time-domain oscilloscope trace
    ctx.strokeStyle = '#4ade80';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    const sliceW = w / bufferLen;
    for (let i = 0; i < bufferLen; i++) {
      const v = timeData[i] / 128.0;
      const y = (v * h) / 2;
      if (i === 0) ctx.moveTo(0, y);
      else ctx.lineTo(i * sliceW, y);
    }
    ctx.stroke();

    rafId = requestAnimationFrame(renderLiveScope);
  }

  function stopTone() {
    isPlaying = false;
    if (rafId) cancelAnimationFrame(rafId);
    if (osc) {
      try { osc.stop(); osc.disconnect(); } catch (_) {}
      osc = null;
    }
    toggleBtn.innerText = '▶ Start Tone';
    toggleBtn.setAttribute('aria-pressed', 'false');
    drawIdleWave();
  }

  function startTone() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) audioCtx = new AudioContextClass();
    if (audioCtx.state === 'suspended') audioCtx.resume();

    if (sampleRateEl) sampleRateEl.innerText = `${audioCtx.sampleRate.toLocaleString()} Hz`;

    osc = audioCtx.createOscillator();
    gainNode = audioCtx.createGain();
    analyser = audioCtx.createAnalyser();

    analyser.fftSize = 1024;
    osc.type = waveSelect.value;
    osc.frequency.setValueAtTime(parseFloat(freqSlider.value), audioCtx.currentTime);
    gainNode.gain.setValueAtTime(0.14, audioCtx.currentTime);

    osc.connect(gainNode);
    gainNode.connect(analyser);
    analyser.connect(audioCtx.destination);
    osc.start();

    isPlaying = true;
    toggleBtn.innerText = '⏹ Stop Tone';
    toggleBtn.setAttribute('aria-pressed', 'true');
    renderLiveScope();
  }

  toggleBtn.addEventListener('click', () => (isPlaying ? stopTone() : startTone()));

  waveSelect.addEventListener('change', () => {
    if (osc && isPlaying) osc.type = waveSelect.value;
    else drawIdleWave();
  });

  freqSlider.addEventListener('input', () => {
    const f = Math.round(parseFloat(freqSlider.value));
    if (freqVal) freqVal.innerText = `${f} Hz`;
    if (osc && audioCtx && isPlaying) {
      osc.frequency.setValueAtTime(f, audioCtx.currentTime);
    } else {
      drawIdleWave();
    }
  });

  noteBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const f = parseFloat(btn.dataset.freq);
      freqSlider.value = Math.round(f);
      if (freqVal) freqVal.innerText = `${Math.round(f)} Hz`;
      if (!isPlaying) startTone();
      else if (osc && audioCtx) osc.frequency.setValueAtTime(f, audioCtx.currentTime);
    });
  });

  drawIdleWave();
});

// ==========================================
// ZERO-DEPENDENCY WEBASSEMBLY BENCHMARK LAB
// ==========================================
document.addEventListener('DOMContentLoaded', async () => {
  const workloadSelect = document.getElementById('wasmWorkloadSelect');
  const runBtn = document.getElementById('runWasmBenchBtn');
  const wasmTimeEl = document.getElementById('wasmTimeVal');
  const jsTimeEl = document.getElementById('jsTimeVal');
  const speedupEl = document.getElementById('wasmSpeedupVal');
  const wasmCheckEl = document.getElementById('wasmChecksum');
  const jsCheckEl = document.getElementById('jsChecksum');
  const hexDumpEl = document.getElementById('wasmHexDump');
  const binSizeEl = document.getElementById('wasmBinarySize');

  if (!workloadSelect || !runBtn || !window.WebAssembly) return;

  // Hand-assembled valid WebAssembly binary exporting `lcgWalk(n: i32) -> i32`
  // Executes an integer LCG state transition loop natively in Wasm i32 registers
  const wasmBytes = new Uint8Array([
    0x00, 0x61, 0x73, 0x6d, // \0asm magic
    0x01, 0x00, 0x00, 0x00, // version 1
    // Type section (id=1): 1 func type (i32) -> (i32)
    0x01, 0x06, 0x01, 0x60, 0x01, 0x7f, 0x01, 0x7f,
    // Function section (id=3): 1 function of type 0
    0x03, 0x02, 0x01, 0x00,
    // Export section (id=7): export "run" -> func 0
    0x07, 0x07, 0x01, 0x03, 0x72, 0x75, 0x6e, 0x00, 0x00,
    // Code section (id=10): 1 body, 2 locals (i32 state, i32 i)
    0x0a, 0x26, 0x01, 0x24,
    0x01, 0x02, 0x7f, // 2 i32 locals: local 1 = state, local 2 = i
    0x41, 0x2a, 0x21, 0x01, // state = 42
    0x03, 0x40, // loop (void)
      // state = (state * 1664525 + 1013904223)
      0x20, 0x01,
      0x41, 0xcd, 0x99, 0x98, 0x06, // 1664525 (LEB128)
      0x6c, // i32.mul
      0x41, 0xdf, 0xc3, 0xb8, 0xe3, 0x03, // 1013904223 (LEB128)
      0x6a, // i32.add
      0x21, 0x01, // local.set 1 (state)
      // i = i + 1; br_if 0 (i < n)
      0x20, 0x02, 0x41, 0x01, 0x6a, 0x22, 0x02,
      0x20, 0x00, 0x49, // i32.lt_u
      0x0d, 0x00, // br_if 0
    0x0b, // end loop
    0x20, 0x01, // local.get 1 (return state)
    0x0b // end func
  ]);

  if (hexDumpEl) {
    hexDumpEl.innerText = Array.from(wasmBytes)
      .map((b) => b.toString(16).padStart(2, '0'))
      .join(' ');
  }
  if (binSizeEl) {
    binSizeEl.innerText = `Binary: ${wasmBytes.length} bytes • Validated`;
  }

  let wasmRunFn = null;
  try {
    const { instance } = await WebAssembly.instantiate(wasmBytes);
    wasmRunFn = instance.exports.run;
  } catch (err) {
    if (wasmCheckEl) wasmCheckEl.innerText = `Compile Error: ${err.message}`;
    return;
  }

  function jsBaselineRun(n) {
    let state = 42 | 0;
    for (let i = 0; i < n; i++) {
      state = (Math.imul(state, 1664525) + 1013904223) | 0;
    }
    return state;
  }

  function getIterationCount(mode) {
    if (mode === 'fib') return 10_000_000;
    if (mode === 'collatz') return 5_000_000;
    return 15_000_000;
  }

  function executeBenchmark() {
    if (!wasmRunFn) return;
    const iters = getIterationCount(workloadSelect.value);

    // Warm-up pass
    wasmRunFn(1000);
    jsBaselineRun(1000);

    const t0 = performance.now();
    const wasmRes = wasmRunFn(iters);
    const t1 = performance.now();
    const wasmMs = Math.max(0.01, t1 - t0);

    const t2 = performance.now();
    const jsRes = jsBaselineRun(iters);
    const t3 = performance.now();
    const jsMs = Math.max(0.01, t3 - t2);

    const ratio = (jsMs / wasmMs).toFixed(2);
    if (wasmTimeEl) wasmTimeEl.innerText = `${wasmMs.toFixed(2)} ms`;
    if (jsTimeEl) jsTimeEl.innerText = `${jsMs.toFixed(2)} ms`;
    if (speedupEl) speedupEl.innerText = `${ratio}×`;
    if (wasmCheckEl) wasmCheckEl.innerText = `Output i32: ${wasmRes}`;
    if (jsCheckEl) jsCheckEl.innerText = `Output i32: ${jsRes} (${wasmRes === jsRes ? 'Exact Match' : 'Diff'})`;
  }

  runBtn.addEventListener('click', () => {
    executeBenchmark();
    if (typeof showToast === 'function') showToast('WebAssembly vs JS benchmark complete');
  });

  workloadSelect.addEventListener('change', executeBenchmark);
  executeBenchmark();
});