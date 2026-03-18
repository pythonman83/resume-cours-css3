// ===========================
// AUDIO CONTEXT pour les sons
// ===========================
const audioContext = new (window.AudioContext || window.webkitAudioContext)();

/**
 * Génère un son de départ d'ascenseur (bip ascendant)
 */
function playElevatorStartSound() {
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    // Son ascendant
    oscillator.frequency.setValueAtTime(300, audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(600, audioContext.currentTime + 0.2);
    
    // Envelope
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
    
    oscillator.type = 'sine';
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.2);
}

/**
 * Génère un son d'arrivée d'ascenseur (ding bell)
 */
function playElevatorArrivalSound() {
    const oscillator1 = audioContext.createOscillator();
    const oscillator2 = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator1.connect(gainNode);
    oscillator2.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    // Double ton pour effet "ding dong"
    oscillator1.frequency.setValueAtTime(800, audioContext.currentTime);
    oscillator2.frequency.setValueAtTime(1000, audioContext.currentTime);
    
    // Envelope rapide
    gainNode.gain.setValueAtTime(0.4, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
    
    oscillator1.type = 'sine';
    oscillator2.type = 'sine';
    
    oscillator1.start(audioContext.currentTime);
    oscillator2.start(audioContext.currentTime + 0.05);
    
    oscillator1.stop(audioContext.currentTime + 0.3);
    oscillator2.stop(audioContext.currentTime + 0.35);
}

// ===========================
// SCROLL PROGRESS BAR
// ===========================
const scrollProgress = document.getElementById('scrollProgress');

window.addEventListener('scroll', () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    scrollProgress.style.width = scrolled + '%';
    
    // Navbar shrink
    const navbar = document.getElementById('navbar');
    if (winScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    // Back to top & print buttons
    const backToTop = document.getElementById('backToTop');
    const printBtn = document.getElementById('printBtn');
    if (winScroll > 500) {
        backToTop.classList.add('visible');
        printBtn.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
        printBtn.classList.remove('visible');
    }
    
    // Active nav link
    const sections = document.querySelectorAll('section[id]');
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (winScroll >= sectionTop && winScroll < sectionTop + sectionHeight) {
            document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === '#' + sectionId) {
                    link.classList.add('active');
                }
            });
        }
    });
    
    // Fade in animations
    document.querySelectorAll('.fade-in').forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (elementTop < windowHeight - 100) {
            element.classList.add('visible');
        }
    });
    
    // Timeline animations
    document.querySelectorAll('.timeline-item').forEach((item, index) => {
        const itemTop = item.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (itemTop < windowHeight - 50) {
            setTimeout(() => {
                item.classList.add('visible');
            }, index * 100);
        }
    });
});

// ===========================
// BACK TO TOP PREMIUM avec effet ascenseur et sons
// ===========================
const backToTop = document.getElementById('backToTop');

backToTop.addEventListener('click', () => {
    // Jouer le son de départ
    playElevatorStartSound();
    
    // Ajouter l'animation d'ascenseur
    backToTop.classList.add('elevator-moving');
    
    // Scroll vers le haut avec animation
    window.scrollTo({ 
        top: 0, 
        behavior: 'smooth' 
    });
    
    // Jouer le son d'arrivée après 1.2 secondes (quand on arrive presque en haut)
    setTimeout(() => {
        playElevatorArrivalSound();
    }, 1200);
    
    // Retirer l'animation après qu'elle soit terminée
    setTimeout(() => {
        backToTop.classList.remove('elevator-moving');
    }, 1500);
});

// ===========================
// PRINT BUTTON
// ===========================
document.getElementById('printBtn').addEventListener('click', () => {
    window.print();
});

// ===========================
// SMOOTH SCROLL pour les liens de navigation
// ===========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
        
        // Fermer le menu mobile si ouvert
        const navbarCollapse = document.querySelector('.navbar-collapse');
        if (navbarCollapse && navbarCollapse.classList.contains('show')) {
            const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
                toggle: false
            });
            bsCollapse.hide();
        }
    });
});

