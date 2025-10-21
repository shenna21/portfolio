
function triggerSlashAnimation() {
    const overlay = document.getElementById('slashOverlay');
    if (overlay) {
        overlay.classList.add('active');
        setTimeout(() => {
            overlay.classList.remove('active');
        }, 600);
    }
}


document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = this.getAttribute('href');
            
          
            triggerSlashAnimation();
            
        
            setTimeout(() => {
                if (target.startsWith('#')) {
                    document.querySelector(target).scrollIntoView({
                        behavior: 'smooth'
                    });
                } else {
                    window.location.href = target;
                }
            }, 300);
        });
    });
    
    
    const interactiveElements = document.querySelectorAll('.view-btn, .play-btn, .submit-btn, .resume-download');
    interactiveElements.forEach(element => {
        element.addEventListener('click', function() {
            triggerSlashAnimation();
        });
    });
});


document.addEventListener("DOMContentLoaded", function() {
    const elements = document.querySelectorAll('.fade');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            }
        });
    });

    elements.forEach(el => observer.observe(el));
});

const cursor = document.querySelector('.cursor');
const follower = document.querySelector('.cursor-follower');

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';

    setTimeout(() => {
        follower.style.left = e.clientX + 'px';
        follower.style.top = e.clientY + 'px';
    }, 100);
});

// Hover effect on interactive elements
document.querySelectorAll('button, a').forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.classList.add('hover');
        follower.classList.add('hover');
    });
    el.addEventListener('mouseleave', () => {
        cursor.classList.remove('hover');
        follower.classList.remove('hover');
    });
});


const btn = document.getElementById("darkBtn");

btn.onclick = () => {
    document.body.classList.toggle("dark");
    btn.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
};


function openActivity(activityId) {
    const modal = document.getElementById(activityId + 'Modal');
    if (modal) {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }
}

function openGame(gameId) {
    const modal = document.getElementById(gameId + 'Modal');
    if (modal) {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        
        if (gameId === 'numberGuesser') {
            initNumberGuesser();
        } else if (gameId === 'memoryMatch') {
            initMemoryGame();
        } else if (gameId === 'typingTest') {
            initTypingTest();
        }
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
        
        
        if (window.typingTimer) {
            clearInterval(window.typingTimer);
            window.typingTimer = null;
        }
    }
}


document.addEventListener('DOMContentLoaded', function() {
    const demoAboutBtn = document.getElementById('demoAboutBtn');
    if (demoAboutBtn) {
        demoAboutBtn.addEventListener('click', function() {
            const demoInfo = document.getElementById('demoInfo');
            if (demoInfo) {
                if (demoInfo.style.display === 'none' || demoInfo.style.display === '') {
                    demoInfo.style.display = 'block';
                    this.textContent = 'SHOW LESS';
                } else {
                    demoInfo.style.display = 'none';
                    this.textContent = 'ABOUT ME';
                }
            }
        });
    }
});

function toggleDemoDarkMode() {
    const demoContainer = document.getElementById('demoDarkMode');
    const modeText = document.getElementById('demoModeText');
    
    if (demoContainer && modeText) {
        if (demoContainer.style.background === 'skyblue' || demoContainer.style.background === '') {
            demoContainer.style.background = '#2c3e50';
            demoContainer.style.color = 'white';
            modeText.textContent = 'Dark Mode';
        } else {
            demoContainer.style.background = 'skyblue';
            demoContainer.style.color = 'black';
            modeText.textContent = 'Light Mode';
        }
    }
}


function addDemoItem() {
    const input = document.getElementById('demoItemInput');
    const list = document.getElementById('demoGroceryList');
    
    if (input && list && input.value.trim() !== '') {
        const li = document.createElement('li');
        li.textContent = input.value;
        li.style.padding = '8px';
        li.style.background = '#f5f7fa';
        li.style.marginBottom = '5px';
        li.style.borderRadius = '5px';
        li.style.cursor = 'pointer';
        
        
        li.addEventListener('click', function() {
            this.remove();
        });
        
        list.appendChild(li);
        input.value = '';
    }
}

