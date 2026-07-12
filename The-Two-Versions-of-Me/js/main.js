(function () {
  function initNavigation() {
    const toggle = document.querySelector('.nav-toggle');
    const nav = document.querySelector('.site-nav');
    if (!toggle || !nav) return;

    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('is-open');
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  function initTerminalTyping() {
    const output = document.getElementById('terminal-output');
    const inputLine = document.getElementById('terminal-input');
    if (!output || !inputLine) return;

    const messages = [
      'AUTHENTICATION: verified',
      'SESSION: encrypted and trusted',
      'ACCESS: permission granted',
      'SYSTEM: deployment integrity stable',
      'STATUS: ready for secure collaboration'
    ];

    const prefixes = ['[secure] ', '[audit] ', '[status] ', '[guard] ', '[ready] '];
    let index = 0;

    function typeMessage(message, prefix, callback) {
      let charIndex = 0;
      const line = document.createElement('div');
      line.textContent = prefix + message;
      output.appendChild(line);

      const timer = window.setInterval(() => {
        if (charIndex >= message.length) {
          window.clearInterval(timer);
          callback();
          return;
        }
        line.textContent = prefix + message.slice(0, charIndex + 1);
        charIndex += 1;
      }, 22);
    }

    function runSequence() {
      if (index >= messages.length) {
        inputLine.textContent = 'secure collaboration ready';
        return;
      }

      const message = messages[index];
      const prefix = prefixes[index];
      typeMessage(message, prefix, () => {
        index += 1;
        window.setTimeout(runSequence, 420);
      });
    }

    runSequence();
  }

  function setYear() {
    const year = document.getElementById('year');
    if (year) {
      year.textContent = String(new Date().getFullYear());
    }
  }

  function init() {
    initNavigation();
    initTerminalTyping();
    setYear();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
