# Taller RxJS - Angular Project

## Overview
An Angular 16 workshop application for practicing RxJS and HttpClient. It interacts with the [DummyJSON](https://dummyjson.com) public API to demonstrate user search and data fetching using reactive patterns.

## Architecture
- **Framework:** Angular 16
- **Language:** TypeScript 5.1
- **Reactive Library:** RxJS 7.8
- **API:** https://dummyjson.com (external, no auth required)
- **Styling:** Plain CSS

## Project Structure
```
src/
  app/
    models/        # TypeScript interfaces (Comment, Post, User)
    app.component  # Root component with search UI
    app.module.ts  # Angular module definition
  index.html       # Entry HTML
  main.ts          # Bootstrap
  styles.css       # Global styles
```

## Development
- **Package manager:** npm
- **Dev server:** `npm start` → runs on port 5000 (0.0.0.0)
- **Build:** `npm run build` → outputs to `dist/taller`

## Deployment
- **Type:** Static site
- **Build command:** `npm run build`
- **Public directory:** `dist/taller`
