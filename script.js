// App State
let currentChapter = null;
let currentQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let answered = false;

// DOM Elements
const screens = {
    start: document.getElementById('start-screen'),
    quiz: document.getElementById('quiz-screen'),
    result: document.getElementById('result-screen')
};

const dom = {
    chapterGrid: document.getElementById('chapter-grid'),
    questionText: document.getElementById('question-text'),
    optionsGrid: document.getElementById('options-grid'),
    feedbackPanel: document.getElementById('feedback-panel'),
    feedbackStatus: document.getElementById('feedback-status'),
    explanationText: document.getElementById('explanation-text'),
    feedbackIcon: document.getElementById('feedback-icon'),
    btnNext: document.getElementById('btn-next'),
    btnHint: document.getElementById('btn-hint'),
    questionTracker: document.getElementById('question-tracker'),
    progressFill: document.getElementById('progress-fill'),
    currentScore: document.getElementById('current-score'),
    finalScore: document.getElementById('final-score'),
    maxScore: document.getElementById('max-score'),
    chapterTitleDisplay: document.getElementById('quiz-title-display')
};

// Initialization
function init() {
    renderChapters();

    // Event Listeners
    document.getElementById('btn-home').onclick = () => showScreen('start');
    document.getElementById('btn-restart').onclick = () => startChapter(currentChapter);
    document.getElementById('btn-list').onclick = () => showScreen('start');
    dom.btnNext.onclick = nextQuestion;
    dom.btnHint.onclick = showHint;

    // Refresh Icons (Lucide)
    if (window.lucide) lucide.createIcons();
}

// Utility: Shuffle Array
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Render Chapter List
function renderChapters() {
    dom.chapterGrid.innerHTML = '';

    QUIZ_DATA.forEach((chapter, index) => {
        const card = document.createElement('div');
        card.className = 'chapter-card';
        card.innerHTML = `
            <div class="badge">Chapter ${index + 1}</div>
            <h3>${chapter.title}</h3>
            <p>${chapter.description}</p>
            <div class="meta">${chapter.questions.length} Questions</div>
        `;
        card.onclick = () => startChapter(chapter);
        dom.chapterGrid.appendChild(card);
    });
}

// Navigation
function showScreen(screenId) {
    Object.values(screens).forEach(s => s.classList.add('hidden'));
    screens[screenId].classList.remove('hidden');

    if (screenId === 'quiz') {
        dom.feedbackPanel.classList.add('hidden');
    }
}

// Start Game
function startChapter(chapter) {
    currentChapter = chapter;
    score = 0;
    currentQuestionIndex = 0;

    // Clone and shuffle questions
    currentQuestions = chapter.questions.map(q => {
        const optionsWithCorrectness = q.options.map((text, i) => ({
            text,
            isCorrect: i === q.answer
        }));
        return {
            ...q,
            shuffledOptions: shuffle([...optionsWithCorrectness])
        };
    });
    shuffle(currentQuestions);

    dom.chapterTitleDisplay.innerText = chapter.title;
    showScreen('quiz');
    loadQuestion();
}

function loadQuestion() {
    answered = false;
    const q = currentQuestions[currentQuestionIndex];

    dom.questionText.innerText = q.question;
    dom.optionsGrid.innerHTML = '';
    dom.currentScore.innerText = score;

    q.shuffledOptions.forEach((opt, idx) => {
        const btn = document.createElement('div');
        btn.className = 'option';
        const prefix = String.fromCharCode(65 + idx);
        btn.innerHTML = `
            <div class="option-prefix">${prefix}</div>
            <div class="option-text">${opt.text}</div>
        `;
        btn.onclick = () => checkAnswer(idx);
        dom.optionsGrid.appendChild(btn);
    });

    dom.feedbackPanel.classList.add('hidden');
    dom.btnHint.classList.remove('hidden');

    updateUI();
}

function updateUI() {
    const total = currentQuestions.length;
    dom.questionTracker.innerText = `${currentQuestionIndex + 1} / ${total}`;

    const progress = ((currentQuestionIndex) / total) * 100;
    dom.progressFill.style.width = `${progress}%`;
}

function checkAnswer(selectedIndex) {
    if (answered) return;
    answered = true;

    const q = currentQuestions[currentQuestionIndex];
    const isCorrect = q.shuffledOptions[selectedIndex].isCorrect;

    if (isCorrect) {
        score++;
        dom.feedbackStatus.innerText = "정답입니다!";
        dom.feedbackPanel.className = "feedback-panel correct-theme";
        dom.feedbackIcon.setAttribute('data-lucide', 'check-circle');
    } else {
        dom.feedbackStatus.innerText = "아쉽게도 오답입니다.";
        dom.feedbackPanel.className = "feedback-panel wrong-theme";
        dom.feedbackIcon.setAttribute('data-lucide', 'x-circle');
    }

    // Highlight options
    const options = dom.optionsGrid.children;
    q.shuffledOptions.forEach((opt, i) => {
        if (opt.isCorrect) options[i].classList.add('correct');
        else if (i === selectedIndex) options[i].classList.add('wrong');
    });

    // Show Feedback
    dom.explanationText.innerText = q.explanation;
    dom.feedbackPanel.classList.remove('hidden');
    dom.btnHint.classList.add('hidden');
    dom.currentScore.innerText = score;

    if (currentQuestionIndex === currentQuestions.length - 1) {
        dom.btnNext.querySelector('span').innerText = "결과 확인하기";
    } else {
        dom.btnNext.querySelector('span').innerText = "다음 문제로";
    }

    if (window.lucide) lucide.createIcons();
}

function nextQuestion() {
    if (currentQuestionIndex < currentQuestions.length - 1) {
        currentQuestionIndex++;
        loadQuestion();
    } else {
        showResults();
    }
}

function showHint() {
    const q = currentQuestions[currentQuestionIndex];
    // In a premium UI, we might use a modal, but for now a simple alert or toast is okay.
    // Let's implement a simple toast or just alert for now.
    alert(`💡 Hint: ${q.hint}`);
}

function showResults() {
    dom.finalScore.innerText = score;
    dom.maxScore.innerText = currentQuestions.length;

    const percentage = (score / currentQuestions.length) * 100;
    const msg = document.getElementById('result-message');
    if (percentage === 100) msg.innerText = "완벽합니다! QGIS 표현식 마스터이시군요!";
    else if (percentage >= 80) msg.innerText = "대단한 실력입니다! 조금만 더 하면 완벽해질 거예요.";
    else if (percentage >= 50) msg.innerText = "좋은 시도였습니다! 다시 한 번 가이드를 읽어볼까요?";
    else msg.innerText = "차근차근 다시 시작해봅시다. QGIS 표현식은 익숙해질수록 강력해집니다.";

    showScreen('result');

    // Confetti effect
    if (window.confetti) {
        confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#58a6ff', '#3fb950', '#d2a8ff']
        });
    }
    // Complete the progress bar
    dom.progressFill.style.width = `100%`;
}

// Start App
init();