// ===========================
// FONCTION DE COPIE DE CODE
// ===========================
function copyCode(button) {
    // Trouver le bloc de code associé
    const codeCard = button.closest('.code-card');
    const codeBlock = codeCard.querySelector('code');
    const codeText = codeBlock.textContent;
    
    // Copier dans le presse-papier
    navigator.clipboard.writeText(codeText).then(() => {
        // Changer l'apparence du bouton
        const originalHTML = button.innerHTML;
        button.innerHTML = '<i class="bi bi-check-circle-fill"></i><span class="copy-text">Copié !</span>';
        button.classList.add('copied');
        
        // Jouer un petit son de confirmation
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
        
        oscillator.type = 'sine';
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.1);
        
        // Revenir à l'état initial après 2 secondes
        setTimeout(() => {
            button.innerHTML = originalHTML;
            button.classList.remove('copied');
        }, 2000);
    }).catch(err => {
        console.error('Erreur lors de la copie :', err);
        alert('Impossible de copier le code');
    });
}

// ===========================
// TRIGGER INITIAL DES ANIMATIONS
// ===========================
window.dispatchEvent(new Event('scroll'));

// ===========================
// FIX NAVBAR TOGGLER ICON
// ===========================
const navbarToggler = document.querySelector('.navbar-toggler');
if (navbarToggler) {
    navbarToggler.innerHTML = '<i class="bi bi-list" style="font-size: 1.5rem; color: var(--text-light);"></i>';
}

// ===========================
// CONSOLE MESSAGE
// ===========================
console.log('%c MOIS 2 - CSS avancé & maquettage ', 'background: linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%); color: white; font-size: 20px; font-weight: bold; padding: 10px 20px; border-radius: 5px;');
console.log('%c Formation DWWM 2026 - MODE 83 Draguignan ', 'background: #0a1628; color: #06b6d4; font-size: 14px; padding: 5px 10px;');
console.log('%c 105h de formation intensive | CCP1 Front-end ', 'color: #10b981; font-size: 12px;');
console.log(' ');
console.log('🚀 Bienvenue dans le MOIS 2 de votre formation !');
console.log('💻 Maîtrisez CSS avancé, Figma, Responsive Design et Accessibilité');
console.log(' ');
console.log('%c Astuce : Ouvrez les DevTools pour inspecter le code ! ', 'background: #f59e0b; color: white; padding: 5px 10px; border-radius: 3px;');
/* ============================= */
/* JAVASCRIPT DU QUIZ ANGLAIS    */
/* MOIS 2 - CSS avancé & maquettage */
/* À ajouter à la fin de script.js */
/* ============================= */

console.log('%c 📝 Quiz Anglais Technique MOIS 2 chargé ! ', 'background: #3b82f6; color: white; font-size: 14px; padding: 5px 10px; border-radius: 3px;');

