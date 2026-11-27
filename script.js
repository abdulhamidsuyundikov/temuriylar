// MOBIL MENYU

const menuBtn = document.querySelector(".menu-btn");
const navbar = document.querySelector(".navbar");

menuBtn.addEventListener("click", function () {
    navbar.classList.toggle("open");
});

document.querySelectorAll(".navbar a").forEach(function (link) {
    link.addEventListener("click", function () {
        navbar.classList.remove("open");
    });
});


// SCROLL ANIMATSIYASI

const animatedElements = document.querySelectorAll(
    ".section-label, .intro-grid, .number-card, .temur-photo, " +
    ".temur-info, .battle-card, .ruler-card, .heritage-card, " +
    ".timeline-item, .quiz-box, .final-section h2"
);

animatedElements.forEach(function (element) {
    element.classList.add("reveal");
});

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

animatedElements.forEach(function (element) {
    observer.observe(element);
});


// RAQAMLAR ANIMATSIYASI

const numberObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;

        const element = entry.target;
        const target = Number(element.dataset.count);

        let start = 0;
        const duration = 1600;
        const startTime = performance.now();

        function animate(time) {
            const progress = Math.min(
                (time - startTime) / duration,
                1
            );

            const eased = 1 - Math.pow(1 - progress, 3);

            start = Math.floor(target * eased);

            element.textContent = start;

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        }

        requestAnimationFrame(animate);
        numberObserver.unobserve(element);
    });
}, {
    threshold: 0.5
});

document.querySelectorAll("[data-count]").forEach(function (number) {
    numberObserver.observe(number);
});


// TARIXIY VIKTORINA

const questions = [
    {
        question: "Temuriylar davlatining poytaxti qaysi shahar edi?",
        answers: ["Buxoro", "Samarqand", "Toshkent", "Hirot"],
        correct: 1,
        explanation: "To‘g‘ri! Samarqand Amir Temur davlatining poytaxti edi."
    },

    {
        question: "Amir Temur qaysi yilda tug‘ilgan?",
        answers: ["1336-yil", "1370-yil", "1402-yil", "1405-yil"],
        correct: 0,
        explanation: "To‘g‘ri! Amir Temur 1336-yil 9-aprelda tug‘ilgan."
    },

    {
        question: "Anqara jangida Amir Temur kimni mag‘lub etgan?",
        answers: ["To‘xtamish", "Shohrux", "Boyazid I", "Ulug‘bek"],
        correct: 2,
        explanation: "To‘g‘ri! 1402-yilda Boyazid I qo‘shini mag‘lub bo‘lgan."
    },

    {
        question: "Qaysi Temuriy hukmdor astronom bo‘lgan?",
        answers: ["Shohrux Mirzo", "Mirzo Ulug‘bek", "Husayn Boyqaro", "Umarshayx"],
        correct: 1,
        explanation: "To‘g‘ri! Ulug‘bek astronomiya rivojiga katta hissa qo‘shgan."
    },

    {
        question: "Amir Temur qayerda dafn etilgan?",
        answers: ["Registon", "Bibixonim", "Go‘ri Amir", "Oqsaroy"],
        correct: 2,
        explanation: "To‘g‘ri! Amir Temur Samarqanddagi Go‘ri Amir maqbarasiga dafn etilgan."
    }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const questionTitle = document.getElementById("question");
const answersBox = document.getElementById("answers");
const resultText = document.getElementById("result");
const nextButton = document.getElementById("next");

function showQuestion() {
    answered = false;

    const item = questions[currentQuestion];

    questionTitle.textContent = item.question;

    answersBox.innerHTML = "";

    resultText.textContent = "Javobingizni tanlang!";

    nextButton.disabled = true;

    nextButton.textContent =
        currentQuestion === questions.length - 1
            ? "NATIJANI KO‘RISH →"
            : "KEYINGI SAVOL →";

    item.answers.forEach(function (answer, index) {
        const button = document.createElement("button");

        button.className = "answer";
        button.textContent = answer;

        button.addEventListener("click", function () {
            checkAnswer(index);
        });

        answersBox.appendChild(button);
    });
}


function checkAnswer(selectedIndex) {
    if (answered) return;

    answered = true;

    const item = questions[currentQuestion];
    const buttons = document.querySelectorAll(".answer");

    buttons.forEach(function (button, index) {
        button.disabled = true;

        if (index === item.correct) {
            button.classList.add("correct");
        }

        if (index === selectedIndex && selectedIndex !== item.correct) {
            button.classList.add("wrong");
        }
    });

    if (selectedIndex === item.correct) {
        score++;
        resultText.textContent = "✓ " + item.explanation;
    } else {
        resultText.textContent = "✗ " + item.explanation;
    }

    nextButton.disabled = false;
}


// KEYINGI SAVOL

nextButton.addEventListener("click", function () {
    if (!answered) return;

    if (currentQuestion < questions.length - 1) {
        currentQuestion++;
        showQuestion();
    } else {
        showResult();
    }
});


// YAKUNIY NATIJA

function showResult() {
    questionTitle.textContent =
        "Viktorina yakunlandi!";

    answersBox.innerHTML = "";

    resultText.textContent =
        "Siz " + questions.length + " ta savoldan " +
        score + " tasiga to‘g‘ri javob berdingiz!";

    nextButton.textContent = "QAYTA BOSHLASH ↻";

    nextButton.disabled = false;

    nextButton.onclick = function () {
        currentQuestion = 0;
        score = 0;

        nextButton.onclick = null;

        showQuestion();
    };
}


// VIKTORINANI BOSHLASH

showQuestion();