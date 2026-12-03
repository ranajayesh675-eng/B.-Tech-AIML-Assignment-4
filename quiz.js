const quizQuestions = [
    {
        question: "What is the capital of France?",
        answer: "Paris"
    },
    {
        question: "Which planet is known as the Red Planet?",
        answer: "Mars"
    },
    {
        question: "What is 5 + 7?",
        answer: "12"
    },
    {
        question: "Who is the President of Russia?",
        answer: "Vladimir Putin"
    },
    {
        question: "Which language is used for web development?",
        answer: "JavaScript"
    }
];


function runQuiz() {

    
    let score = 0;

    
    for (let i = 0; i < quizQuestions.length; i++) {

        
        let userAnswer = prompt(quizQuestions[i].question);

        
        userAnswer = (userAnswer || "").toLowerCase().trim();

        
        if (userAnswer === quizQuestions[i].answer.toLowerCase().trim()) {

            
            score++;

            
            alert("Correct! Well done.");

        } else {

            
            alert(
                "Wrong answer!\nThe correct answer is: " +
                quizQuestions[i].answer
            );
        }
    }


    alert(
        "Quiz Over!\nYour final score is " +
        score + " out of " + quizQuestions.length
    );

    
    console.log("Quiz Completed!");
    console.log("Your Final Score: " + score + "/" + quizQuestions.length);
}


runQuiz();