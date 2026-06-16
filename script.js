const interviewData = {
    "Frontend Developer": [
        {
            question: "What is the difference between let, const and var?",
            answer: "var is function-scoped, while let and const are block-scoped. const cannot be reassigned."
        },
        {
            question: "What is event delegation?",
            answer: "It is a technique where a parent element handles events for child elements using event bubbling."
        },
        {
            question: "Explain the DOM.",
            answer: "DOM stands for Document Object Model. It represents HTML as a tree structure."
        },
        {
            question: "What is CSS Flexbox?",
            answer: "Flexbox is a layout model used to align and distribute space among items."
        },
        {
            question: "What is responsive design?",
            answer: "Responsive design ensures websites work on all screen sizes."
        },
        {
            question: "What is the difference between == and ===?",
            answer: "== compares values with type conversion, while === compares both value and type."
        },
        {
            question: "What is localStorage?",
            answer: "localStorage stores data in the browser without expiration."
        },
        {
            question: "What is semantic HTML?",
            answer: "Semantic HTML uses meaningful tags like header, article, and footer."
        },
        {
            question: "What is the box model?",
            answer: "It consists of content, padding, border, and margin."
        },
        {
            question: "What is an API?",
            answer: "API allows communication between different software applications."
        }
    ],

    "Python Developer": [
        {
            question: "What are Python lists?",
            answer: "Lists are ordered, mutable collections."
        },
        {
            question: "What is a dictionary in Python?",
            answer: "A dictionary stores key-value pairs."
        },
        {
            question: "What is list comprehension?",
            answer: "It provides a concise way to create lists."
        },
        {
            question: "Explain Python decorators.",
            answer: "Decorators modify the behavior of functions."
        },
        {
            question: "What is PEP 8?",
            answer: "PEP 8 is Python's style guide."
        },
        {
            question: "What is exception handling?",
            answer: "It handles runtime errors using try and except."
        },
        {
            question: "Difference between tuple and list?",
            answer: "Lists are mutable, tuples are immutable."
        },
        {
            question: "What is a lambda function?",
            answer: "An anonymous function defined using lambda."
        },
        {
            question: "What is virtual environment?",
            answer: "It isolates project dependencies."
        },
        {
            question: "What is recursion?",
            answer: "A function calling itself."
        }
    ],

    "Data Analyst": [
        {
            question: "What is data cleaning?",
            answer: "It involves fixing or removing incorrect data."
        },
        {
            question: "What is Excel VLOOKUP?",
            answer: "It searches for a value vertically in a table."
        },
        {
            question: "What is SQL?",
            answer: "SQL is used to manage relational databases."
        },
        {
            question: "What is normalization?",
            answer: "It reduces redundancy in databases."
        },
        {
            question: "What is a KPI?",
            answer: "Key Performance Indicator used to measure performance."
        },
        {
            question: "Difference between INNER and LEFT JOIN?",
            answer: "INNER JOIN returns matching rows; LEFT JOIN returns all rows from the left table."
        },
        {
            question: "What is Power BI?",
            answer: "A business analytics and visualization tool."
        },
        {
            question: "What is data visualization?",
            answer: "Representing data using charts and graphs."
        },
        {
            question: "What is ETL?",
            answer: "Extract, Transform, Load process."
        },
        {
            question: "What is a primary key?",
            answer: "A column that uniquely identifies records."
        }
    ]
};

const generateBtn = document.getElementById("generateBtn");
const questionsContainer = document.getElementById("questionsContainer");
const searchInput = document.getElementById("searchInput");

const totalStat = document.getElementById("totalStat");
const completedStat = document.getElementById("completedStat");
const remainingStat = document.getElementById("remainingStat");
const progressText = document.getElementById("progressText");

let currentQuestions = [];

generateBtn.addEventListener("click", generateQuestions);

function generateQuestions() {
    const role = document.getElementById("role").value;
    const count = parseInt(document.getElementById("count").value);

    const questions = [...interviewData[role]]
        .sort(() => Math.random() - 0.5)
        .slice(0, count);

    currentQuestions = questions;

    renderQuestions(questions);
}

function renderQuestions(questions) {
    questionsContainer.innerHTML = "";

    let completed = 0;

    questions.forEach((item, index) => {
        const saved =
            localStorage.getItem(`completed-${item.question}`) === "true";

        if (saved) completed++;

        const card = document.createElement("div");
        card.className = "question-card";

        card.innerHTML = `
            <h3>Question ${index + 1}</h3>

            <p><strong>Q:</strong> ${item.question}</p>

            <div class="answer" id="answer-${index}">
                <p><strong>Answer:</strong> ${item.answer}</p>
            </div>

            <div class="card-buttons">
                <button onclick="toggleAnswer(${index})">
                    Show/Hide Answer
                </button>

                <button onclick="copyQuestion('${item.question}')">
                    Copy Question
                </button>
            </div>

            <div class="completed-box">
                <label>
                    <input
                        type="checkbox"
                        onchange="toggleCompleted(this,'${item.question}')"
                        ${saved ? "checked" : ""}
                    >
                    Completed
                </label>
            </div>
        `;

        questionsContainer.appendChild(card);
    });

    updateStats(questions.length, completed);
}

function toggleAnswer(index) {
    const answer = document.getElementById(`answer-${index}`);

    answer.style.display =
        answer.style.display === "block" ? "none" : "block";
}

function copyQuestion(question) {
    navigator.clipboard.writeText(question);

    alert("Question copied!");
}

function toggleCompleted(checkbox, question) {
    localStorage.setItem(
        `completed-${question}`,
        checkbox.checked
    );

    const completed =
        document.querySelectorAll(
            '.completed-box input:checked'
        ).length;

    updateStats(currentQuestions.length, completed);
}

function updateStats(total, completed) {
    totalStat.textContent = total;

    completedStat.textContent = completed;

    remainingStat.textContent = total - completed;

    progressText.textContent = `${completed}/${total}`;
}

searchInput.addEventListener("input", () => {
    const keyword = searchInput.value.toLowerCase();

    const filtered = currentQuestions.filter(item =>
        item.question.toLowerCase().includes(keyword) ||
        item.answer.toLowerCase().includes(keyword)
    );

    renderQuestions(filtered);
});

document.getElementById("downloadBtn")
    .addEventListener("click", downloadQuestions);

function downloadQuestions() {
    if (currentQuestions.length === 0) {
        alert("Generate questions first!");
        return;
    }

    let text = "AI Interview Questions\n\n";

    currentQuestions.forEach((item, index) => {
        text += `Question ${index + 1}\n`;
        text += `Q: ${item.question}\n`;
        text += `Answer: ${item.answer}\n\n`;
    });

    const blob = new Blob(
        [text],
        { type: "text/plain" }
    );

    const link = document.createElement("a");

    link.href = URL.createObjectURL(blob);

    link.download = "InterviewQuestions.txt";

    link.click();
}

const themeToggle = document.getElementById("themeToggle");

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
    themeToggle.textContent = "☀️ Light Mode";
}

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    const isDark =
        document.body.classList.contains("dark-mode");

    themeToggle.textContent =
        isDark ? "☀️ Light Mode" : "🌙 Dark Mode";

    localStorage.setItem(
        "theme",
        isDark ? "dark" : "light"
    );
});