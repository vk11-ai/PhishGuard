
from flask import Flask, render_template, request, jsonify
from urllib.parse import urlparse
import re

app = Flask(__name__)


def analyze_url(url):
    if not url or len(url) > 2048:
        return {
            "risk": "High Risk",
            "score": 90,
            "reasons": ["Invalid or empty URL"]
        }

    url = url.strip()

    if not re.match(r"^https?://", url, re.IGNORECASE):
        url = "http://" + url

    parsed = urlparse(url)
    domain = parsed.netloc.lower().split("@")[-1].split(":")[0]
    reasons = []
    score = 0

    if not domain or "." not in domain:
        return {
            "risk": "High Risk",
            "score": 90,
            "reasons": ["Invalid website domain"]
        }

    if parsed.scheme != "https":
        score += 20
        reasons.append("Website does not use HTTPS")

    if "@" in parsed.netloc:
        score += 30
        reasons.append("URL contains an @ symbol")

    if re.match(r"^\d+\.\d+\.\d+\.\d+$", domain):
        score += 30
        reasons.append("URL uses an IP address")

    suspicious_words = [
        "login", "verify", "secure", "account",
        "update", "password", "bank", "free"
    ]

    found_words = [word for word in suspicious_words if word in url.lower()]

    if found_words:
        score += 10
        reasons.append("Suspicious keywords found: " + ", ".join(found_words))

    if domain.count("-") >= 2:
        score += 15
        reasons.append("Domain contains multiple hyphens")

    if len(url) > 100:
        score += 10
        reasons.append("Unusually long URL")

    score = min(score, 100)

    if score >= 50:
        risk = "High Risk"
    elif score >= 20:
        risk = "Medium Risk"
    else:
        risk = "Low Risk"

    if not reasons:
        reasons.append("No suspicious patterns detected by basic checks")

    return {
        "risk": risk,
        "score": score,
        "reasons": reasons
    }


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/analyze", methods=["POST"])
def analyze():
    data = request.get_json(silent=True) or {}
    url = data.get("url", "")

    result = analyze_url(url)

    return jsonify(result)


if __name__ == "__main__":
    app.run(debug=True)
