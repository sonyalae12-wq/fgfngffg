/* ============================================================
   DSES — Digital Supplier Evaluation Sheet
   Main Application Logic
   ============================================================ */

(function () {
  'use strict';

  // ──────────────────────────────────────────────
  // CRITERIA CONFIGURATION
  // Central data source — easy to update later
  // ──────────────────────────────────────────────
  const CRITERIA = [
    {
      id: 'delai',
      label: 'Délai de livraison',
      expectedLevel: 'Performant (4)',
      weight: 23.98,
      allowedNotes: [1, 2, 3, 4, 5]
    },
    {
      id: 'quantite',
      label: 'Quantité',
      expectedLevel: 'Performant (4)',
      weight: 11.16,
      allowedNotes: [1, 2, 3, 4, 5]
    },
    {
      id: 'qualite',
      label: 'Qualité',
      expectedLevel: 'Très performant (5)',
      weight: 31.39,
      allowedNotes: [1, 2, 3, 4, 5]
    },
    {
      id: 'traitement',
      label: 'Traitement des réclamations',
      expectedLevel: 'Performant (4)',
      weight: 11.16,
      allowedNotes: [1, 2, 3, 4, 5]
    },
    {
      id: 'reactivite',
      label: 'Réactivité aux réclamations',
      expectedLevel: 'Performant (4)',
      weight: 11.16,
      allowedNotes: [1, 2, 3, 4, 5]
    },
    {
      id: 'adaptabilite',
      label: 'Adaptabilité aux changements de délai',
      expectedLevel: 'Performant (4)',
      weight: 11.16,
      allowedNotes: [1, 3, 5]   // Only 1, 3, 5 allowed
    }
  ];

  // ──────────────────────────────────────────────
  // CLASSIFICATION THRESHOLDS
  // Exact thresholds as specified
  // ──────────────────────────────────────────────
  const CLASSIFICATIONS = [
    {
      minRate: 95,
      maxRate: 100,
      category: 'A',
      satisfaction: 'Très satisfaisant',
      decision: 'Continuer la collaboration et renforcer le partenariat.',
      badgeClass: 'badge--a'
    },
    {
      minRate: 40,
      maxRate: 94.999999,
      category: 'B',
      satisfaction: 'Satisfaisant',
      decision: 'Identifier les points à améliorer et communiquer un plan de progrès.',
      badgeClass: 'badge--b'
    },
    {
      minRate: 10,
      maxRate: 39.999999,
      category: 'C',
      satisfaction: 'Insuffisant',
      decision: 'Mettre en place un plan d\'amélioration spécifique et communiquer les attentes de performance.',
      badgeClass: 'badge--c'
    },
    {
      minRate: 0,
      maxRate: 9.999999,
      category: 'D',
      satisfaction: 'Très insuffisant',
      decision: 'Remplacer si possible, sinon plan d\'action à communiquer.',
      badgeClass: 'badge--d'
    }
  ];

  // ──────────────────────────────────────────────
  // DOM REFERENCES
  // ──────────────────────────────────────────────
  const dom = {
    guideCheckbox: document.getElementById('guideCheckbox'),
    evaluationWrapper: document.getElementById('evaluationWrapper'),
    lockedOverlay: document.getElementById('lockedOverlay'),
    evalTableBody: document.getElementById('evalTableBody'),
    totalPoids: document.getElementById('totalPoids'),
    totalScore: document.getElementById('totalScore'),
    validationMessages: document.getElementById('validationMessages'),
    btnCalculate: document.getElementById('btnCalculate'),
    btnReset: document.getElementById('btnReset'),
    btnPrint: document.getElementById('btnPrint'),
    resultsSection: document.getElementById('resultsSection'),
    resultSupplier: document.getElementById('resultSupplier'),
    resultDate: document.getElementById('resultDate'),
    resultOrigin: document.getElementById('resultOrigin'),
    resultRate: document.getElementById('resultRate'),
    resultBadge: document.getElementById('resultBadge'),
    resultCategory: document.getElementById('resultCategory'),
    resultSatisfaction: document.getElementById('resultSatisfaction'),
    resultDecision: document.getElementById('resultDecision'),
    evalDate: document.getElementById('evalDate'),
    supplierName: document.getElementById('supplierName')
  };

  // ──────────────────────────────────────────────
  // INITIALIZATION
  // ──────────────────────────────────────────────

  /** Build the evaluation table rows from CRITERIA config */
  function buildEvalTable() {
    let totalWeight = 0;

    CRITERIA.forEach(function (criterion, index) {
      totalWeight += criterion.weight;

      const tr = document.createElement('tr');

      // Row number
      const tdNum = document.createElement('td');
      tdNum.className = 'col-num';
      tdNum.textContent = index + 1;

      // Criterion label
      const tdLabel = document.createElement('td');
      tdLabel.className = 'col-critere';
      tdLabel.textContent = criterion.label;

      // Expected level
      const tdNiveau = document.createElement('td');
      tdNiveau.className = 'col-niveau';
      tdNiveau.textContent = criterion.expectedLevel;

      // Note (select dropdown)
      const tdNote = document.createElement('td');
      tdNote.className = 'col-note';

      const select = document.createElement('select');
      select.className = 'note-select';
      select.id = 'note_' + criterion.id;
      select.setAttribute('data-criterion-id', criterion.id);

      // Default empty option
      const defaultOpt = document.createElement('option');
      defaultOpt.value = '';
      defaultOpt.textContent = '— Choisir —';
      select.appendChild(defaultOpt);

      // Allowed note options
      criterion.allowedNotes.forEach(function (note) {
        const opt = document.createElement('option');
        opt.value = note;
        opt.textContent = note;
        select.appendChild(opt);
      });

      // Live score update on change
      select.addEventListener('change', function () {
        updateRowScore(criterion.id);
        clearValidation();
      });

      tdNote.appendChild(select);

      // Add hint for Adaptabilité
      if (criterion.id === 'adaptabilite') {
        const hint = document.createElement('div');
        hint.className = 'note-hint';
        hint.textContent = 'Notes autorisées : 1, 3, 5 uniquement';
        tdNote.appendChild(hint);
      }

      // Weight
      const tdPoids = document.createElement('td');
      tdPoids.className = 'col-poids';
      tdPoids.textContent = criterion.weight.toFixed(2);

      // Score (calculated)
      const tdScore = document.createElement('td');
      tdScore.className = 'col-score';
      tdScore.id = 'score_' + criterion.id;
      tdScore.textContent = '—';

      tr.appendChild(tdNum);
      tr.appendChild(tdLabel);
      tr.appendChild(tdNiveau);
      tr.appendChild(tdNote);
      tr.appendChild(tdPoids);
      tr.appendChild(tdScore);

      dom.evalTableBody.appendChild(tr);
    });

    // Display total weight in footer
    dom.totalPoids.textContent = totalWeight.toFixed(2);
  }

  /** Set today's date as default */
  function setDefaultDate() {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    dom.evalDate.value = yyyy + '-' + mm + '-' + dd;
  }

  // ──────────────────────────────────────────────
  // GUIDE ACKNOWLEDGMENT
  // ──────────────────────────────────────────────

  /** Toggle form access based on guide checkbox */
  function handleGuideCheckbox() {
    if (dom.guideCheckbox.checked) {
      dom.evaluationWrapper.classList.remove('evaluation-wrapper--locked');
    } else {
      dom.evaluationWrapper.classList.add('evaluation-wrapper--locked');
    }
  }

  // ──────────────────────────────────────────────
  // SCORE CALCULATION
  // ──────────────────────────────────────────────

  /**
   * Update the score cell for a single criterion
   * Formula: Score = (Note / 5) × Poids
   */
  function updateRowScore(criterionId) {
    const criterion = CRITERIA.find(function (c) { return c.id === criterionId; });
    if (!criterion) return;

    const select = document.getElementById('note_' + criterionId);
    const scoreCell = document.getElementById('score_' + criterionId);
    const noteValue = parseInt(select.value, 10);

    if (isNaN(noteValue)) {
      scoreCell.textContent = '—';
      return;
    }

    const score = (noteValue / 5) * criterion.weight;
    scoreCell.textContent = score.toFixed(2);
  }

  /**
   * Calculate the global performance rate
   * Taux = sum of all criterion scores
   * Returns the raw sum (accurate) or null if incomplete
   */
  function calculateGlobalRate() {
    let totalScore = 0;
    let allFilled = true;

    CRITERIA.forEach(function (criterion) {
      const select = document.getElementById('note_' + criterion.id);
      const noteValue = parseInt(select.value, 10);

      if (isNaN(noteValue)) {
        allFilled = false;
        return;
      }

      totalScore += (noteValue / 5) * criterion.weight;
    });

    if (!allFilled) return null;
    return totalScore;
  }

  // ──────────────────────────────────────────────
  // CLASSIFICATION
  // ──────────────────────────────────────────────

  /**
   * Determine supplier classification based on performance rate
   * Uses exact thresholds from specification
   */
  function classifySupplier(rate) {
    // Rate is the sum of scores (max ~100.01 due to weights)
    // Thresholds: >=95 → A, >=40 and <95 → B, >=10 and <40 → C, >=0 and <10 → D
    if (rate >= 95) return CLASSIFICATIONS[0]; // A
    if (rate >= 40) return CLASSIFICATIONS[1]; // B
    if (rate >= 10) return CLASSIFICATIONS[2]; // C
    return CLASSIFICATIONS[3]; // D
  }

  // ──────────────────────────────────────────────
  // VALIDATION
  // ──────────────────────────────────────────────

  /** Clear all validation messages and error styles */
  function clearValidation() {
    dom.validationMessages.innerHTML = '';

    // Remove input error styles
    dom.supplierName.classList.remove('input-error');
    dom.evalDate.classList.remove('input-error');

    document.querySelectorAll('.note-select').forEach(function (sel) {
      sel.classList.remove('select-error');
    });
  }

  /** Show a validation error message */
  function showValidationError(message) {
    const div = document.createElement('div');
    div.className = 'validation-msg';
    div.textContent = message;
    dom.validationMessages.appendChild(div);
  }

  /**
   * Validate all required fields
   * Returns true if valid, false otherwise
   */
  function validateForm() {
    clearValidation();
    let isValid = true;

    // Supplier name
    if (!dom.supplierName.value.trim()) {
      showValidationError('Le nom du fournisseur est obligatoire.');
      dom.supplierName.classList.add('input-error');
      isValid = false;
    }

    // Date
    if (!dom.evalDate.value) {
      showValidationError('La date de l\'évaluation est obligatoire.');
      dom.evalDate.classList.add('input-error');
      isValid = false;
    }

    // Origin
    const originRadios = document.querySelectorAll('input[name="origin"]');
    let originSelected = false;
    originRadios.forEach(function (radio) {
      if (radio.checked) originSelected = true;
    });
    if (!originSelected) {
      showValidationError('L\'origine du fournisseur est obligatoire (Local ou Import).');
      isValid = false;
    }

    // All criteria notes
    CRITERIA.forEach(function (criterion) {
      const select = document.getElementById('note_' + criterion.id);
      const noteValue = select.value;

      if (noteValue === '') {
        showValidationError('La note pour « ' + criterion.label + ' » est obligatoire.');
        select.classList.add('select-error');
        isValid = false;
      } else {
        // Extra validation for Adaptabilité
        const numVal = parseInt(noteValue, 10);
        if (criterion.id === 'adaptabilite' && ![1, 3, 5].includes(numVal)) {
          showValidationError('La note pour « Adaptabilité aux changements de délai » doit être 1, 3 ou 5 uniquement.');
          select.classList.add('select-error');
          isValid = false;
        }
      }
    });

    return isValid;
  }

  // ──────────────────────────────────────────────
  // RESULTS DISPLAY
  // ──────────────────────────────────────────────

  /** Format a date string (YYYY-MM-DD) to French format (DD/MM/YYYY) */
  function formatDateFR(dateStr) {
    if (!dateStr) return '—';
    const parts = dateStr.split('-');
    if (parts.length !== 3) return dateStr;
    return parts[2] + '/' + parts[1] + '/' + parts[0];
  }

  /** Get selected origin value */
  function getSelectedOrigin() {
    const checked = document.querySelector('input[name="origin"]:checked');
    return checked ? checked.value : '—';
  }

  /** Display the results section with calculated data */
  function displayResults(rate, classification) {
    // Supplier info
    dom.resultSupplier.textContent = dom.supplierName.value.trim();
    dom.resultDate.textContent = formatDateFR(dom.evalDate.value);
    dom.resultOrigin.textContent = getSelectedOrigin();

    // Performance rate (displayed to 2 decimals)
    dom.resultRate.textContent = rate.toFixed(2) + '%';

    // Update total score in table footer
    dom.totalScore.textContent = rate.toFixed(2) + '%';

    // Classification badge
    dom.resultBadge.textContent = classification.category;
    dom.resultBadge.className = 'badge ' + classification.badgeClass;

    // Classification details
    dom.resultCategory.textContent = 'Catégorie ' + classification.category;
    dom.resultSatisfaction.textContent = classification.satisfaction;
    dom.resultDecision.textContent = classification.decision;

    // Show results section
    dom.resultsSection.style.display = 'block';

    // Smooth scroll to results
    dom.resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // ──────────────────────────────────────────────
  // ACTIONS
  // ──────────────────────────────────────────────

  /** Handle "Calculer" button click */
  function handleCalculate() {
    // Validate first
    if (!validateForm()) {
      // Scroll to first error
      dom.validationMessages.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    // Calculate global rate
    const rate = calculateGlobalRate();

    if (rate === null) {
      showValidationError('Veuillez remplir toutes les notes avant de calculer.');
      return;
    }

    // Classify
    const classification = classifySupplier(rate);

    // Display
    displayResults(rate, classification);
  }

  /** Handle "Réinitialiser" button click */
  function handleReset() {
    // Reset all note selects
    document.querySelectorAll('.note-select').forEach(function (select) {
      select.value = '';
    });

    // Reset score cells
    CRITERIA.forEach(function (criterion) {
      document.getElementById('score_' + criterion.id).textContent = '—';
    });

    // Reset total
    dom.totalScore.textContent = '—';

    // Reset form fields
    dom.supplierName.value = '';
    setDefaultDate();

    // Reset origin radios
    document.querySelectorAll('input[name="origin"]').forEach(function (radio) {
      radio.checked = false;
    });

    // Clear validation
    clearValidation();

    // Hide results
    dom.resultsSection.style.display = 'none';

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /** Handle "Imprimer" button click */
  function handlePrint() {
    window.print();
  }

  // ──────────────────────────────────────────────
  // EVENT LISTENERS
  // ──────────────────────────────────────────────

  function bindEvents() {
    dom.guideCheckbox.addEventListener('change', handleGuideCheckbox);
    dom.btnCalculate.addEventListener('click', handleCalculate);
    dom.btnReset.addEventListener('click', handleReset);
    dom.btnPrint.addEventListener('click', handlePrint);
  }

  // ──────────────────────────────────────────────
  // BOOTSTRAP
  // ──────────────────────────────────────────────

  function init() {
    buildEvalTable();
    setDefaultDate();
    bindEvents();
  }

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
