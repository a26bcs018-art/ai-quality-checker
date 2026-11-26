
/* =========================================
   AI PROMPT QUALITY CHECKER
   Beginner-friendly keyword-based logic
============================================ */

// Get HTML elements
const promptInput = document.getElementById("promptInput");
const checkBtn = document.getElementById("checkBtn");
const sampleBtn = document.getElementById("sampleBtn");
const clearBtn = document.getElementById("clearBtn");

const scoreValue = document.getElementById("scoreValue");
const ratingText = document.getElementById("ratingText");
const ratingDescription = document.getElementById("ratingDescription");

const progressBar = document.getElementById("progressBar");
const progressPercent = document.getElementById("progressPercent");

const resultsList = document.getElementById("resultsList");
const suggestionsList = document.getElementById("suggestionsList");

const errorMessage = document.getElementById("errorMessage");
const wordCount = document.getElementById("wordCount");


// =========================================
// SAMPLE PROMPT
// =========================================

const samplePrompt = `Act as a college teacher.

Task: Explain Artificial Intelligence.

Context: The explanation is for first-year computer science students who are beginners.

Constraints: Use simple English, keep it within 150 words, and avoid technical jargon.

Output format: Provide the answer using bullet points with a short conclusion.`;


// =========================================
// KEYWORD DEFINITIONS
// =========================================

// Each component has keywords or phrases.
// Detection is case-insensitive.

const componentKeywords = {

    Role: [
        "act as",
        "role",
        "you are",
        "expert",
        "teacher",
        "interviewer",
        "counselor",
        "developer",
        "designer",
        "professional"
    ],

    Task: [
        "task",
        "explain",
        "write",
        "create",
        "generate",
        "summarize",
        "describe",
        "analyze",
        "compare",
        "suggest",
        "develop",
        "design",
        "classify",
        "translate"
    ],

    Context: [
        "context",
        "background",
        "audience",
        "for students",
        "for beginners",
        "first-year",
        "college students",
        "scenario",
        "situation",
        "purpose",
        "intended for"
    ],

    Constraints: [
        "constraint",
        "constraints",
        "must",
        "should",
        "only",
        "within",
        "limit",
        "maximum",
        "minimum",
        "less than",
        "more than",
        "under",
        "avoid",
        "do not",
        "don't",
        "in simple english",
        "no jargon"
    ],

    "Output Format": [
        "output format",
        "format",
        "table",
        "bullet points",
        "bullets",
        "numbered list",
        "paragraph",
        "json",
        "markdown",
        "headings",
        "step-by-step",
        "steps",
        "list",
        "report",
        "essay"
    ]
};


// =========================================
// IMPROVEMENT SUGGESTIONS
// =========================================

const suggestions = {

    Role:
        "Add a role for the AI. Example: 'Act as a college teacher, career counselor, or expert developer.'",

    Task:
        "Clearly describe what the AI should do. Example: 'Explain, summarize, create, compare, or analyze the topic.'",

    Context:
        "Add background information or identify your target audience. Example: 'This is for first-year college students who are beginners.'",

    Constraints:
        "Add limitations or requirements. Example: 'Use simple English, keep it under 150 words, and avoid technical jargon.'",

    "Output Format":
        "Specify how the response should look. Example: 'Present the answer as a table, bullet points, numbered steps, or a short paragraph.'"
};


// =========================================
// WORD COUNT FUNCTION
// =========================================

function updateWordCount() {

    const text = promptInput.value.trim();

    // Count words separated by spaces
    const words = text === ""
        ? []
        : text.split(/\s+/);

    wordCount.textContent = words.length + " words";
}


// Update word count when user types
promptInput.addEventListener("input", updateWordCount);


// =========================================
// KEYWORD DETECTION FUNCTION
// =========================================

function detectComponent(prompt, keywords) {

    // Convert prompt to lowercase for case-insensitive matching
    const lowerPrompt = prompt.toLowerCase();

    // Return true if any keyword exists in the prompt
    return keywords.some(keyword =>
        lowerPrompt.includes(keyword.toLowerCase())
    );
}


// =========================================
// SCORE RATING FUNCTION
// =========================================

function getRating(score) {

    if (score === 100) {
        return {
            title: "Excellent! 🎉",
            description: "Your prompt includes all five components. Great job!"
        };
    }

    if (score === 80) {
        return {
            title: "Very Good! 🌟",
            description: "Your prompt is strong. Add one missing component to make it complete."
        };
    }

    if (score === 60) {
        return {
            title: "Good! 👍",
            description: "Your prompt has a good foundation. Improve the missing components."
        };
    }

    if (score === 40) {
        return {
            title: "Average 🙂",
            description: "Your prompt needs more detail to get better AI responses."
        };
    }

    return {
        title: "Needs Improvement 📝",
        description: "Your prompt needs improvement. Start by adding the five essential components."
    };
}


// =========================================
// DISPLAY COMPONENT RESULTS
// =========================================

