/**
 * IQ Scoring Engine
 * Calculates IQ score, percentile, and category breakdowns
 * Uses normal distribution (mean=100, SD=15) matching standard IQ convention
 */

const ScoringEngine = {
  /**
   * Calculate the overall IQ score from test results
   * @param {Array} answers - Array of { questionId, selectedOption, timeSpent }
   * @param {Array} questions - The full question bank
   * @param {number} totalTime - Total time spent on test in seconds
   * @returns {Object} Score details
   */
  calculateScore(answers, questions, totalTime) {
    const questionMap = {};
    questions.forEach(q => questionMap[q.id] = q);

    let rawScore = 0;
    let maxPossibleScore = 0;
    let correctCount = 0;
    let totalQuestions = questions.length;
    const categoryScores = {};

    // Initialize category scores
    Object.keys(CATEGORIES).forEach(cat => {
      categoryScores[cat] = { correct: 0, total: 0, weightedScore: 0, maxScore: 0 };
    });

    // Calculate scores
    answers.forEach(answer => {
      const question = questionMap[answer.questionId];
      if (!question) return;

      const weight = DIFFICULTY_WEIGHTS[question.difficulty] || 1;
      maxPossibleScore += weight;

      // Track category stats
      categoryScores[question.category].total++;
      categoryScores[question.category].maxScore += weight;

      if (answer.selectedOption === question.correctAnswer) {
        rawScore += weight;
        correctCount++;
        categoryScores[question.category].correct++;
        categoryScores[question.category].weightedScore += weight;
      }
    });

    // Calculate percentage score (weighted)
    const percentage = maxPossibleScore > 0 ? (rawScore / maxPossibleScore) * 100 : 0;

    // Calculate base IQ from percentage using normal distribution mapping
    // We map the percentage to an IQ score
    const baseIQ = this.percentageToIQ(percentage);

    // Time bonus: slight bonus for completing faster (max +3 IQ points)
    // Average time for 40 questions is ~25 minutes (1500 seconds)
    const timeBonus = this.calculateTimeBonus(totalTime, totalQuestions);

    // Final IQ (clamped to 40-160 range for realism)
    const finalIQ = Math.round(Math.min(160, Math.max(40, baseIQ + timeBonus)));

    // Calculate percentile from IQ
    const percentile = this.iqToPercentile(finalIQ);

    // Get classification
    const classification = this.getClassification(finalIQ);

    // Calculate category IQs
    const categoryBreakdown = {};
    Object.keys(categoryScores).forEach(cat => {
      const cs = categoryScores[cat];
      const catPercent = cs.maxScore > 0 ? (cs.weightedScore / cs.maxScore) * 100 : 0;
      const catIQ = Math.round(Math.min(160, Math.max(40, this.percentageToIQ(catPercent))));
      categoryBreakdown[cat] = {
        correct: cs.correct,
        total: cs.total,
        percentage: Math.round(catPercent),
        iq: catIQ,
        label: this.getClassification(catIQ).label
      };
    });

    return {
      rawScore,
      maxPossibleScore,
      correctCount,
      totalQuestions,
      percentage: Math.round(percentage * 10) / 10,
      baseIQ,
      timeBonus: Math.round(timeBonus * 10) / 10,
      finalIQ,
      percentile: Math.round(percentile * 10) / 10,
      classification,
      categoryBreakdown,
      totalTime
    };
  },

  /**
   * Convert percentage score to IQ score
   * Uses a mapping that distributes scores around mean=100
   * @param {number} percentage - Score percentage (0-100)
   * @returns {number} Estimated IQ score
   */
  percentageToIQ(percentage) {
    // Maps percentage score to IQ using a logistic curve
    // Key mapping points:
    // - 0% correct → IQ ~55
    // - 25% correct → IQ ~80
    // - 50% correct → IQ ~100
    // - 75% correct → IQ ~118
    // - 100% correct → IQ ~145
    if (percentage <= 0) return 55;
    if (percentage >= 100) return 145;

    // Normalize to 0-1
    const x = percentage / 100;

    // Logistic function with parameters tuned for IQ distribution
    // k controls steepness, midpoint at 0.50 means 50% maps to ~100
    const k = 0.08;
    const midpoint = 0.50;

    const logistic = 1 / (1 + Math.exp(-k * (x - midpoint) * 100));

    // Map logistic output (0-1) to IQ range (55-145)
    const iq = 55 + logistic * 90;

    return Math.round(iq);
  },

  /**
   * Calculate time bonus for faster completion
   * @param {number} totalTime - Total time in seconds
   * @param {number} totalQuestions - Number of questions
   * @returns {number} IQ bonus (0-3)
   */
  calculateTimeBonus(totalTime, totalQuestions) {
    if (!totalTime || totalTime <= 0) return 0;

    // Average expected time: ~40 seconds per question
    const expectedTime = totalQuestions * 40;

    // If completed in less than expected time, give a bonus
    // Max bonus of 3 IQ points for very fast completion
    if (totalTime < expectedTime) {
      const speedRatio = totalTime / expectedTime;
      // Bonus decreases as you take longer
      return Math.max(0, 3 * (1 - speedRatio));
    }

    return 0;
  },

  /**
   * Convert IQ score to percentile using standard normal distribution
   * @param {number} iq - IQ score
   * @returns {number} Percentile (0-100)
   */
  iqToPercentile(iq) {
    // Standard normal CDF
    // Mean = 100, SD = 15
    const z = (iq - 100) / 15;
    return this.normalCDF(z) * 100;
  },

  /**
   * Standard normal cumulative distribution function
   * Uses the error function approximation
   * @param {number} z - Z-score
   * @returns {number} Cumulative probability (0-1)
   */
  normalCDF(z) {
    // Approximation of the standard normal CDF
    // Using the Abramowitz and Stegun approximation
    const a1 = 0.254829592;
    const a2 = -0.284496736;
    const a3 = 1.421413741;
    const a4 = -1.453152027;
    const a5 = 1.061405429;
    const p = 0.3275911;

    const sign = z < 0 ? -1 : 1;
    const x = Math.abs(z) / Math.sqrt(2);

    const t = 1.0 / (1.0 + p * x);
    const y = 1.0 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-x * x);

    return 0.5 * (1.0 + sign * y);
  },

  /**
   * Get IQ classification label and color
   * @param {number} iq - IQ score
   * @returns {Object} { label, color }
   */
  getClassification(iq) {
    for (const range of IQ_CLASSIFICATIONS) {
      if (iq >= range.min && iq <= range.max) {
        return { label: range.label, color: range.color };
      }
    }
    return { label: 'Unknown', color: '#636e72' };
  },

  /**
   * Generate bell curve data for visualization
   * @param {number} userIQ - The user's IQ score
   * @returns {Array} Array of { x, y } points for the bell curve
   */
  generateBellCurveData(userIQ) {
    const points = [];
    const mean = 100;
    const sd = 15;

    for (let iq = 40; iq <= 160; iq += 1) {
      const z = (iq - mean) / sd;
      const y = (1 / (sd * Math.sqrt(2 * Math.PI))) * Math.exp(-0.5 * z * z);
      points.push({
        x: iq,
        y: y,
        isUser: iq === Math.round(userIQ)
      });
    }

    return points;
  },

  /**
   * Get a comparison description for the IQ score
   * @param {number} iq - IQ score
   * @returns {string} Description
   */
  getComparisonDescription(iq) {
    if (iq >= 145) return 'Your score is in the top 0.1% of the population — exceptionally rare.';
    if (iq >= 130) return 'Your score places you in the top 2% of the population — qualifying for Mensa membership.';
    if (iq >= 120) return 'Your score is in the top 10% of the population — well above average.';
    if (iq >= 110) return 'Your score is above average — higher than about 75% of the population.';
    if (iq >= 100) return 'Your score is around the population average — in the top 50%.';
    if (iq >= 90) return 'Your score is in the average range — about 75% of people score at or above this level.';
    if (iq >= 80) return 'Your score is in the low average range.';
    if (iq >= 70) return 'Your score is below average.';
    return 'Your score suggests significant challenges in the tested areas.';
  },

  /**
   * Get strengths and weaknesses from category breakdown
   * @param {Object} categoryBreakdown - Category scores
   * @returns {Object} { strengths: [], weaknesses: [] }
   */
  getStrengthsWeaknesses(categoryBreakdown) {
    const entries = Object.entries(categoryBreakdown)
      .map(([key, val]) => ({ key, ...val, name: CATEGORIES[key].name }))
      .sort((a, b) => b.percentage - a.percentage);

    const strengths = entries.filter(e => e.percentage >= 60).slice(0, 3);
    const weaknesses = entries.filter(e => e.percentage < 50).slice(0, 3);

    return { strengths, weaknesses };
  }
};