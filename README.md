# PhishGuard – Website Security Checker

## Project Overview
PhishGuard is a cybersecurity awareness and phishing website detection project. It analyzes website URLs using basic security-related checks and identifies suspicious characteristics.

## Problem Statement
Users often fail to identify phishing websites, leading to data theft and online scams.

## Objectives
- Help users identify suspicious website URLs.
- Detect common URL warning signs.
- Display Low, Medium and High risk levels.
- Promote cybersecurity awareness.

## Features
1. **URL Checker:** Accepts website URLs for analysis.
2. **Risk Detection:** Calculates a risk score using basic URL checks.
3. **Risk Indicators:** Displays colour-coded risk levels.
4. **Analysis History:** Stores the last five analyzed URLs in browser storage.
5. **Clear History:** Allows users to delete saved analysis records.
6. **Cyber Safety Awareness:** Provides basic online safety information.

## Technology Stack
- Python
- Flask
- HTML
- CSS
- JavaScript
- Git and GitHub

## How to Run
1. Clone the repository.
2. Create and activate a Python virtual environment.
3. Install dependencies using `pip install -r requirements.txt`.
4. Run `python app.py`.
5. Open `http://127.0.0.1:5000` in a browser.

## Important Disclaimer
This is an educational prototype using basic URL heuristics. It does not use a verified live phishing database and cannot guarantee that a website is safe.

## Future Scope
- Integration with real-time phishing databases.
- Advanced machine learning detection.
- Browser extension.
- Improved threat intelligence and reporting.

## Repository
https://github.com/vk11-ai/PhishGuard