function displayResults(results) {

    // Clear previous results
    resultsList.innerHTML = "";

    // Loop through all five components
    for (const component in results) {

        const detected = results[component];

        // Create result card
        const resultItem = document.createElement("div");

        resultItem.className = detected
            ? "result-item detected"
            : "result-item missing";

        // Display green tick or red cross
        const icon = detected ? "✓" : "✗";

        const status = detected
            ? "Detected (+20)"
            : "Missing (0)";

        resultItem.innerHTML = `
            <span class="status-icon">${icon}</span>
            <span class="result-name">${component}</span>
            <span class="result-status">${status}</span>
        `;

        resultsList.appendChild(resultItem);
    }
}


// =========================================
// DISPLAY IMPROVEMENT SUGGESTIONS
// =========================================

function displaySuggestions(results) {

    // Clear previous suggestions
    suggestionsList.innerHTML = "";

    // Find missing components
    const missingComponents = Object.keys(results).filter(
        component => !results[component]
    );

    // If all components are detected
    if (missingComponents.length === 0) {

        suggestionsList.innerHTML = `
            <div class="suggestion-item">
                <strong>🎉 Excellent work!</strong>
                Your prompt includes all five components.
                Keep practicing to create clear and effective prompts.
            </div>
        `;

        return;
    }

    // Display a suggestion for each missing component
    missingComponents.forEach(component => {

        const suggestionItem = document.createElement("div");

        suggestionItem.className = "suggestion-item";

        suggestionItem.innerHTML = `
            <strong>Missing: ${component}</strong>
            ${suggestions[component]}
        `;

        suggestionsList.appendChild(suggestionItem);
    });
}


// =========================================
// CHECK PROMPT BUTTON
// =========================================

checkBtn.addEventListener("click", function () {

    const prompt = promptInput.value.trim();

    // Validate empty input
    if (prompt === "") {

        errorMessage.textContent =
            "⚠️ Please enter a prompt before checking.";

        // Reset results if input is empty
        scoreValue.textContent = "0";
        ratingText.textContent = "No prompt entered";
        ratingDescription.textContent =
            "Enter a prompt to begin your analysis.";

        progressBar.style.width = "0%";
        progressPercent.textContent = "0%";

        resultsList.innerHTML = `
            <div class="placeholder-result">
                <span>📝</span>
                <p>Your analysis will appear here.</p>
            </div>
        `;

        suggestionsList.innerHTML = `
            <p class="suggestion-placeholder">
                Suggestions will appear after analysis.
            </p>
        `;

        return;
    }

    // Remove error message
    errorMessage.textContent = "";

    // =====================================
    // CHECK ALL FIVE COMPONENTS
    // =====================================

    const results = {};

    let score = 0;

    for (const component in componentKeywords) {

        // Check if component exists
        const detected = detectComponent(
            prompt,
            componentKeywords[component]
        );

        results[component] = detected;

        // Award 20 marks for every detected component
        if (detected) {
            score += 20;
        }
    }

    // =====================================
    // UPDATE SCORE
    // =====================================

    scoreValue.textContent = score;

    // Get rating based on score
    const rating = getRating(score);

    ratingText.textContent = rating.title;
    ratingDescription.textContent = rating.description;

    // =====================================
    // UPDATE PROGRESS BAR
    // =====================================

    // Reset bar before animating
    progressBar.style.width = "0%";

    // Use a short delay to trigger the animation
    setTimeout(() => {
        progressBar.style.width = score + "%";
    }, 100);

    progressPercent.textContent = score + "%";

    // =====================================
    // DISPLAY ANALYSIS
    // =====================================

    displayResults(results);

    displaySuggestions(results);

});


// =========================================
// LOAD SAMPLE PROMPT BUTTON
// =========================================

sampleBtn.addEventListener("click", function () {

    // Insert sample prompt into textarea
    promptInput.value = samplePrompt;

    // Update word count
    updateWordCount();

    // Clear old error
    errorMessage.textContent = "";

    // Automatically check the sample prompt
    checkBtn.click();
});


// =========================================
// CLEAR BUTTON
// =========================================

clearBtn.addEventListener("click", function () {

    // Clear input
    promptInput.value = "";

    // Reset word count
    updateWordCount();

    // Reset score
    scoreValue.textContent = "0";

    // Reset rating
    ratingText.textContent = "Your score will appear here";

    ratingDescription.textContent =
        "Enter a prompt and click Check Prompt to begin.";

    // Reset progress bar
    progressBar.style.width = "0%";
    progressPercent.textContent = "0%";

    // Reset results
    resultsList.innerHTML = `
        <div class="placeholder-result">
            <span>📝</span>
            <p>Your analysis will appear here.</p>
        </div>
    `;

    // Reset suggestions
    suggestionsList.innerHTML = `
        <p class="suggestion-placeholder">
            Suggestions will appear after analysis.
        </p>
    `;

    // Clear error message
    errorMessage.textContent = "";

});
 