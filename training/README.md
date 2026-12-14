# Phishing Exercise — J.S.

A static, bilingual prototype for security-awareness practice. Open `phishing-exercise.html` through the Training page. Eight fictional email scenarios include two legitimate messages, link inspection, simulated login and payment screens, an attachment preview, reply/send actions, scoring, explanations, results and restart.

No AI API, mail service, credential collection or file execution is used. All `.example` addresses and displayed inputs are fictional; inputs are read-only. Scores and answers stay in page memory and reset on reload. The exercise page blocks network connections and form submissions through a Content Security Policy. It can be served by GitHub Pages with no build step or dependencies.

Validation: JavaScript syntax checks; browser walkthrough through all eight cases; unsafe login, macro-enable and reply actions; legitimate reply; independent verification and reporting; results, restart and Japanese/English switching. A second walkthrough checked the Home → Training → Phishing Exercise navigation and safe reporting with 100/100 points. Responsive styles provide a single-column layout on smaller screens.

This is a prototype learning exercise, not a professional certification or an employee evaluation system.