function highlightDemoItems() {
    const items = document.querySelectorAll('#demoGroceryList li');
    items.forEach(item => {
        if (item.style.background === 'yellow') {
            item.style.background = '#f5f7fa';
            item.style.color = 'inherit';
            item.style.fontWeight = 'normal';
        } else {
            item.style.background = 'yellow';
            item.style.color = 'blue';
            item.style.fontWeight = 'bold';
        }
    });
}

function removeDemoItems() {
    const list = document.getElementById('demoGroceryList');
    if (list) {
        list.innerHTML = '';
    }
}



let secretNumber, attempts, previousGuesses;

function initNumberGuesser() {
    secretNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 10;
    previousGuesses = [];
    
    const attemptsLeft = document.getElementById('attemptsLeft');
    const previousGuessesEl = document.getElementById('previousGuesses');
    const gameMessage = document.getElementById('gameMessage');
    const guessInput = document.getElementById('guessInput');
    
    if (attemptsLeft) attemptsLeft.textContent = attempts;
    if (previousGuessesEl) previousGuessesEl.textContent = '';
    if (gameMessage) {
        gameMessage.textContent = `I'm thinking of a number between 1 and 100. You have ${attempts} attempts!`;
        gameMessage.className = 'game-message info';
    }
    if (guessInput) {
        guessInput.value = '';
        guessInput.disabled = false;
        guessInput.focus();
    }
    
    console.log('Secret number (for testing):', secretNumber);
}

function checkGuess() {
    const guessInput = document.getElementById('guessInput');
    const guess = parseInt(guessInput.value);
    const messageEl = document.getElementById('gameMessage');
    const attemptsLeft = document.getElementById('attemptsLeft');
    const previousGuessesEl = document.getElementById('previousGuesses');
    
    if (!guessInput || !messageEl || !attemptsLeft || !previousGuessesEl) return;
    
    if (isNaN(guess) || guess < 1 || guess > 100) {
        messageEl.textContent = '❌ Please enter a valid number between 1 and 100.';
        messageEl.className = 'game-message error';
        guessInput.value = '';
        guessInput.focus();
        return;
    }
    
    previousGuesses.push(guess);
    previousGuessesEl.textContent = previousGuesses.join(', ');
    
    attempts--;
    attemptsLeft.textContent = attempts;
    
    if (guess === secretNumber) {
        
        messageEl.textContent = `🎉 CONGRATULATIONS! You guessed the number ${secretNumber} correctly! 🎉`;
        messageEl.className = 'game-message success';
        guessInput.disabled = true;
        
       
        const gameArea = document.querySelector('#numberGuesserModal .game-area');
        if (gameArea) {
            gameArea.style.background = 'linear-gradient(45deg, #4CAF50, #45a049)';
            gameArea.style.color = 'white';
            gameArea.style.padding = '20px';
            gameArea.style.borderRadius = '10px';
            gameArea.style.transition = 'all 0.5s ease';
        }
        
        setTimeout(() => {
            const playAgain = confirm(`🎊 YOU WON! 🎊\n\nThe secret number was ${secretNumber}.\nYou used ${10 - attempts} attempts.\n\nWould you like to play again?`);
            if (playAgain) {
                if (gameArea) {
                    gameArea.style.background = '';
                    gameArea.style.color = '';
                    gameArea.style.padding = '';
                    gameArea.style.borderRadius = '';
                }
                initNumberGuesser();
            }
        }, 1000);
        
    } else if (attempts === 0) {
       
        messageEl.textContent = `💀 GAME OVER! The number was ${secretNumber}. Better luck next time!`;
        messageEl.className = 'game-message error';
        guessInput.disabled = true;
        
        
        const gameArea = document.querySelector('#numberGuesserModal .game-area');
        if (gameArea) {
            gameArea.style.background = 'linear-gradient(45deg, #f44336, #d32f2f)';
            gameArea.style.color = 'white';
            gameArea.style.padding = '20px';
            gameArea.style.borderRadius = '10px';
            gameArea.style.transition = 'all 0.5s ease';
        }
        
        setTimeout(() => {
            const playAgain = confirm(`💀 GAME OVER! 💀\n\nThe secret number was ${secretNumber}.\n\nWould you like to try again?`);
            if (playAgain) {
                if (gameArea) {
                    gameArea.style.background = '';
                    gameArea.style.color = '';
                    gameArea.style.padding = '';
                    gameArea.style.borderRadius = '';
                }
                initNumberGuesser();
            }
        }, 1000);
        
    } else {
       
        const hint = guess < secretNumber ? '📈 Too low! Try a higher number.' : '📉 Too high! Try a lower number.';
        const distance = Math.abs(guess - secretNumber);
        let proximity = '';
        
        if (distance <= 5) proximity = '🔥 Very hot!';
        else if (distance <= 10) proximity = '☀️ Hot!';
        else if (distance <= 20) proximity = '🌤️ Warm';
        else if (distance <= 30) proximity = '❄️ Cold';
        else proximity = '🧊 Freezing!';
        
        messageEl.textContent = `${hint} ${proximity}\nYou have ${attempts} attempts left.`;
        messageEl.className = 'game-message info';
    }
    
    guessInput.value = '';
    guessInput.focus();
}