// Base de données des questions du quiz - MOIS 2
const quizQuestions = [
    // Questions CSS Avancé (4 questions)
    {
        question: "Comment traduit-on 'Flexbox' en français ?",
        answers: ["Boîte flexible", "Mise en page flexible", "Conteneur flexible", "Disposition flexible"],
        correct: 1,
        category: "CSS Avancé"
    },
    {
        question: "Que signifie 'Grid Layout' ?",
        answers: ["Grille de disposition", "Mise en page en grille", "Tableau CSS", "Structure en colonnes"],
        correct: 1,
        category: "CSS Avancé"
    },
    {
        question: "Comment traduit-on 'Transition' ?",
        answers: ["Animation", "Transition", "Transformation", "Passage"],
        correct: 1,
        category: "CSS Avancé"
    },
    {
        question: "Que signifie 'Keyframes' ?",
        answers: ["Images clés", "Cadres principaux", "Étapes d'animation", "Points d'ancrage"],
        correct: 0,
        category: "CSS Avancé"
    },

    // Questions Responsive Design (4 questions)
    {
        question: "Comment traduit-on 'Mobile-first' ?",
        answers: ["Mobile en priorité", "Mobile d'abord", "Conception mobile", "Priorité mobile"],
        correct: 1,
        category: "Responsive"
    },
    {
        question: "Que signifie 'Breakpoint' ?",
        answers: ["Point de coupure", "Point d'arrêt", "Rupture", "Seuil de basculement"],
        correct: 0,
        category: "Responsive"
    },
    {
        question: "Comment traduit-on 'Media Query' ?",
        answers: ["Requête média", "Question de média", "Interrogation média", "Filtre média"],
        correct: 0,
        category: "Responsive"
    },
    {
        question: "Que signifie 'Viewport' ?",
        answers: ["Fenêtre d'affichage", "Zone visible", "Zone d'affichage", "Port de vue"],
        correct: 2,
        category: "Responsive"
    },

    // Questions Figma (4 questions)
    {
        question: "Comment traduit-on 'Wireframe' ?",
        answers: ["Cadre métallique", "Maquette fonctionnelle", "Structure filaire", "Schéma de base"],
        correct: 2,
        category: "Figma"
    },
    {
        question: "Que signifie 'Mockup' ?",
        answers: ["Maquette", "Modèle", "Prototype", "Ébauche"],
        correct: 0,
        category: "Figma"
    },
    {
        question: "Comment traduit-on 'Component' ?",
        answers: ["Élément", "Composant", "Module", "Partie"],
        correct: 1,
        category: "Figma"
    },
    {
        question: "Que signifie 'Prototype' ?",
        answers: ["Maquette interactive", "Prototype", "Modèle de test", "Version test"],
        correct: 1,
        category: "Figma"
    },

    // Questions JavaScript (4 questions)
    {
        question: "Comment traduit-on 'Variable' ?",
        answers: ["Changeable", "Variable", "Donnée", "Valeur"],
        correct: 1,
        category: "JavaScript"
    },
    {
        question: "Que signifie 'Function' ?",
        answers: ["Fonctionnalité", "Fonction", "Méthode", "Procédure"],
        correct: 1,
        category: "JavaScript"
    },
    {
        question: "Comment traduit-on 'Array' ?",
        answers: ["Liste", "Tableau", "Collection", "Ensemble"],
        correct: 1,
        category: "JavaScript"
    },
    {
        question: "Que signifie 'Loop' ?",
        answers: ["Cycle", "Boucle", "Répétition", "Itération"],
        correct: 1,
        category: "JavaScript"
    },

    // Questions Accessibilité (4 questions)
    {
        question: "Comment traduit-on 'Screen Reader' ?",
        answers: ["Lecteur vocal", "Lecteur d'écran", "Synthèse vocale", "Liseuse"],
        correct: 1,
        category: "Accessibilité"
    },
    {
        question: "Que signifie 'Landmark' ?",
        answers: ["Point de repère", "Zone de navigation", "Région", "Marqueur"],
        correct: 0,
        category: "Accessibilité"
    },
    {
        question: "Comment traduit-on 'Alt text' ?",
        answers: ["Texte alternatif", "Texte de remplacement", "Description", "Légende"],
        correct: 0,
        category: "Accessibilité"
    },
    {
        question: "Que signifie 'Focus' (en accessibilité) ?",
        answers: ["Concentration", "Mise au point", "Focus", "Sélection"],
        correct: 2,
        category: "Accessibilité"
    }
];

// Variables globales du quiz
let currentQuestionIndex = 0;
let userScore = 0;
let userAnswers = [];

/**
 * Démarre le quiz
 */
function startQuiz() {
    console.log('🚀 Démarrage du quiz Anglais Technique MOIS 2');
    
    // Jouer le son de démarrage (avec gestion d'erreur)
    playQuizSound('start');
    
    // Réinitialiser les variables
    currentQuestionIndex = 0;
    userScore = 0;
    userAnswers = [];
    
    // Cacher l'écran de démarrage et afficher l'écran de questions
    document.getElementById('startScreen').style.display = 'none';
    document.getElementById('questionScreen').style.display = 'block';
    document.getElementById('resultScreen').style.display = 'none';
    
    // Afficher la première question
    displayQuestion();
}

