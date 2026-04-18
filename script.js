// Массив вопросов: эмодзи → правильный ответ
const questions = [
    { emoji: "🍕🍝🗻", correct: "Италия", options: ["Франция", "Италия", "Испания", "Греция"] },
    { emoji: "🏯🍣🗻", correct: "Япония", options: ["Китай", "Корея", "Япония", "Таиланд"] },
    { emoji: "🏔️🐄🧀", correct: "Швейцария", options: ["Австрия", "Швейцария", "Германия", "Норвегия"] },
    { emoji: "🦘🏄‍♂️🐨", correct: "Австралия", options: ["Новая Зеландия", "Австралия", "Индонезия", "ЮАР"] },
    { emoji: "🌯💃🌵", correct: "Мексика", options: ["Испания", "Мексика", "Аргентина", "США"] },
    { emoji: "🥖🗼🐸", correct: "Франция", options: ["Франция", "Бельгия", "Канада", "Швейцария"] },
    { emoji: "🦅🗽🍔", correct: "США", options: ["Канада", "США", "Англия", "Мексика"] }
];

let currentIndex = 0;      // текущий вопрос (0,1,2...)
let score = 0;             // количество правильных ответов
let answered = false;      // отвечено ли на текущий вопрос

const emojiDisplay = document.getElementById("emojiDisplay");
const optionsContainer = document.getElementById("optionsContainer");
const nextBtn = document.getElementById("nextBtn");
const restartBtn = document.getElementById("restartBtn");
const currentQuestionSpan = document.getElementById("currentQuestion");
const totalQuestionsSpan = document.getElementById("totalQuestions");
const scoreSpan = document.getElementById("scoreValue");
const resultDiv = document.getElementById("resultMessage");

totalQuestionsSpan.textContent = questions.length;

function loadQuestion() {
    // Сбрасываем флаг ответа
    answered = false;
    
    // Показываем эмодзи текущего вопроса
    emojiDisplay.textContent = questions[currentIndex].emoji;
    
    // Получаем массив вариантов для текущего вопроса
    const opts = questions[currentIndex].options;
    
    // Очищаем старые кнопки
    optionsContainer.innerHTML = "";
    
    // Создаём кнопки вариантов ответа
    opts.forEach(opt => {
        const btn = document.createElement("button");
        btn.textContent = opt;
        btn.classList.add("option-btn");
        btn.onclick = () => checkAnswer(opt, btn);
        optionsContainer.appendChild(btn);
    });
    
    // Обновляем номер вопроса
    currentQuestionSpan.textContent = currentIndex + 1;
    
    // Прячем кнопку "Следующий" (пока не ответили)
    nextBtn.style.display = "none";
    restartBtn.style.display = "none";
    resultDiv.innerHTML = "";
}

function checkAnswer(selected, btnElement) {
    if (answered) return; // уже ответили на этот вопрос
    
    const correctAnswer = questions[currentIndex].correct;
    const allBtns = document.querySelectorAll(".option-btn");
    
    if (selected === correctAnswer) {
        // Правильно
        score++;
        scoreSpan.textContent = score;
        resultDiv.innerHTML = "✅ Правильно! Молодец!";
        btnElement.style.backgroundColor = "#4caf50"; // зелёный
    } else {
        // Неправильно
        resultDiv.innerHTML = `❌ Неправильно! Правильный ответ: ${correctAnswer}`;
        btnElement.style.backgroundColor = "#f44336"; // красный
        
        // Найти и подсветить зелёным правильный ответ
        allBtns.forEach(btn => {
            if (btn.textContent === correctAnswer) {
                btn.style.backgroundColor = "#4caf50";
            }
        });
    }
    
    answered = true;
    
    // Блокируем все кнопки (отключаем повторный клик)
    allBtns.forEach(btn => {
        btn.disabled = true;
    });
    
    // Показываем кнопку "Следующий"
    nextBtn.style.display = "block";
}

function nextQuestion() {
    if (!answered) return; // сначала нужно ответить
    
    currentIndex++;
    
    if (currentIndex < questions.length) {
        loadQuestion();
    } else {
        // Игра закончена
        showFinalResult();
    }
}

function showFinalResult() {
    // Скрываем игровые элементы
    emojiDisplay.style.display = "none";
    optionsContainer.style.display = "none";
    nextBtn.style.display = "none";
    document.querySelector(".progress").style.display = "none";
    
    // Показываем результат
    const percent = (score / questions.length) * 100;
    let message = "";
    if (percent === 100) message = "🌟 Идеально! Ты географ-эксперт! 🌟";
    else if (percent >= 70) message = "🎉 Отлично! Ты хорошо знаешь страны! 🎉";
    else if (percent >= 40) message = "📚 Неплохо, но можно подучить географию! 📚";
    else message = "🌏 Ничего страшного! Сыграй ещё раз и запомни эмодзи! 🌏";
    
    resultDiv.innerHTML = `<h2>Игра окончена!</h2>
                           <p>Твой счёт: ${score} из ${questions.length}</p>
                           <p>${message}</p>`;
    restartBtn.style.display = "block";
}

function restartGame() {
    currentIndex = 0;
    score = 0;
    scoreSpan.textContent = "0";
    answered = false;
    
    // Показываем скрытые элементы
    emojiDisplay.style.display = "block";
    optionsContainer.style.display = "flex";
    document.querySelector(".progress").style.display = "block";
    
    loadQuestion();
}

nextBtn.onclick = nextQuestion;
restartBtn.onclick = restartGame;

// Запускаем первый вопрос
loadQuestion();