let flippedCards = [];
let matchedPairs = 0;
let canFlip = true;
let moves = 0;
let gameStarted = false;

function initMemoryGame() {
    const symbols = ['🍎', '🍌', '🍒', '🍇', '🍊', '🍓', '🍑', '🍍'];
    const cards = [...symbols, ...symbols];
    
    for (let i = cards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cards[i], cards[j]] = [cards[j], cards[i]];
    }
    
    const board = document.getElementById('memoryBoard');
    const matchesFound = document.getElementById('matchesFound');
    const memoryMessage = document.getElementById('memoryMessage');
    
    if (!board) return;
    
    board.innerHTML = '';
    
    cards.forEach((symbol, index) => {
        const card = document.createElement('div');
        card.className = 'memory-card';
        card.dataset.symbol = symbol;
        card.dataset.index = index;
        card.innerHTML = `
            <div class="front">?</div>
            <div class="back">${symbol}</div>
        `;
        card.addEventListener('click', flipCard);
        board.appendChild(card);
    });
    
    flippedCards = [];
    matchedPairs = 0;
    moves = 0;
    canFlip = true;
    gameStarted = false;
    
    if (matchesFound) matchesFound.textContent = matchedPairs;
    if (memoryMessage) {
        memoryMessage.textContent = 'Click on cards to start! Find all 8 pairs.';
        memoryMessage.className = 'game-message info';
    }
    
   
    board.style.background = '';
    board.style.transition = '';
}

function flipCard() {
    if (!canFlip || this.classList.contains('flipped') || this.classList.contains('matched')) {
        return;
    }
    
    if (!gameStarted) {
        gameStarted = true;
        const memoryMessage = document.getElementById('memoryMessage');
        if (memoryMessage) {
            memoryMessage.textContent = `Matches found: ${matchedPairs}/8 | Moves: ${moves}`;
        }
    }
    
    this.classList.add('flipped');
    flippedCards.push(this);
    
    if (flippedCards.length === 2) {
        moves++;
        canFlip = false;
        const memoryMessage = document.getElementById('memoryMessage');
        if (memoryMessage) {
            memoryMessage.textContent = `Matches found: ${matchedPairs}/8 | Moves: ${moves}`;
        }
        setTimeout(checkMatch, 800);
    }
}

