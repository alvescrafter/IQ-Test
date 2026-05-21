/**
 * UI Module — DOM helpers, toast notifications, rendering functions
 */

const UI = {
  // ===== DOM HELPERS =====
  $(selector) {
    return document.querySelector(selector);
  },

  $$(selector) {
    return document.querySelectorAll(selector);
  },

  createElement(tag, attrs = {}, children = []) {
    const el = document.createElement(tag);
    Object.entries(attrs).forEach(([key, value]) => {
      if (key === 'className') el.className = value;
      else if (key === 'innerHTML') el.innerHTML = value;
      else if (key === 'textContent') el.textContent = value;
      else if (key.startsWith('on')) el.addEventListener(key.slice(2).toLowerCase(), value);
      else if (key === 'dataset') Object.entries(value).forEach(([k, v]) => el.dataset[k] = v);
      else el.setAttribute(key, value);
    });
    children.forEach(child => {
      if (typeof child === 'string') el.appendChild(document.createTextNode(child));
      else if (child) el.appendChild(child);
    });
    return el;
  },

  // ===== TOAST NOTIFICATIONS =====
  showToast(message, type = 'info', duration = 3000) {
    const container = this.$('#toast-container') || (() => {
      const c = this.createElement('div', { id: 'toast-container' });
      document.body.appendChild(c);
      return c;
    })();

    const toast = this.createElement('div', {
      className: `toast toast-${type}`,
      innerHTML: `
        <span class="toast-icon">${type === 'success' ? '✓' : type === 'error' ? '✗' : type === 'warning' ? '⚠' : 'ℹ'}</span>
        <span class="toast-message">${message}</span>
      `
    });

    container.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('show'));

    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    }, duration);
  },

  // ===== SCREEN MANAGEMENT =====
  showScreen(screenId) {
    this.$$('.screen').forEach(s => s.classList.remove('active'));
    const screen = this.$(`#${screenId}`);
    if (screen) {
      screen.classList.add('active');
      window.scrollTo(0, 0);
    }
  },

  // ===== LANDING PAGE =====
  renderLanding() {
    this.showScreen('landing-screen');
  },

  // ===== TEST SCREEN =====
  renderQuestion(question, questionIndex, totalQuestions, userAnswer) {
    const category = CATEGORIES[question.category];
    const progress = ((questionIndex + 1) / totalQuestions) * 100;

    this.$('#question-category').innerHTML = `
      <span class="category-icon">${category.icon}</span>
      <span class="category-name">${category.name}</span>
    `;
    this.$('#question-category').style.borderColor = category.color;

    this.$('#question-number').textContent = `Question ${questionIndex + 1} of ${totalQuestions}`;
    this.$('#progress-fill').style.width = `${progress}%`;
    this.$('#question-text').textContent = question.question;

    // Difficulty indicator
    const diffLabels = { 1: 'Easy', 2: 'Medium', 3: 'Hard' };
    const diffColors = { 1: '#00b894', 2: '#fdcb6e', 3: '#d63031' };
    this.$('#question-difficulty').innerHTML = `
      <span class="diff-dot" style="background:${diffColors[question.difficulty]}"></span>
      ${diffLabels[question.difficulty]}
    `;

    // Render options
    const optionsContainer = this.$('#options-container');
    optionsContainer.innerHTML = '';

    question.options.forEach((option, idx) => {
      const letter = String.fromCharCode(65 + idx); // A, B, C, D
      const isSelected = userAnswer === idx;
      const optionEl = this.createElement('div', {
        className: `option ${isSelected ? 'selected' : ''}`,
        dataset: { index: idx },
        innerHTML: `
          <span class="option-letter">${letter}</span>
          <span class="option-text">${option}</span>
        `
      });
      optionEl.addEventListener('click', () => App.selectAnswer(idx));
      optionsContainer.appendChild(optionEl);
    });

    // Update navigation buttons
    this.$('#btn-prev').style.visibility = questionIndex > 0 ? 'visible' : 'hidden';
    this.$('#btn-next').textContent = questionIndex === totalQuestions - 1 ? 'Finish Test' : 'Next →';

    this.showScreen('test-screen');
  },

  // ===== RESULTS SCREEN =====
  renderResults(results) {
    const { finalIQ, percentile, classification, categoryBreakdown, correctCount, totalQuestions, totalTime, percentage } = results;

    // Practice score display with animation
    this.$('#result-iq-number').textContent = finalIQ;
    this.$('#result-iq-number').style.color = classification.color;
    this.$('#result-classification').textContent = classification.label;
    this.$('#result-classification').style.color = classification.color;
    const pctLabel = percentile >= 50
      ? `Top ${(100 - percentile) < 1 ? (100 - percentile).toFixed(1) : Math.round(100 - percentile)}%`
      : `Bottom ${percentile < 1 ? percentile.toFixed(1) : Math.round(percentile)}%`;
    this.$('#result-percentile').textContent = pctLabel;
    this.$('#result-comparison').textContent = ScoringEngine.getComparisonDescription(finalIQ);

    // Stats
    this.$('#stat-correct').textContent = `${correctCount}/${totalQuestions}`;
    this.$('#stat-percentage').textContent = `${percentage}%`;
    this.$('#stat-time').textContent = this.formatTime(totalTime);

    // Category breakdown
    this.renderCategoryBreakdown(categoryBreakdown);

    // Bell curve
    this.renderBellCurve(finalIQ);

    // Answer review
    this.renderAnswerReview(results);

    this.showScreen('results-screen');
  },

  renderCategoryBreakdown(categoryBreakdown) {
    const container = this.$('#category-breakdown');
    container.innerHTML = '';

    Object.entries(categoryBreakdown).forEach(([key, data]) => {
      const cat = CATEGORIES[key];
      const bar = this.createElement('div', {
        className: 'category-bar',
        innerHTML: `
          <div class="category-bar-header">
            <span class="category-bar-icon">${cat.icon}</span>
            <span class="category-bar-name">${cat.name}</span>
            <span class="category-bar-score">${data.correct}/${data.total} · Est. ${data.iq}</span>
          </div>
          <div class="category-bar-track">
            <div class="category-bar-fill" style="width:${data.percentage}%;background:${cat.color}"></div>
          </div>
        `
      });
      container.appendChild(bar);
    });
  },

  renderBellCurve(userIQ) {
    const canvas = this.$('#bell-curve-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();

    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const width = rect.width;
    const height = rect.height;
    const padding = { top: 20, right: 20, bottom: 40, left: 20 };
    const chartWidth = width - padding.left - padding.right;
    const chartHeight = height - padding.top - padding.bottom;

    // Clear
    ctx.clearRect(0, 0, width, height);

    // Generate bell curve data
    const data = ScoringEngine.generateBellCurveData(userIQ);
    const maxY = Math.max(...data.map(d => d.y));

    // Draw filled area
    ctx.beginPath();
    ctx.moveTo(padding.left, padding.top + chartHeight);

    data.forEach((point, i) => {
      const x = padding.left + ((point.x - 40) / 120) * chartWidth;
      const y = padding.top + chartHeight - (point.y / maxY) * chartHeight;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });

    ctx.lineTo(padding.left + chartWidth, padding.top + chartHeight);
    ctx.closePath();

    // Gradient fill
    const gradient = ctx.createLinearGradient(0, padding.top, 0, padding.top + chartHeight);
    gradient.addColorStop(0, 'rgba(108, 92, 231, 0.3)');
    gradient.addColorStop(1, 'rgba(108, 92, 231, 0.05)');
    ctx.fillStyle = gradient;
    ctx.fill();

    // Draw curve line
    ctx.beginPath();
    data.forEach((point, i) => {
      const x = padding.left + ((point.x - 40) / 120) * chartWidth;
      const y = padding.top + chartHeight - (point.y / maxY) * chartHeight;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.strokeStyle = 'var(--accent-color, #6c5ce7)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Draw user marker
    const userX = padding.left + ((userIQ - 40) / 120) * chartWidth;
    ctx.beginPath();
    ctx.moveTo(userX, padding.top);
    ctx.lineTo(userX, padding.top + chartHeight);
    ctx.strokeStyle = classification_color(userIQ);
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);
    ctx.stroke();
    ctx.setLineDash([]);

    // User marker label
    ctx.fillStyle = classification_color(userIQ);
    ctx.font = 'bold 12px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`Est. ${userIQ}`, userX, padding.top - 5);

    // X-axis labels
    ctx.fillStyle = 'var(--text-secondary, #636e72)';
    ctx.font = '10px Inter, sans-serif';
    ctx.textAlign = 'center';
    [55, 70, 85, 100, 115, 130, 145].forEach(iq => {
      const x = padding.left + ((iq - 40) / 120) * chartWidth;
      ctx.fillText(iq.toString(), x, padding.top + chartHeight + 15);
    });

    // Mean line label
    const meanX = padding.left + ((100 - 40) / 120) * chartWidth;
    ctx.fillStyle = 'var(--text-secondary, #636e72)';
    ctx.font = '9px Inter, sans-serif';
    ctx.fillText('Mean', meanX, padding.top + chartHeight + 28);
  },

  renderAnswerReview(results) {
    const container = this.$('#answer-review');
    container.innerHTML = '';

    const { answers, questions } = results;
    const questionMap = {};
    questions.forEach(q => questionMap[q.id] = q);

    answers.forEach((answer, idx) => {
      const question = questionMap[answer.questionId];
      if (!question) return;

      const isCorrect = answer.selectedOption === question.correctAnswer;
      const category = CATEGORIES[question.category];

      const reviewItem = this.createElement('div', {
        className: `review-item ${isCorrect ? 'correct' : 'incorrect'}`,
        innerHTML: `
          <div class="review-header">
            <span class="review-number">Q${idx + 1}</span>
            <span class="review-category" style="color:${category.color}">${category.icon} ${category.name}</span>
            <span class="review-result">${isCorrect ? '✓ Correct' : '✗ Incorrect'}</span>
          </div>
          <div class="review-question">${question.question}</div>
          <div class="review-answers">
            <div class="review-your-answer ${isCorrect ? 'correct' : 'incorrect'}">
              Your answer: ${question.options[answer.selectedOption] || 'Not answered'}
            </div>
            ${!isCorrect ? `<div class="review-correct-answer">Correct answer: ${question.options[question.correctAnswer]}</div>` : ''}
          </div>
          <div class="review-explanation">${question.explanation}</div>
        `
      });

      container.appendChild(reviewItem);
    });
  },

  // ===== RESULTS HISTORY =====
  renderHistory(history) {
    const container = this.$('#history-list');
    if (!container) return;
    container.innerHTML = '';

    if (history.length === 0) {
      container.innerHTML = '<p class="history-empty">No previous results yet. Take your first test!</p>';
      return;
    }

    history.sort((a, b) => b.date - a.date).forEach(result => {
      const date = new Date(result.date);
      const item = this.createElement('div', {
        className: 'history-item',
        innerHTML: `
          <div class="history-score" style="color:${result.classification.color}">Est. ${result.finalIQ}</div>
          <div class="history-details">
            <div class="history-classification">${result.classification.label}</div>
            <div class="history-date">${date.toLocaleDateString()} ${date.toLocaleTimeString()}</div>
            <div class="history-stats">${result.correctCount}/${result.totalQuestions} correct · ${result.percentage}%</div>
          </div>
        `
      });
      container.appendChild(item);
    });
  },

  // ===== TIMER DISPLAY =====
  updateTimer(seconds) {
    const timerEl = this.$('#timer-display');
    if (!timerEl) return;
    timerEl.textContent = this.formatTime(seconds);

    // Change color when time is running low (< 5 minutes)
    if (seconds < 300) {
      timerEl.classList.add('timer-warning');
    } else {
      timerEl.classList.remove('timer-warning');
    }
  },

  // ===== THEME =====
  toggleTheme() {
    const body = document.body;
    const isDark = body.classList.toggle('dark-theme');
    body.classList.toggle('light-theme', !isDark);
    localStorage.setItem('iq-theme', isDark ? 'dark' : 'light');
    this.updateThemeIcon(isDark);
  },

  updateThemeIcon(isDark) {
    const icon = this.$('#theme-toggle-icon');
    if (icon) icon.textContent = isDark ? '☀️' : '🌙';
  },

  initTheme() {
    const saved = localStorage.getItem('iq-theme') || 'dark';
    document.body.classList.add(saved === 'dark' ? 'dark-theme' : 'light-theme');
    this.updateThemeIcon(saved === 'dark');
  },

  // ===== UTILITY =====
  formatTime(seconds) {
    if (!seconds || seconds < 0) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  },

  animateNumber(element, target, duration = 1500) {
    const start = 0;
    const startTime = performance.now();

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(start + (target - start) * eased);

      element.textContent = current;

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  },

  // ===== CONFETTI =====
  launchConfetti() {
    const container = this.$('#confetti-container') || (() => {
      const c = this.createElement('div', { id: 'confetti-container' });
      document.body.appendChild(c);
      return c;
    })();

    const colors = ['#6c5ce7', '#00b894', '#fdcb6e', '#e17055', '#0984e3', '#a855f7', '#ff6b6b', '#feca57'];
    const shapes = ['■', '●', '▲', '★', '♦'];

    for (let i = 0; i < 100; i++) {
      const confetti = this.createElement('div', {
        className: 'confetti-piece',
        style: `
          left: ${Math.random() * 100}%;
          background: ${colors[Math.floor(Math.random() * colors.length)]};
          animation-delay: ${Math.random() * 2}s;
          animation-duration: ${2 + Math.random() * 3}s;
        `,
        textContent: shapes[Math.floor(Math.random() * shapes.length)]
      });
      container.appendChild(confetti);
    }

    setTimeout(() => {
      container.innerHTML = '';
    }, 5000);
  }
};

// Helper function for bell curve color
function classification_color(iq) {
  const cls = ScoringEngine.getClassification(iq);
  return cls.color;
}
