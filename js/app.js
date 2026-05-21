/**
 * Main Application Logic
 * Manages test flow, state, timer, and event handlers
 */

const App = {
  // ===== STATE =====
  state: {
    currentQuestion: 0,
    answers: [],        // { questionId, selectedOption, timeSpent }
    shuffledQuestions: [],
    startTime: null,
    questionStartTime: null,
    timerInterval: null,
    elapsedSeconds: 0,
    isTestActive: false,
    isTestComplete: false
  },

  // ===== INITIALIZATION =====
  init() {
    UI.initTheme();
    this.bindEvents();
    this.loadHistory();
    UI.renderLanding();
  },

  // ===== EVENT BINDING =====
  bindEvents() {
    // Landing page
    document.getElementById('btn-start-test')?.addEventListener('click', () => this.startTest());
    document.getElementById('btn-view-history')?.addEventListener('click', () => this.showHistory());

    // Test navigation
    document.getElementById('btn-prev')?.addEventListener('click', () => this.prevQuestion());
    document.getElementById('btn-next')?.addEventListener('click', () => this.nextQuestion());

    // Results
    document.getElementById('btn-retry')?.addEventListener('click', () => this.startTest());
    document.getElementById('btn-home')?.addEventListener('click', () => this.goHome());
    document.getElementById('btn-share')?.addEventListener('click', () => this.shareResults());
    document.getElementById('btn-toggle-review')?.addEventListener('click', () => this.toggleReview());

    // Theme toggle
    document.getElementById('theme-toggle')?.addEventListener('click', () => UI.toggleTheme());

    // History
    document.getElementById('btn-close-history')?.addEventListener('click', () => this.closeHistory());
    document.getElementById('btn-clear-history')?.addEventListener('click', () => this.clearHistory());

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => this.handleKeyboard(e));
  },

  // ===== KEYBOARD SHORTCUTS =====
  handleKeyboard(e) {
    if (!this.state.isTestActive) return;

    // Number keys 1-4 to select answer
    if (e.key >= '1' && e.key <= '4') {
      this.selectAnswer(parseInt(e.key) - 1);
    }
    // A-D to select answer
    else if (e.key.toLowerCase() >= 'a' && e.key.toLowerCase() <= 'd') {
      this.selectAnswer(e.key.toLowerCase().charCodeAt(0) - 97);
    }
    // Arrow keys for navigation
    else if (e.key === 'ArrowLeft' || e.key === 'Backspace') {
      this.prevQuestion();
    }
    else if (e.key === 'ArrowRight' || e.key === 'Enter') {
      this.nextQuestion();
    }
  },

  // ===== TEST FLOW =====
  startTest() {
    // Shuffle questions within difficulty tiers
    this.state.shuffledQuestions = this.shuffleQuestions([...QUESTIONS]);
    this.state.currentQuestion = 0;
    this.state.answers = new Array(this.state.shuffledQuestions.length).fill(null);
    this.state.startTime = Date.now();
    this.state.questionStartTime = Date.now();
    this.state.elapsedSeconds = 0;
    this.state.isTestActive = true;
    this.state.isTestComplete = false;

    // Start timer
    this.startTimer();

    // Render first question
    this.renderCurrentQuestion();
  },

  shuffleQuestions(questions) {
    // Group by difficulty, shuffle within each group, then interleave
    const easy = questions.filter(q => q.difficulty === 1).sort(() => Math.random() - 0.5);
    const medium = questions.filter(q => q.difficulty === 2).sort(() => Math.random() - 0.5);
    const hard = questions.filter(q => q.difficulty === 3).sort(() => Math.random() - 0.5);

    // Interleave: easy first, then medium, then hard
    // But mix categories within each difficulty level
    const result = [];

    // Shuffle within each category for each difficulty
    const categories = Object.keys(CATEGORIES);
    categories.sort(() => Math.random() - 0.5);

    // Add easy questions (shuffled by category)
    const easyByCategory = {};
    easy.forEach(q => {
      if (!easyByCategory[q.category]) easyByCategory[q.category] = [];
      easyByCategory[q.category].push(q);
    });
    categories.forEach(cat => {
      if (easyByCategory[cat]) result.push(...easyByCategory[cat]);
    });

    // Add medium questions
    const medByCategory = {};
    medium.forEach(q => {
      if (!medByCategory[q.category]) medByCategory[q.category] = [];
      medByCategory[q.category].push(q);
    });
    categories.forEach(cat => {
      if (medByCategory[cat]) result.push(...medByCategory[cat]);
    });

    // Add hard questions
    const hardByCategory = {};
    hard.forEach(q => {
      if (!hardByCategory[q.category]) hardByCategory[q.category] = [];
      hardByCategory[q.category].push(q);
    });
    categories.forEach(cat => {
      if (hardByCategory[cat]) result.push(...hardByCategory[cat]);
    });

    return result;
  },

  selectAnswer(optionIndex) {
    if (!this.state.isTestActive) return;

    const question = this.state.shuffledQuestions[this.state.currentQuestion];
    const timeSpent = (Date.now() - this.state.questionStartTime) / 1000;

    this.state.answers[this.state.currentQuestion] = {
      questionId: question.id,
      selectedOption: optionIndex,
      timeSpent: Math.round(timeSpent)
    };

    // Re-render to show selection
    this.renderCurrentQuestion();
  },

  prevQuestion() {
    if (this.state.currentQuestion > 0) {
      this.state.currentQuestion--;
      this.state.questionStartTime = Date.now();
      this.renderCurrentQuestion();
    }
  },

  nextQuestion() {
    const currentAnswer = this.state.answers[this.state.currentQuestion];

    // Warn if no answer selected
    if (!currentAnswer) {
      UI.showToast('Please select an answer before proceeding.', 'warning');
      return;
    }

    // If last question, finish test
    if (this.state.currentQuestion === this.state.shuffledQuestions.length - 1) {
      this.finishTest();
      return;
    }

    this.state.currentQuestion++;
    this.state.questionStartTime = Date.now();
    this.renderCurrentQuestion();
  },

  renderCurrentQuestion() {
    const question = this.state.shuffledQuestions[this.state.currentQuestion];
    const userAnswer = this.state.answers[this.state.currentQuestion]?.selectedOption ?? null;
    UI.renderQuestion(question, this.state.currentQuestion, this.state.shuffledQuestions.length, userAnswer);
  },

  // ===== TIMER =====
  startTimer() {
    if (this.state.timerInterval) clearInterval(this.state.timerInterval);
    this.state.timerInterval = setInterval(() => {
      this.state.elapsedSeconds++;
      UI.updateTimer(this.state.elapsedSeconds);
    }, 1000);
  },

  stopTimer() {
    if (this.state.timerInterval) {
      clearInterval(this.state.timerInterval);
      this.state.timerInterval = null;
    }
  },

  // ===== FINISH TEST =====
  finishTest() {
    this.state.isTestActive = false;
    this.state.isTestComplete = true;
    this.stopTimer();

    // Fill in any unanswered questions
    this.state.answers = this.state.answers.map((answer, idx) => {
      if (answer) return answer;
      const question = this.state.shuffledQuestions[idx];
      return {
        questionId: question.id,
        selectedOption: -1, // unanswered
        timeSpent: 0
      };
    });

    // Calculate results
    const results = ScoringEngine.calculateScore(
      this.state.answers,
      this.state.shuffledQuestions,
      this.state.elapsedSeconds
    );

    // Add full data for review
    results.answers = this.state.answers;
    results.questions = this.state.shuffledQuestions;

    // Save to history
    this.saveResult(results);

    // Render results
    UI.renderResults(results);

    // Animate practice score number
    setTimeout(() => {
      UI.animateNumber(document.getElementById('result-iq-number'), results.finalIQ, 2000);
    }, 500);

    // Confetti for high scores
    if (results.finalIQ >= 120) {
      setTimeout(() => UI.launchConfetti(), 1000);
    }
  },

  // ===== HISTORY =====
  saveResult(results) {
    const history = JSON.parse(localStorage.getItem('iq-test-history') || '[]');
    history.push({
      date: Date.now(),
      finalIQ: results.finalIQ,
      classification: results.classification,
      percentile: results.percentile,
      correctCount: results.correctCount,
      totalQuestions: results.totalQuestions,
      percentage: results.percentage,
      totalTime: results.totalTime
    });
    localStorage.setItem('iq-test-history', JSON.stringify(history));
  },

  loadHistory() {
    const history = JSON.parse(localStorage.getItem('iq-test-history') || '[]');
    UI.renderHistory(history);
  },

  showHistory() {
    const history = JSON.parse(localStorage.getItem('iq-test-history') || '[]');
    UI.renderHistory(history);
    document.getElementById('history-modal')?.classList.add('active');
  },

  closeHistory() {
    document.getElementById('history-modal')?.classList.remove('active');
  },

  clearHistory() {
    if (confirm('Are you sure you want to clear all test history?')) {
      localStorage.removeItem('iq-test-history');
      UI.renderHistory([]);
      UI.showToast('History cleared.', 'success');
    }
  },

  // ===== NAVIGATION =====
  goHome() {
    this.state.isTestActive = false;
    this.stopTimer();
    UI.renderLanding();
  },

  // ===== SHARE RESULTS =====
  shareResults() {
    const iq = document.getElementById('result-iq-number')?.textContent || '??';
    const classification = document.getElementById('result-classification')?.textContent || '';
    const percentile = document.getElementById('result-percentile')?.textContent || '';

    const text = `🧠 Mensa-Style Practice Results\n\nEstimated practice score: ${iq}\nClassification: ${classification}\n${percentile}\n\nNot an official Mensa admission or clinical IQ result.`;

    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => {
        UI.showToast('Results copied to clipboard!', 'success');
      }).catch(() => {
        this.fallbackCopy(text);
      });
    } else {
      this.fallbackCopy(text);
    }
  },

  fallbackCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      UI.showToast('Results copied to clipboard!', 'success');
    } catch (e) {
      UI.showToast('Could not copy. Please copy manually.', 'error');
    }
    document.body.removeChild(textarea);
  },

  // ===== TOGGLE REVIEW =====
  toggleReview() {
    const review = document.getElementById('answer-review');
    const btn = document.getElementById('btn-toggle-review');
    if (!review || !btn) return;

    if (review.classList.contains('expanded')) {
      review.classList.remove('expanded');
      btn.textContent = 'Show Answer Review ▼';
    } else {
      review.classList.add('expanded');
      btn.textContent = 'Hide Answer Review ▲';
    }
  }
};

// ===== START APP =====
document.addEventListener('DOMContentLoaded', () => App.init());