function checkMatch() {
    const [card1, card2] = flippedCards;
    const matchesFound = document.getElementById('matchesFound');
    const memoryMessage = document.getElementById('memoryMessage');
    const board = document.getElementById('memoryBoard');
    
    if (card1.dataset.symbol === card2.dataset.symbol) {
       
        card1.classList.add('matched');
        card2.classList.add('matched');
        matchedPairs++;
        
        if (matchesFound) matchesFound.textContent = matchedPairs;
        if (memoryMessage) {
            memoryMessage.textContent = `✅ Match found! ${matchedPairs}/8 | Moves: ${moves}`;
            memoryMessage.className = 'game-message success';
        }
        
        if (matchedPairs === 8) {
           
            if (memoryMessage) {
                memoryMessage.textContent = `🎉 CONGRATULATIONS! You won in ${moves} moves! 🎉`;
                memoryMessage.className = 'game-message success';
            }
            if (board) {
                board.style.background = 'linear-gradient(45deg, #4CAF50, #45a049)';
                board.style.transition = 'background 1s ease';
                board.style.padding = '10px';
                board.style.borderRadius = '10px';
            }
            
            setTimeout(() => {
                const playAgain = confirm(`🏆 MEMORY MASTER! 🏆\n\nYou completed the game in ${moves} moves!\n\nWould you like to play again?`);
                if (playAgain) {
                    initMemoryGame();
                }
            }, 1000);
        } else {
            if (memoryMessage) {
                memoryMessage.textContent = `Matches found: ${matchedPairs}/8 | Moves: ${moves}`;
                memoryMessage.className = 'game-message info';
            }
        }
    } else {
      
        card1.classList.remove('flipped');
        card2.classList.remove('flipped');
        if (memoryMessage) {
            memoryMessage.textContent = `❌ No match! ${matchedPairs}/8 | Moves: ${moves}`;
            memoryMessage.className = 'game-message error';
        }
    }
    
    flippedCards = [];
    canFlip = true;
}

function resetMemoryGame() {
    initMemoryGame();
}


let startTime, typingTimer;
let testStarted = false;
let originalText = "The quick brown fox jumps over the lazy dog. Programming is fun and challenging at the same time. Practice makes perfect when it comes to typing skills.";

function initTypingTest() {
    const typingInput = document.getElementById('typingInput');
    const typingTime = document.getElementById('typingTime');
    const typingAccuracy = document.getElementById('typingAccuracy');
    const typingWPM = document.getElementById('typingWPM');
    const typingText = document.getElementById('typingText');
    
    if (typingInput) typingInput.value = '';
    if (typingTime) typingTime.textContent = '0';
    if (typingAccuracy) typingAccuracy.textContent = '0%';
    if (typingWPM) typingWPM.textContent = '0';
    if (typingInput) typingInput.disabled = false;
    
    testStarted = false;
    
  
    if (typingText) {
        typingText.style.background = '';
        typingText.style.color = '';
    }
    if (typingInput) typingInput.style.background = '';
    
    if (typingTimer) {
        clearInterval(typingTimer);
        typingTimer = null;
    }
}

function startTypingTest() {
    const typingInput = document.getElementById('typingInput');
    const typingText = document.getElementById('typingText');
    
    if (!typingInput || !typingText) return;
    
    typingInput.value = '';
    typingInput.disabled = false;
    typingInput.focus();
    
    startTime = new Date();
    testStarted = true;
    typingTimer = setInterval(updateTypingStats, 100);
    
    typingText.style.background = '#e8f5e8';
    typingInput.style.background = '#fffde7';
}

function updateTypingStats() {
    if (!testStarted) return;
    
    const currentTime = new Date();
    const elapsedTime = Math.floor((currentTime - startTime) / 1000);
    const typingTime = document.getElementById('typingTime');
    const typingAccuracy = document.getElementById('typingAccuracy');
    const typingWPM = document.getElementById('typingWPM');
    const typingInput = document.getElementById('typingInput');
    
    if (!typingTime || !typingAccuracy || !typingWPM || !typingInput) return;
    
    typingTime.textContent = elapsedTime;
    
    const typedText = typingInput.value;
    
    let correctChars = 0;
    for (let i = 0; i < typedText.length; i++) {
        if (typedText[i] === originalText[i]) {
            correctChars++;
        }
    }
    
    const accuracy = typedText.length > 0 ? Math.floor((correctChars / typedText.length) * 100) : 0;
    typingAccuracy.textContent = accuracy + '%';
    
  
    const words = typedText.trim().split(/\s+/).length;
    const minutes = elapsedTime / 60;
    const wpm = minutes > 0 ? Math.floor(words / minutes) : 0;
    typingWPM.textContent = wpm;
}

