// Game Data
const gameData = {
  "easy": [
    {
      "word": "FIREWALL",
      "hint": "A security system that forms a virtual barrier around a network to prevent viruses and hackers from penetrating",
      "definition": "A network security device that monitors and filters incoming and outgoing network traffic",
      "category": "Network Security",
      "imageId": "image:16"
    },
    {
      "word": "PASSWORD",
      "hint": "A secret word or phrase that must be used to gain access to something",
      "definition": "A string of characters used for user authentication to prove identity",
      "category": "Authentication"
    },
    {
      "word": "VIRUS",
      "hint": "A malicious program that can replicate itself and spread to other computers",
      "definition": "Self-replicating malware that attaches to other programs and spreads when executed",
      "category": "Malware",
      "imageId": "image:19"
    },
    {
      "word": "HACKER",
      "hint": "A person who tries to gain unauthorized access to computer systems",
      "definition": "Individual who attempts to breach computer systems, networks, or applications",
      "category": "Threat Actor",
      "imageId": "image:22"
    },
    {
      "word": "SPAM",
      "hint": "Unwanted emails sent in bulk to many recipients",
      "definition": "Unsolicited electronic messages sent to numerous recipients simultaneously",
      "category": "Email Security"
    },
    {
      "word": "BACKUP",
      "hint": "A copy of data stored separately in case the original is lost or corrupted",
      "definition": "Duplicate copy of data stored for recovery purposes",
      "category": "Data Protection"
    },
    {
      "word": "COOKIE",
      "hint": "Small files stored on your computer by websites to remember information",
      "definition": "Small data files stored by web browsers to maintain user preferences and session data",
      "category": "Web Security"
    },
    {
      "word": "ROUTER",
      "hint": "A device that forwards data packets between computer networks",
      "definition": "Network device that routes data between different networks",
      "category": "Network Infrastructure"
    }
  ],
  "medium": [
    {
      "word": "PHISHING",
      "hint": "A deceptive attempt to obtain sensitive information by pretending to be trustworthy",
      "definition": "Social engineering attack using fraudulent communications to steal sensitive information",
      "category": "Social Engineering",
      "imageId": "image:17"
    },
    {
      "word": "MALWARE",
      "hint": "Software designed to disrupt, damage, or gain unauthorized access to computer systems",
      "definition": "Malicious software designed to harm or exploit computer systems",
      "category": "Malware"
    },
    {
      "word": "ENCRYPTION",
      "hint": "The process of converting information into a secret code to hide its meaning",
      "definition": "Process of converting plaintext into ciphertext to protect data confidentiality",
      "category": "Cryptography"
    },
    {
      "word": "BOTNET",
      "hint": "A network of compromised computers controlled remotely by criminals",
      "definition": "Network of infected computers remotely controlled by cybercriminals",
      "category": "Malware"
    },
    {
      "word": "TROJAN",
      "hint": "Malware that disguises itself as legitimate software but contains malicious code",
      "definition": "Malicious software that appears legitimate but contains hidden harmful functionality",
      "category": "Malware"
    },
    {
      "word": "RANSOMWARE",
      "hint": "Malware that encrypts files and demands payment for the decryption key",
      "definition": "Malware that encrypts victim's data and demands ransom for decryption",
      "category": "Malware"
    },
    {
      "word": "HONEYPOT",
      "hint": "A decoy system designed to attract and trap potential attackers",
      "definition": "Decoy computer system designed to lure attackers and study their methods",
      "category": "Defense Strategy"
    },
    {
      "word": "VULNERABILITY",
      "hint": "A weakness in a system that can be exploited by threats",
      "definition": "Security flaw that can be exploited to compromise system integrity",
      "category": "Risk Management"
    }
  ],
  "hard": [
    {
      "word": "CRYPTOGRAPHY",
      "hint": "The practice and study of techniques for secure communication",
      "definition": "Science of protecting information by transforming it into unreadable format",
      "category": "Data Protection"
    },
    {
      "word": "PENETRATION",
      "hint": "Testing method that simulates cyber attacks to find vulnerabilities",
      "definition": "Security testing methodology that simulates attacks to identify weaknesses",
      "category": "Security Testing"
    },
    {
      "word": "AUTHENTICATION",
      "hint": "The process of verifying the identity of a user or device",
      "definition": "Process of confirming the identity of users, devices, or systems",
      "category": "Access Control"
    },
    {
      "word": "INTRUSION",
      "hint": "Unauthorized access to a computer system or network",
      "definition": "Unauthorized access or breach of computer systems or networks",
      "category": "Security Incident"
    },
    {
      "word": "CYBERSECURITY",
      "hint": "The practice of protecting systems, networks, and programs from digital attacks",
      "definition": "Protection of digital information, systems, and networks from cyber threats",
      "category": "Security Domain"
    },
    {
      "word": "BIOMETRICS",
      "hint": "Authentication method using unique physical characteristics like fingerprints",
      "definition": "Authentication technology using unique biological traits for identification",
      "category": "Authentication"
    },
    {
      "word": "FORENSICS",
      "hint": "The process of investigating cyber crimes and analyzing digital evidence",
      "definition": "Investigation and analysis of digital evidence in cybercrime cases",
      "category": "Incident Response"
    },
    {
      "word": "STEGANOGRAPHY",
      "hint": "The practice of hiding information within other non-secret data or media",
      "definition": "Technique of concealing information within other non-secret data",
      "category": "Data Hiding"
    }
  ],
  "soc_specialist": [
    {
      "word": "SPLUNK",
      "hint": "A popular SIEM platform used for searching, monitoring, and analyzing data",
      "definition": "Software platform for searching, monitoring, and analyzing machine-generated data",
      "category": "SIEM Platform"
    },
    {
      "word": "MITRE",
      "hint": "A framework that categorizes and describes cyber adversary tactics and techniques",
      "definition": "Knowledge base of adversary tactics, techniques, and procedures",
      "category": "Threat Intelligence"
    },
    {
      "word": "PLAYBOOK",
      "hint": "Documented procedures for handling specific security incidents or scenarios",
      "definition": "Standardized procedures for incident response and security operations",
      "category": "Incident Response"
    },
    {
      "word": "INDICATORS",
      "hint": "Observable evidence that suggests potential security incidents or threats",
      "definition": "Observable artifacts that indicate potential malicious activity",
      "category": "Threat Hunting"
    },
    {
      "word": "CORRELATION",
      "hint": "The process of linking related security events to identify potential threats",
      "definition": "Process of connecting related security events to detect patterns",
      "category": "SIEM Analysis"
    },
    {
      "word": "ESCALATION",
      "hint": "The process of elevating security incidents to higher authority levels",
      "definition": "Process of raising security incidents to appropriate management levels",
      "category": "Incident Management"
    },
    {
      "word": "TUNING",
      "hint": "Adjusting security tool configurations to reduce false positives",
      "definition": "Optimization of security tools to improve detection accuracy",
      "category": "SOC Operations"
    },
    {
      "word": "REMEDIATION",
      "hint": "Actions taken to address and resolve security vulnerabilities or incidents",
      "definition": "Process of addressing and fixing identified security issues",
      "category": "Incident Response"
    }
  ]
};

