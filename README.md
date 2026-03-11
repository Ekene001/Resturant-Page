# Resturant

A simple restaurant landing page project built with JavaScript and bundled with webpack.

## Tech Stack

- JavaScript (ES modules)
- webpack 5
- HTML + CSS

## Project Structure

```text
resturant/
|- src/
|  |- index.js
|  |- home.js
|  |- menu.js
|  |- contact.js
|  |- style.css
|  |- template.html
|  |- food.jpg
|- webpack.config.js
|- package.json
```

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Build the project:

```bash
npx webpack
```

3. Run dev server:

```bash
npx webpack serve
```

After running the dev server, open the local URL shown in your terminal.

## Notes

- The app entry file is `src/index.js`.
- The HTML template used by webpack is `src/template.html`.
- Image assets (like `food.jpg`) are handled by webpack asset modules.