function checkTypingCompletion() {
    const typedText = document.getElementById('typingInput').value;
    const typingText = document.getElementById('typingText');
    
    if (typedText.length === originalText.length) {

        clearInterval(typingTimer);
        const typingInput = document.getElementById('typingInput');
        if (typingInput) typingInput.disabled = true;
        testStarted = false;
        
        const time = document.getElementById('typingTime').textContent;
        const accuracy = document.getElementById('typingAccuracy').textContent;
        const wpm = document.getElementById('typingWPM').textContent;
        
       
        let performance = '';
        let wpmNum = parseInt(wpm);
        let accuracyNum = parseInt(accuracy);
        
        if (wpmNum > 50 && accuracyNum > 90) performance = '🏆 TYPING MASTER!';
        else if (wpmNum > 30 && accuracyNum > 80) performance = '⭐ GREAT JOB!';
        else if (wpmNum > 20 && accuracyNum > 70) performance = '👍 GOOD WORK!';
        else performance = '💪 KEEP PRACTICING!';
        
       
        if (typingText) {
            typingText.style.background = 'linear-gradient(45deg, #4CAF50, #45a049)';
            typingText.style.color = 'white';
            typingText.style.padding = '20px';
            typingText.style.borderRadius = '10px';
            typingText.style.transition = 'all 0.5s ease';
        }
        
        setTimeout(() => {
            const playAgain = confirm(
                `${performance}\n\n` +
                `⏱️ Time: ${time} seconds\n` +
                `🎯 Accuracy: ${accuracy}\n` +
                `🚀 Speed: ${wpm} WPM\n\n` +
                `Would you like to try again?`
            );
            
            if (playAgain) {
                initTypingTest();
            }
        }, 500);
    }
}

document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            
            const submitBtn = this.querySelector('.submit-btn');
            if (submitBtn) {
                const originalText = submitBtn.textContent;
                submitBtn.innerHTML = '<div class="loading"></div> Sending...';
                submitBtn.disabled = true;
                
                
                setTimeout(() => {
                    alert('✅ Thank you for your message! I will get back to you soon.');
                    this.reset();
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                }, 1500);
            }
        });
    }
});


document.addEventListener('DOMContentLoaded', function() {
    const scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.className = 'scroll-to-top';
    scrollToTopBtn.innerHTML = '↑';
    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    document.body.appendChild(scrollToTopBtn);

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollToTopBtn.classList.add('show');
        } else {
            scrollToTopBtn.classList.remove('show');
        }
    });
});


window.onclick = function(event) {
    const modals = document.getElementsByClassName('modal');
    for (let modal of modals) {
        if (event.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
            
            
            if (window.typingTimer) {
                clearInterval(window.typingTimer);
                window.typingTimer = null;
            }
        }
    }
}
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        const modals = document.getElementsByClassName('modal');
        for (let modal of modals) {
            if (modal.style.display === 'flex') {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
                
                
                if (window.typingTimer) {
                    clearInterval(window.typingTimer);
                    window.typingTimer = null;
                }
            }
        }
    }
});


document.addEventListener('DOMContentLoaded', function() {
  
    const guessInput = document.getElementById('guessInput');
    if (guessInput) {
        guessInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                checkGuess();
            }
        });
    }
    
   
    const typingInput = document.getElementById('typingInput');
    if (typingInput) {
        typingInput.addEventListener('input', checkTypingCompletion);
    }
    
  
    initNumberGuesser();
    initMemoryGame();
    initTypingTest();
    
  
    const skillBars = document.querySelectorAll('.skill-progress');
    skillBars.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0';
        setTimeout(() => {
            bar.style.width = width;
        }, 500);
    });
    
    console.log('🎮 All games are fully functional! Try them out!');
});