/**
 * Affiche la question actuelle
 */
function displayQuestion() {
    const question = quizQuestions[currentQuestionIndex];
    console.log(`Question ${currentQuestionIndex + 1}/20 affichée`);
    
    // Mettre à jour le numéro de question
    document.getElementById('currentQuestion').textContent = currentQuestionIndex + 1;
    document.getElementById('score').textContent = userScore;
    
    // Mettre à jour la barre de progression
    const progress = ((currentQuestionIndex) / quizQuestions.length) * 100;
    document.getElementById('progressBar').style.width = progress + '%';
    
    // Afficher la question
    document.getElementById('questionText').textContent = question.question;
    
    // Générer les réponses
    const answersGrid = document.getElementById('answersGrid');
    answersGrid.innerHTML = '';
    
    question.answers.forEach((answer, index) => {
        const answerDiv = document.createElement('div');
        answerDiv.className = 'answer-option';
        answerDiv.textContent = answer;
        answerDiv.onclick = () => selectAnswer(index);
        answersGrid.appendChild(answerDiv);
    });
    
    // Cacher le feedback et le bouton suivant
    document.getElementById('feedback').style.display = 'none';
    document.getElementById('nextBtn').style.display = 'none';
}

/**
 * Gère la sélection d'une réponse
 */
function selectAnswer(answerIndex) {
    const question = quizQuestions[currentQuestionIndex];
    const answersOptions = document.querySelectorAll('.answer-option');
    
    // Désactiver tous les boutons
    answersOptions.forEach(option => {
        option.classList.add('disabled');
    });
    
    // Vérifier si la réponse est correcte
    const isCorrect = answerIndex === question.correct;
    
    // Enregistrer la réponse de l'utilisateur
    userAnswers.push({
        questionIndex: currentQuestionIndex,
        userAnswer: answerIndex,
        correct: isCorrect
    });
    
    // Marquer la réponse sélectionnée
    answersOptions[answerIndex].classList.add(isCorrect ? 'correct' : 'incorrect');
    
    // Afficher la bonne réponse si l'utilisateur s'est trompé
    if (!isCorrect) {
        answersOptions[question.correct].classList.add('correct');
        playQuizSound('incorrect');
        console.log('❌ Mauvaise réponse');
    } else {
        userScore++;
        document.getElementById('score').textContent = userScore;
        playQuizSound('correct');
        console.log('✅ Bonne réponse !');
    }
    
    // Afficher le feedback
    showFeedback(isCorrect, question.answers[question.correct]);
    
    // Afficher le bouton suivant
    document.getElementById('nextBtn').style.display = 'inline-block';
}

/**
 * Affiche le feedback après une réponse
 */
function showFeedback(isCorrect, correctAnswer) {
    const feedback = document.getElementById('feedback');
    const feedbackText = feedback.querySelector('.feedback-text');
    
    feedback.className = 'quiz-feedback ' + (isCorrect ? 'correct' : 'incorrect');
    
    if (isCorrect) {
        feedbackText.textContent = '✓ Excellente réponse ! Vous maîtrisez bien ce terme.';
    } else {
        feedbackText.textContent = `✗ La bonne réponse était : ${correctAnswer}`;
    }
    
    feedback.style.display = 'block';
}

/**
 * Passe à la question suivante
 */
function nextQuestion() {
    currentQuestionIndex++;
    
    if (currentQuestionIndex < quizQuestions.length) {
        displayQuestion();
    } else {
        showResults();
    }
}

/**
 * Affiche les résultats finaux
 */
