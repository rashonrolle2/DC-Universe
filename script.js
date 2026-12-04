
const questions = [
    {
        question: "What planet is Superman originally from?",
        options: ["Krypton", "Jupiter", "New York"],
        answer: "Krypton"
    },
    {
        question: "What is the name of Batman's butler?",
        options: ["John", "Alfred", "Harvey"],
        answer: "Alfred"
    },
    {
        question: "What is Wonder Woman's primary weapon?",
        options: ["Staff", "Lasso", "Sword"],
        answer: "Lasso"
    },
    {
        question: "What is the name of the group that includes Batman, Superman, and Wonder Woman?",
        options: ["Justice League", "Teen Titans", "League of Villains"],
        answer: "Justice League"
    }
];

const quizContainer = document.querySelector("#questions");
const button = document.querySelector("#submit");
const result = document.querySelector("#results");

// This will show the questions and answers.
function displayQuestions() {
    for (let i = 0; i < questions.length; i++) {
        const fieldset = document.createElement("fieldset");
        const legend = document.createElement("legend");
        legend.textContent = questions[i].question;

        fieldset.appendChild(legend);

        for (let j = 0; j < questions[i].options.length; j++) {
            const label = document.createElement("label");
            const input = document.createElement("input");

            input.type = "radio";
            input.name = "question" + i;
            input.value = questions[i].options[j];

            label.appendChild(input);
            label.appendChild(document.createTextNode(questions[i].options[j]));

            fieldset.appendChild(label);
            fieldset.appendChild(document.createElement("br"));
        }
        quizContainer.appendChild(fieldset);
    }
}

// This function calculates the score of the quiz.
function answerCheck() {
    let score = 0;

    for (let i = 0; i < questions.length; i++) {
        const answerSelect = document.querySelector(
            'input[name="question' + i + '"]:checked'
        );

        if (
            answerSelect !== null &&
            answerSelect.value === questions[i].answer
        ) {
            score++;
        }
    }

    if (score === questions.length) {
        result.textContent = "You received a perfect score! You're officially a true DC fan! Your score was " + score + " out of " + questions.length + ".";
    } else {
        result.textContent = "Your score was " + score + " out of " + questions.length + ". Continue to learn more about DC heroes!";
    }
}

// This will load the questions on the page.
displayQuestions();

// This checks the answers once the button is clicked.
button.addEventListener("click", answerCheck);