// Image mappings
const imageUrls = {
  "image:16": "https://pplx-res.cloudinary.com/image/upload/v1756880877/pplx_project_search_images/61da8b0e43f8d3c40e2dc4f92fcd7690afce9540.png",
  "image:17": "https://pplx-res.cloudinary.com/image/upload/v1755683223/pplx_project_search_images/0830790fa63ca657105228b93a2f3b57e0546b31.png",
  "image:19": "https://pplx-res.cloudinary.com/image/upload/v1756880877/pplx_project_search_images/bd73acba52900e9490a6dcda910e382d607e218c.png",
  "image:22": "https://pplx-res.cloudinary.com/image/upload/v1756568850/pplx_project_search_images/23da116759647d32157b4d1d2fc499aacab5c837.png"
};

// Game State
let gameState = {
  currentDifficulty: null,
  currentQuestionIndex: 0,
  questions: [],
  score: 0,
  lives: 3,
  hintsUsed: 0,
  correctAnswers: 0,
  wrongAnswers: 0,
  currentQuestion: null,
  hintShown: false,
  highScores: { easy: 0, medium: 0, hard: 0, soc_specialist: 0 }
};

// Initialize game
document.addEventListener('DOMContentLoaded', function() {
  console.log('DOM loaded, initializing game...');
  initializeGame();
  setupEventListeners();
  loadHighScores();
});

