
async function checkURL() {
    const urlInput = document.getElementById("urlInput");
    const resultBox = document.getElementById("result");
    const checkBtn = document.getElementById("checkBtn");

    const url = urlInput.value.trim();

    if (!url) {
        resultBox.innerHTML = `
            <div class="result-card">
                <h3>Please enter a website URL.</h3>
            </div>`;
        return;
    }

    checkBtn.disabled = true;
    checkBtn.textContent = "Analyzing...";

    resultBox.innerHTML = "";

    try {
        const response = await fetch("/analyze", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ url: url })
        });

        if (!response.ok) {
            throw new Error("Server error");
        }

        const data = await response.json();

// Save URL analysis history
let history = JSON.parse(localStorage.getItem("urlHistory")) || [];

history.unshift({
    url: url,
    risk: data.risk,
    score: data.score
});

history = history.slice(0, 5);

localStorage.setItem("urlHistory", JSON.stringify(history));

displayHistory();


        const reasons = data.reasons
            .map(reason => `<li>${reason}</li>`)
            .join("");

        
const riskClass = data.risk === "High Risk"
    ? "high-risk"
    : data.risk === "Medium Risk"
    ? "medium-risk"
    : "low-risk";

resultBox.innerHTML = `
    <div class="result-card ${riskClass}">
        <h3>Website Analysis Result</h3>
        <p><strong>Website:</strong> ${escapeHTML(url)}</p>
        <p><strong>Risk Level:</strong> ${escapeHTML(data.risk)}</p>
        <p><strong>Risk Score:</strong> ${data.score}/100</p>
        <h4>Analysis Details:</h4>
        <ul>${reasons}</ul>
        <p><strong>Note:</strong> This is a basic educational
        check. It cannot guarantee that a website is safe.</p>
    </div>`;

    } catch (error) {
        resultBox.innerHTML = `
            <div class="result-card">
                <h3>Unable to analyze URL</h3>
                <p>Please check that the Flask server is running.</p>
            </div>`;
    } finally {
        checkBtn.disabled = false;
        checkBtn.textContent = "Analyze URL";
    }
}

function escapeHTML(value) {
    return value.replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

function displayHistory() {
    const historyList = document.getElementById("historyList");

    if (!historyList) return;

    const history = JSON.parse(localStorage.getItem("urlHistory")) || [];

    if (history.length === 0) {
        historyList.innerHTML = "<p>No analysis history available yet.</p>";
        return;
    }

    historyList.innerHTML = history.map(item => `
        <div class="result-card">
            <p><strong>Website:</strong> ${escapeHTML(item.url)}</p>
            <p><strong>Risk:</strong> ${escapeHTML(item.risk)}</p>
            <p><strong>Score:</strong> ${item.score}/100</p>
        </div>
    `).join("");
}

// Display saved history when the page opens
document.addEventListener("DOMContentLoaded", displayHistory);

function clearHistory() {
    localStorage.removeItem("urlHistory");
    displayHistory();
}
