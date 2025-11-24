// Predefined quiz questions
const quizQuestions = [
    { question: "What is the capital of India?", answer: "delhi" },
    { question: "Which planet is known as the Red Planet?", answer: "mars" },
    { question: "What is the largest mammal on Earth?", answer: "blue whale" },
    { question: "Who is known as the father of computers?", answer: "charles babbage" },
    { question: "What is the square root of 64?", answer: "8" }
];

// Function to run the quiz
function runQuiz() {
    let score = 0;

    for (let i = 0; i < quizQuestions.length; i++) {
        let userAnswer = prompt(quizQuestions[i].question);

        // If user cancels prompt
        if (userAnswer === null) {
            alert("Quiz cancelled!");
            return;
        }

        userAnswer = userAnswer.toLowerCase().trim();

        if (userAnswer === quizQuestions[i].answer) {
            score++;
            alert("Correct! 🎉");
        } else {
            alert(`Wrong ❌ The correct answer is: ${quizQuestions[i].answer}`);
        }
    }

    alert(`Quiz Completed! ⭐\nYour Score: ${score} / ${quizQuestions.length}`);
}

// Run the quiz
runQuiz();