function initializeGame() {
  showScreen('main-menu');
  updateHighScoreDisplay();
}

function setupEventListeners() {
  console.log('Setting up event listeners...');
  
  // Difficulty buttons
  const difficultyButtons = document.querySelectorAll('.difficulty-btn');
  console.log('Found difficulty buttons:', difficultyButtons.length);
  
  difficultyButtons.forEach(btn => {
    const difficulty = btn.getAttribute('data-difficulty');
    console.log('Setting up button for difficulty:', difficulty);
    
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      console.log('Difficulty button clicked:', difficulty);
      startGame(difficulty);
    });
  });

  // Instructions modal
  const instructionsBtn = document.getElementById('instructions-btn');
  const modalClose = document.querySelector('.modal-close');
  const instructionsModal = document.getElementById('instructions-modal');
  
  if (instructionsBtn) {
    instructionsBtn.addEventListener('click', showInstructions);
  }
  if (modalClose) {
    modalClose.addEventListener('click', hideInstructions);
  }
  if (instructionsModal) {
    instructionsModal.addEventListener('click', (e) => {
      if (e.target.id === 'instructions-modal') hideInstructions();
    });
  }

  // Game actions
  const submitBtn = document.getElementById('submit-btn');
  const hintBtn = document.getElementById('hint-btn');
  const skipBtn = document.getElementById('skip-btn');
  const quitBtn = document.getElementById('quit-btn');
  
  if (submitBtn) submitBtn.addEventListener('click', submitGuess);
  if (hintBtn) hintBtn.addEventListener('click', showHint);
  if (skipBtn) skipBtn.addEventListener('click', skipQuestion);
  if (quitBtn) quitBtn.addEventListener('click', quitGame);

  // Input handling
  const guessInput = document.getElementById('guess-input');
  if (guessInput) {
    guessInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') submitGuess();
    });
  }

  // Result screen actions
  const continueBtn = document.getElementById('continue-btn');
  const resultMenuBtn = document.getElementById('result-menu-btn');
  
  if (continueBtn) continueBtn.addEventListener('click', nextQuestion);
  if (resultMenuBtn) resultMenuBtn.addEventListener('click', () => showScreen('main-menu'));

  // Game over actions
  const playAgainBtn = document.getElementById('play-again-btn');
  const differentDifficultyBtn = document.getElementById('different-difficulty-btn');
  const finalMenuBtn = document.getElementById('final-menu-btn');
  
  if (playAgainBtn) playAgainBtn.addEventListener('click', () => startGame(gameState.currentDifficulty));
  if (differentDifficultyBtn) differentDifficultyBtn.addEventListener('click', () => showScreen('main-menu'));
  if (finalMenuBtn) finalMenuBtn.addEventListener('click', () => showScreen('main-menu'));
}

function startGame(difficulty) {
  console.log('Starting game with difficulty:', difficulty);
  
  gameState.currentDifficulty = difficulty;
  gameState.questions = shuffleArray([...gameData[difficulty]]);
  gameState.currentQuestionIndex = 0;
  gameState.score = 0;
  gameState.lives = 3;
  gameState.hintsUsed = 0;
  gameState.correctAnswers = 0;
  gameState.wrongAnswers = 0;
  
  showScreen('game-screen');
  loadQuestion();
}

