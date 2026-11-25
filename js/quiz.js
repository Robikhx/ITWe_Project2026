const quizForm = document.getElementById("quizForm");
const resultSection = document.getElementById("resultSection");
const scoreValue = document.getElementById("scoreValue");
const resultMessage = document.getElementById("resultMessage");
const leaderboardOptIn = document.getElementById("leaderboardOptIn");
const nicknameInput = document.getElementById("nickname");
const leaderboardSection = document.getElementById("leaderboardSection");
const leaderboardList = document.getElementById("leaderboardList");
const submitButton = quizForm.querySelector('button[type="submit"]');

const correctAnswers = [
    {
        value: "1538-11-17",
        explanation: "The History page gives 17 November 1538 as Caracal's first documented royal charter."
    },
    {
        value: "Radu Paisie",
        explanation: "The charter was issued by Wallachian ruler Radu Paisie."
    },
    {
        value: "1901",
        explanation: "The Caracal National Theatre was inaugurated in 1901."
    },
    {
        value: "Hora de la Caracal",
        explanation: "The Culture page features an audio recording called Hora de la Caracal."
    },
    {
        value: "Virgil Carianopol",
        explanation: "The Municipal Library is named after poet Virgil Carianopol."
    },
    {
        value: "27,403",
        explanation: "The 2021 census row lists a total population of 27,403."
    },
    {
        value: "38%",
        explanation: "The civic indicators show urban green-space coverage of 38%."
    },
    {
        value: "Every 20 minutes",
        explanation: "Local Bus Line 1 is listed with a frequency of every 20 minutes."
    },
    {
        value: "Reșca (Castra Romula Ruins)",
        explanation: "The Heritage Route connects the Central Bus Terminal with Reșca and the Castra Romula ruins."
    },
    {
        value: "Strada Învierii",
        explanation: "The Wonders page places the cemetery on Strada Învierii, or Resurrection Street."
    },
    {
        value: "Strada Libertății",
        explanation: "The former detention facility is associated with Strada Libertății, or Liberty Street."
    },
    {
        value: "IIII",
        explanation: "The railway clock is presented with IIII, the traditional watchmaker's four."
    }
];

const leaderboardEntries = [];

quizForm.addEventListener("submit", function(event) {
    event.preventDefault();

    /* Do not add the same attempt to the leaderboard more than once. */
    if (submitButton.disabled) {
        return;
    }

    let score = 0;

    for (let i = 0; i < correctAnswers.length; i++) {
        const questionName = "q" + (i + 1);
        const selectedAnswer = quizForm.querySelector('input[name="' + questionName + '"]:checked');
        const answerOptions = quizForm.querySelectorAll('input[name="' + questionName + '"]');
        const feedback = document.getElementById("feedback" + (i + 1));
        const correctAnswer = correctAnswers[i].value;

        /* Highlight every correct option in green and the selected wrong option in red. */
        for (let j = 0; j < answerOptions.length; j++) {
            const option = answerOptions[j];
            const optionLabel = option.parentElement;

            if (option.value === correctAnswer) {
                optionLabel.className = "answer-option answer-correct";
            } else if (option.checked) {
                optionLabel.className = "answer-option answer-incorrect";
            }

            option.disabled = true;
        }

        if (selectedAnswer !== null && selectedAnswer.value === correctAnswer) {
            score++;
            feedback.textContent = "Correct! " + correctAnswers[i].explanation;
            feedback.className = "question-feedback correct";
        } else {
            feedback.textContent = "Incorrect. The correct answer is " + correctAnswer + ". " + correctAnswers[i].explanation;
            feedback.className = "question-feedback incorrect";
        }
    }

    scoreValue.textContent = score + " / " + correctAnswers.length;

    if (score === correctAnswers.length) {
        resultMessage.textContent = "Perfect score! You know Caracal inside out.";
    } else if (score >= 9) {
        resultMessage.textContent = "Excellent result! You know the city very well.";
    } else if (score >= 6) {
        resultMessage.textContent = "Good work! There are still a few more things to discover.";
    } else {
        resultMessage.textContent = "A good reason to explore the other pages and try again.";
    }

    resultSection.hidden = false;
    submitButton.disabled = true;

    if (leaderboardOptIn.checked) {
        let playerName = nicknameInput.value.trim();

        if (playerName === "") {
            playerName = "Guest";
        }

        leaderboardEntries.push({
            name: playerName,
            score: score
        });

        /* Sort the entries by score using loops and a temporary object. */
        for (let i = 0; i < leaderboardEntries.length; i++) {
            for (let j = i + 1; j < leaderboardEntries.length; j++) {
                if (leaderboardEntries[j].score > leaderboardEntries[i].score) {
                    const temporaryEntry = leaderboardEntries[i];
                    leaderboardEntries[i] = leaderboardEntries[j];
                    leaderboardEntries[j] = temporaryEntry;
                }
            }
        }

        /* Remove the previous list before displaying the updated ranking. */
        leaderboardList.innerHTML = "";

        for (let i = 0; i < leaderboardEntries.length && i < 5; i++) {
            const listItem = document.createElement("li");
            listItem.textContent = leaderboardEntries[i].name + " - " + leaderboardEntries[i].score + "/" + correctAnswers.length;
            leaderboardList.appendChild(listItem);
        }

        leaderboardSection.hidden = false;
    }
});

quizForm.addEventListener("reset", function() {
    resultSection.hidden = true;
    leaderboardSection.hidden = true;
    leaderboardEntries.length = 0;

    leaderboardList.innerHTML = "";

    submitButton.disabled = false;

    for (let i = 1; i <= correctAnswers.length; i++) {
        const feedback = document.getElementById("feedback" + i);
        const answerOptions = quizForm.querySelectorAll('input[name="q' + i + '"]');
        feedback.textContent = "";
        feedback.className = "question-feedback";

        for (let j = 0; j < answerOptions.length; j++) {
            answerOptions[j].disabled = false;
            answerOptions[j].parentElement.className = "answer-option";
        }
    }
});