function showResults() {
    console.log(`🏆 Quiz terminé ! Score: ${userScore}/20`);
    
    // Jouer le son de fin
    playQuizSound('end');
    
    // Cacher l'écran de questions et afficher l'écran de résultats
    document.getElementById('questionScreen').style.display = 'none';
    document.getElementById('resultScreen').style.display = 'block';
    
    // Calculer le pourcentage
    const percentage = Math.round((userScore / quizQuestions.length) * 100);
    
    // Mettre à jour les scores
    document.getElementById('finalScore').textContent = userScore;
    document.getElementById('scorePercentage').textContent = percentage + '%';
    document.getElementById('correctCount').textContent = userScore;
    document.getElementById('incorrectCount').textContent = quizQuestions.length - userScore;
    
    // Déterminer le message et l'icône selon le score
    const resultIcon = document.getElementById('resultIcon');
    const resultMessage = document.getElementById('resultMessage');
    
    if (percentage >= 90) {
        resultIcon.innerHTML = '<i class="bi bi-trophy-fill result-icon excellent"></i>';
        resultMessage.textContent = '🎉 Excellent ! Vous maîtrisez parfaitement le vocabulaire technique anglais du MOIS 2 !';
    } else if (percentage >= 70) {
        resultIcon.innerHTML = '<i class="bi bi-star-fill result-icon good"></i>';
        resultMessage.textContent = '👍 Très bien ! Vous avez une bonne base en vocabulaire CSS avancé et responsive !';
    } else if (percentage >= 50) {
        resultIcon.innerHTML = '<i class="bi bi-bookmark-fill result-icon average"></i>';
        resultMessage.textContent = '📚 Pas mal, mais il y a encore du travail. Révisez le vocabulaire et réessayez !';
    } else {
        resultIcon.innerHTML = '<i class="bi bi-arrow-clockwise result-icon poor"></i>';
        resultMessage.textContent = '💪 Ne vous découragez pas ! Relisez attentivement le cours et recommencez le quiz.';
    }
}

/**
 * Recommence le quiz
 */
function restartQuiz() {
    console.log('🔄 Redémarrage du quiz');
    startQuiz();
}

/**
 * Fait défiler la page jusqu'au début du cours
 */
function reviewVocabulary() {
    // Remonter au début de la page
    window.scrollTo({ top: 0, behavior: 'smooth' });
    
    // Réinitialiser le quiz à l'écran de démarrage
    document.getElementById('startScreen').style.display = 'block';
    document.getElementById('questionScreen').style.display = 'none';
    document.getElementById('resultScreen').style.display = 'none';
}

/**
 * Joue un son pour le quiz (avec gestion d'erreur)
 */
function playQuizSound(type) {
    // Vérifier si audioContext existe et est disponible
    if (typeof audioContext === 'undefined' || !audioContext) {
        return; // Sortir silencieusement si pas d'audio
    }
    
    try {
        // Reprendre le contexte audio s'il est suspendu
        if (audioContext.state === 'suspended') {
            audioContext.resume();
        }
        
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        switch(type) {
            case 'start':
                oscillator.frequency.setValueAtTime(400, audioContext.currentTime);
                oscillator.frequency.exponentialRampToValueAtTime(800, audioContext.currentTime + 0.2);
                gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
                oscillator.stop(audioContext.currentTime + 0.2);
                break;
                
            case 'correct':
                oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
                oscillator.frequency.exponentialRampToValueAtTime(1000, audioContext.currentTime + 0.1);
                gainNode.gain.setValueAtTime(0.15, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.15);
                oscillator.stop(audioContext.currentTime + 0.15);
                break;
                
            case 'incorrect':
                oscillator.frequency.setValueAtTime(200, audioContext.currentTime);
                gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
                oscillator.stop(audioContext.currentTime + 0.2);
                break;
                
            case 'end':
                oscillator.frequency.setValueAtTime(600, audioContext.currentTime);
                oscillator.frequency.exponentialRampToValueAtTime(900, audioContext.currentTime + 0.3);
                gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
                oscillator.stop(audioContext.currentTime + 0.3);
                break;
        }
        
        oscillator.type = 'sine';
        oscillator.start(audioContext.currentTime);
    } catch (error) {
        // Gérer silencieusement les erreurs audio
        console.warn('Audio non disponible pour le quiz');
    }
}