function loadQuestion() {
  console.log('Loading question:', gameState.currentQuestionIndex);
  
  if (gameState.currentQuestionIndex >= gameState.questions.length) {
    endGame();
    return;
  }

  gameState.currentQuestion = gameState.questions[gameState.currentQuestionIndex];
  gameState.hintShown = false;

  updateGameHUD();
  displayQuestion();
  
  const guessInput = document.getElementById('guess-input');
  if (guessInput) {
    guessInput.value = '';
  }
  
  const hintDisplay = document.getElementById('hint-display');
  if (hintDisplay) {
    hintDisplay.classList.add('hidden');
  }
}

function displayQuestion() {
  const question = gameState.currentQuestion;
  console.log('Displaying question:', question.word);
  
  // Update category
  const categoryDisplay = document.getElementById('category-display');
  if (categoryDisplay) {
    categoryDisplay.textContent = question.category;
  }
  
  // Display word blanks
  displayWordBlanks(question.word);
  
  // Handle image or visual hint
  const gameImage = document.getElementById('game-image');
  const visualHint = document.getElementById('visual-hint');
  
  if (question.imageId && imageUrls[question.imageId]) {
    if (gameImage) {
      gameImage.src = imageUrls[question.imageId];
      gameImage.style.display = 'block';
    }
    if (visualHint) {
      visualHint.style.display = 'none';
    }
  } else {
    if (gameImage) {
      gameImage.style.display = 'none';
    }
    if (visualHint) {
      visualHint.style.display = 'flex';
      visualHint.innerHTML = getVisualHint(question.word, question.category);
    }
  }
}

function getVisualHint(word, category) {
  const hints = {
    'PASSWORD': '🔒 ••••••••',
    'SPAM': '📧📧📧 💩',
    'BACKUP': '💾 → 💾💾',
    'COOKIE': '🍪 💻',
    'ROUTER': '📡 ↔️ 🌐',
    'MALWARE': '💻 🦠',
    'ENCRYPTION': 'ABC → #@$',
    'BOTNET': '💻💻💻🕷️',
    'TROJAN': '🎁🦠',
    'RANSOMWARE': '🔒💰',
    'HONEYPOT': '🍯🪤',
    'VULNERABILITY': '🛡️💥',
    'CRYPTOGRAPHY': '🔐📜',
    'PENETRATION': '🔍⚔️',
    'AUTHENTICATION': '👤✅',
    'INTRUSION': '🏠🚪💥',
    'CYBERSECURITY': '🛡️💻',
    'BIOMETRICS': '👆🔍',
    'FORENSICS': '🔬💻',
    'STEGANOGRAPHY': '🖼️🔍',
    'SPLUNK': '📊🔍',
    'MITRE': '🎯📋',
    'PLAYBOOK': '📖⚡',
    'INDICATORS': '🚨👁️',
    'CORRELATION': '🔗📊',
    'ESCALATION': '📈🚨',
    'TUNING': '⚙️🎯',
    'REMEDIATION': '🔧✅'
  };

  return hints[word] || `🔒 ${category}`;
}

function displayWordBlanks(word) {
  const wordBlanks = document.getElementById('word-blanks');
  if (!wordBlanks) return;
  
  wordBlanks.innerHTML = '';
  
  for (let char of word) {
    const blank = document.createElement('div');
    blank.className = 'letter-blank';
    if (char === ' ') {
      blank.className += ' space';
    }
    blank.textContent = char === ' ' ? '' : '_';
    wordBlanks.appendChild(blank);
  }
}

