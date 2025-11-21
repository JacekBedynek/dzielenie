document.addEventListener("DOMContentLoaded", function() {
    const questionElement = document.getElementById("question");
    const answerInput = document.getElementById("answer");
    const submitButton = document.getElementById("submit");
    const resultElement = document.getElementById("result");
    const questionLimitInput = document.getElementById("questionLimit");
    const setQuestionLimitButton = document.getElementById("setQuestionLimit");
    const correctCountElement = document.getElementById("correctCount");
    const incorrectCountElement = document.getElementById("incorrectCount");

    let num1, num2, correctAnswer;
    let correctCount = 0;
    let incorrectCount = 0;
    let questionLimit = Infinity;
    let questionCount = 0;

    function updateScore() {
        correctCountElement.textContent = correctCount;
        incorrectCountElement.textContent = incorrectCount;
    }

    function generateQuestion() {
        if (questionCount >= questionLimit) {
            questionElement.textContent = "Koniec quizu!";
            answerInput.style.display = "none";
            submitButton.style.display = "none";
            return;
        }

        // generujemy dzielenie bez reszty do 100
        // generujemy dzielenie tylko z liczb z tabliczki mnożenia (1–10)
        let a, b;
        do {
            a = Math.floor(Math.random() * 10) + 1; // 1–10
            b = Math.floor(Math.random() * 10) + 1; // 1–10
            num1 = a * b; // liczba z tabliczki mnożenia
            num2 = b;
            correctAnswer = a;
        } while (num1 > 100); // maksymalna liczba dzielona = 100

        questionElement.textContent = `Ile to: ${num1} ÷ ${num2}`;
        answerInput.value = "";
        resultElement.textContent = "";
        questionCount++;
    }

    submitButton.addEventListener("click", function() {
        const userAnswer = parseInt(answerInput.value);
        if (!isNaN(userAnswer)) {
            if (userAnswer === correctAnswer) {
                resultElement.textContent = "Brawo! Poprawna odpowiedź.";
                resultElement.style.color = "green";
                correctCount++;
            } else {
                resultElement.textContent = `Błędna odpowiedź! Poprawna to ${correctAnswer}.`;
                resultElement.style.color = "red";
                incorrectCount++;
            }
            updateScore();
            setTimeout(generateQuestion, 1500);
        } else {
            resultElement.textContent = "Proszę wpisać liczbę.";
            resultElement.style.color = "red";
        }
    });

    setQuestionLimitButton.addEventListener("click", function() {
        const userQuestionLimit = parseInt(questionLimitInput.value);
        if (!isNaN(userQuestionLimit) && userQuestionLimit > 0) {
            questionLimit = userQuestionLimit;
            questionCount = 0;
            correctCount = 0;
            incorrectCount = 0;
            updateScore();
            answerInput.style.display = "inline";
            submitButton.style.display = "inline";
            generateQuestion();
        }
    });

    updateScore();
    generateQuestion();
});
