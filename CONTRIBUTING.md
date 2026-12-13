# Contributing

Thank you for checking out this repository. This portfolio is maintained by **Thota Sathwika** as a static HTML/CSS/JavaScript web application.

## Local Development

1. Clone the repository:
   ```bash
   git clone https://github.com/ThotaSathwika/Professional-Portfolio-Development.git
   cd Professional-Portfolio-Development
   ```
2. Serve the root directory with any static HTTP server:
   ```bash
   python3 -m http.server 8000
   ```
3. Open `http://localhost:8000` in your browser.

## Guidelines

- Keep all asset paths relative (`./css/`, `./js/`, `./assets/`) so deployments work on both root domains and GitHub Pages project subpaths.
- Follow formatting rules defined in `.editorconfig`.
- Verify responsive layouts (`1440px` desktop and `430px` mobile) before opening a pull request.