function updateGameHUD() {
  // Update lives
  const livesContainer = document.getElementById('lives-hearts');
  if (livesContainer) {
    livesContainer.innerHTML = '';
    for (let i = 0; i < 3; i++) {
      const heart = document.createElement('span');
      heart.className = 'heart';
      heart.textContent = '❤️';
      if (i >= gameState.lives) {
        heart.classList.add('lost');
      }
      livesContainer.appendChild(heart);
    }
  }

  // Update score
  const currentScoreElement = document.getElementById('current-score');
  if (currentScoreElement) {
    currentScoreElement.textContent = gameState.score;
  }
  
  // Update progress
  const currentQuestionElement = document.getElementById('current-question');
  const totalQuestionsElement = document.getElementById('total-questions');
  
  if (currentQuestionElement) {
    currentQuestionElement.textContent = gameState.currentQuestionIndex + 1;
  }
  if (totalQuestionsElement) {
    totalQuestionsElement.textContent = gameState.questions.length;
  }
}

function submitGuess() {
  const guessInput = document.getElementById('guess-input');
  if (!guessInput) return;
  
  const guess = guessInput.value.trim().toUpperCase();
  if (!guess) return;

  const correctAnswer = gameState.currentQuestion.word.toUpperCase();
  
  if (guess === correctAnswer) {
    handleCorrectAnswer();
  } else {
    handleWrongAnswer();
  }
}

function handleCorrectAnswer() {
  gameState.correctAnswers++;
  
  // Calculate points
  const basePoints = getPointsForDifficulty();
  let pointsEarned = basePoints;
  
  // Bonus for not using hints
  if (!gameState.hintShown) {
    pointsEarned += 5;
  }
  
  gameState.score += pointsEarned;
  
  showResult(true, pointsEarned);
}

function handleWrongAnswer() {
  gameState.wrongAnswers++;
  gameState.lives--;
  
  if (gameState.lives <= 0) {
    showResult(false, 0);
    return;
  }
  
  showResult(false, 0);
}

function getPointsForDifficulty() {
  const points = {
    easy: 10,
    medium: 20,
    hard: 30,
    soc_specialist: 50
  };
  return points[gameState.currentDifficulty];
}

function showHint() {
  if (gameState.hintShown) return;
  
  gameState.hintShown = true;
  gameState.hintsUsed++;
  gameState.score = Math.max(0, gameState.score - 5);
  
  const hintDisplay = document.getElementById('hint-display');
  if (hintDisplay) {
    hintDisplay.textContent = gameState.currentQuestion.hint;
    hintDisplay.classList.remove('hidden');
  }
  
  updateGameHUD();
}

function skipQuestion() {
  gameState.lives--;
  gameState.wrongAnswers++;
  
  if (gameState.lives <= 0) {
    showResult(false, 0);
    return;
  }
  
  showResult(false, 0);
}

function showResult(isCorrect, pointsEarned) {
  const resultStatus = document.getElementById('result-status');
  const correctWord = document.getElementById('correct-word');
  const wordDefinition = document.getElementById('word-definition');
  const pointsEarnedElement = document.getElementById('points-earned');
  const continueBtn = document.getElementById('continue-btn');
  
  if (resultStatus) {
    resultStatus.textContent = isCorrect ? '✅ Correct!' : '❌ Incorrect';
    resultStatus.className = 'result-status ' + (isCorrect ? 'correct' : 'incorrect');
  }
  
  if (correctWord) {
    correctWord.textContent = gameState.currentQuestion.word;
  }
  
  if (wordDefinition) {
    wordDefinition.textContent = gameState.currentQuestion.definition;
  }
  
  if (pointsEarnedElement) {
    pointsEarnedElement.textContent = pointsEarned;
  }
  
  if (continueBtn) {
    if (gameState.lives <= 0) {
      continueBtn.textContent = 'Game Over';
      continueBtn.onclick = () => endGame();
    } else {
      continueBtn.textContent = 'Continue';
      continueBtn.onclick = () => nextQuestion();
    }
  }
  
  showScreen('result-screen');
}

function nextQuestion() {
  gameState.currentQuestionIndex++;
  
  if (gameState.lives <= 0) {
    endGame();
    return;
  }
  
  showScreen('game-screen');
  loadQuestion();
}

