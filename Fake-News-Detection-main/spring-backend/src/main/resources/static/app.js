const form = document.getElementById("news-form");
const textarea = document.getElementById("news-text");
const analyzeButton = document.getElementById("analyze-button");
const manualResult = document.getElementById("manual-result");
const loadHeadlinesButton = document.getElementById("load-headlines");
const headlinesList = document.getElementById("headlines-list");
const newsError = document.getElementById("news-error");

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const text = textarea.value.trim();
    if (!text) {
        renderManualError("Please enter some news text before analyzing.");
        return;
    }

    analyzeButton.disabled = true;
    manualResult.classList.remove("hidden");
    manualResult.innerHTML = '<div class="loading">Analyzing text...</div>';

    try {
        const prediction = await checkNews(text);
        renderManualResult(prediction);
    } catch (error) {
        renderManualError(error.message);
    } finally {
        analyzeButton.disabled = false;
    }
});

loadHeadlinesButton.addEventListener("click", async () => {
    loadHeadlinesButton.disabled = true;
    newsError.classList.add("hidden");
    headlinesList.innerHTML = '<div class="loading">Fetching the latest headlines...</div>';

    try {
        const response = await fetch("/api/news/headlines");
        const payload = await parseJsonResponse(response);

        if (!Array.isArray(payload) || payload.length === 0) {
            headlinesList.innerHTML = '<div class="loading">No headlines were returned.</div>';
            return;
        }

        headlinesList.innerHTML = "";
        const articleElements = payload.map((article) => createArticleCard(article));
        articleElements.forEach((element) => headlinesList.appendChild(element));

        await Promise.allSettled(
            articleElements.map(async (articleElement) => {
                const articleText = articleElement.dataset.analysisText;
                try {
                    const prediction = await checkNews(articleText);
                    attachPrediction(articleElement, prediction);
                } catch (error) {
                    attachPredictionError(articleElement, error.message);
                }
            })
        );
    } catch (error) {
        headlinesList.innerHTML = "";
        newsError.textContent = error.message;
        newsError.classList.remove("hidden");
    } finally {
        loadHeadlinesButton.disabled = false;
    }
});

async function checkNews(text) {
    const response = await fetch("/api/check-news", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ text }),
    });

    return parseJsonResponse(response);
}

async function parseJsonResponse(response) {
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
        throw new Error(data.error || "Request failed.");
    }
    return data;
}

function renderManualResult(prediction) {
    const toneClass = prediction.prediction.toLowerCase() === "real" ? "real" : "fake";
    const confidence = formatConfidence(prediction.confidence);

    manualResult.innerHTML = `
        <h3 class="result-title">Prediction Ready</h3>
        <div class="prediction-chip ${toneClass}">
            <span>${prediction.prediction}</span>
            <span>${confidence}</span>
        </div>
        <p class="result-subtext">Confidence score returned by the AI classifier.</p>
    `;
}

function renderManualError(message) {
    manualResult.classList.remove("hidden");
    manualResult.innerHTML = `<div class="inline-error">${message}</div>`;
}

function createArticleCard(article) {
    const card = document.createElement("article");
    card.className = "article-card";
    card.dataset.analysisText = `${article.title || ""}. ${article.description || ""}`.trim();
    card.innerHTML = `
        <h3>${escapeHtml(article.title || "Untitled article")}</h3>
        <p>${escapeHtml(article.description || "No description available.")}</p>
        <div class="article-footer">
            <span class="article-meta">${escapeHtml(article.source || "Unknown source")}</span>
            <a class="article-link" href="${escapeAttribute(article.url || "#")}" target="_blank" rel="noreferrer">Open article</a>
        </div>
        <div class="result-slot">
            <div class="loading">Checking credibility...</div>
        </div>
    `;
    return card;
}

function attachPrediction(card, prediction) {
    const slot = card.querySelector(".result-slot");
    const toneClass = prediction.prediction.toLowerCase() === "real" ? "real" : "fake";

    slot.innerHTML = `
        <div class="prediction-chip ${toneClass}">
            <span>${prediction.prediction}</span>
            <span>${formatConfidence(prediction.confidence)}</span>
        </div>
    `;
}

function attachPredictionError(card, message) {
    const slot = card.querySelector(".result-slot");
    slot.innerHTML = `<div class="inline-error">${escapeHtml(message)}</div>`;
}

function formatConfidence(confidence) {
    return `${(Number(confidence) * 100).toFixed(1)}% confidence`;
}

function escapeHtml(value) {
    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");
}

function escapeAttribute(value) {
    return escapeHtml(value);
}