function endGame() {
  updateHighScore();
  
  const finalScoreElement = document.getElementById('final-score');
  const correctCountElement = document.getElementById('correct-count');
  const wrongCountElement = document.getElementById('wrong-count');
  const hintsUsedElement = document.getElementById('hints-used');
  const accuracyElement = document.getElementById('accuracy');
  
  if (finalScoreElement) {
    finalScoreElement.textContent = gameState.score;
  }
  
  if (correctCountElement) {
    correctCountElement.textContent = gameState.correctAnswers;
  }
  
  if (wrongCountElement) {
    wrongCountElement.textContent = gameState.wrongAnswers;
  }
  
  if (hintsUsedElement) {
    hintsUsedElement.textContent = gameState.hintsUsed;
  }
  
  const accuracy = gameState.correctAnswers + gameState.wrongAnswers > 0 
    ? Math.round((gameState.correctAnswers / (gameState.correctAnswers + gameState.wrongAnswers)) * 100)
    : 0;
    
  if (accuracyElement) {
    accuracyElement.textContent = accuracy + '%';
  }
  
  // Check for high score
  const isHighScore = gameState.score > gameState.highScores[gameState.currentDifficulty];
  const highScoreMessage = document.getElementById('high-score-message');
  
  if (highScoreMessage) {
    if (isHighScore) {
      highScoreMessage.classList.remove('hidden');
    } else {
      highScoreMessage.classList.add('hidden');
    }
  }
  
  showScreen('game-over-screen');
}

function updateHighScore() {
  if (gameState.score > gameState.highScores[gameState.currentDifficulty]) {
    gameState.highScores[gameState.currentDifficulty] = gameState.score;
    saveHighScores();
    updateHighScoreDisplay();
  }
}

function loadHighScores() {
  // Since we can't use localStorage, just keep default scores
  gameState.highScores = { easy: 0, medium: 0, hard: 0, soc_specialist: 0 };
}

function saveHighScores() {
  // Since we can't use localStorage in sandbox, this is a no-op
  // In a real environment, this would save to localStorage
}

function updateHighScoreDisplay() {
  const highEasy = document.getElementById('high-easy');
  const highMedium = document.getElementById('high-medium');
  const highHard = document.getElementById('high-hard');
  const highSoc = document.getElementById('high-soc');
  
  if (highEasy) highEasy.textContent = gameState.highScores.easy;
  if (highMedium) highMedium.textContent = gameState.highScores.medium;
  if (highHard) highHard.textContent = gameState.highScores.hard;
  if (highSoc) highSoc.textContent = gameState.highScores.soc_specialist;
}

function showScreen(screenId) {
  console.log('Showing screen:', screenId);
  
  // Hide all screens
  const allScreens = document.querySelectorAll('.screen');
  allScreens.forEach(screen => {
    screen.classList.add('hidden');
    screen.classList.remove('active');
  });
  
  // Show the requested screen
  const targetScreen = document.getElementById(screenId);
  if (targetScreen) {
    targetScreen.classList.remove('hidden');
    setTimeout(() => {
      targetScreen.classList.add('active');
    }, 10);
    
    // Focus input on game screen
    if (screenId === 'game-screen') {
      setTimeout(() => {
        const guessInput = document.getElementById('guess-input');
        if (guessInput) {
          guessInput.focus();
        }
      }, 100);
    }
  } else {
    console.error('Screen not found:', screenId);
  }
}

function showInstructions() {
  const instructionsModal = document.getElementById('instructions-modal');
  if (instructionsModal) {
    instructionsModal.classList.remove('hidden');
  }
}

function hideInstructions() {
  const instructionsModal = document.getElementById('instructions-modal');
  if (instructionsModal) {
    instructionsModal.classList.add('hidden');
  }
}

function quitGame() {
  showScreen('main-menu');
}

// Utility functions
function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}