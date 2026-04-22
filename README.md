# 📋 Student Scoreboard

A modern, responsive student performance tracker built with **React + Vite**. Track scores, monitor pass/fail status, and update records in real time — all in a clean editorial UI.

---

## ✨ Features

- **Add students** with name and score via a clean form
- **Live stats bar** — total students, passed, failed, and class average
- **Pass / Fail status** — auto-calculated (Pass ≥ 40, Fail < 40)
- **Inline score editing** — update any student's score directly in the table
- **Score colour coding** — green (≥75), amber (40–74), red (<40)
- **Toast notifications** — feedback on every add or update action
- **Responsive design** — works on desktop, tablet, and mobile
- **Keyboard support** — press Enter in any input to submit

---

## 🛠️ Tech Stack

| Layer     | Technology              |
|-----------|-------------------------|
| Framework | React 18                |
| Bundler   | Vite 5                  |
| Language  | JavaScript (JSX)        |
| Styling   | Pure CSS (no Tailwind)  |
| Fonts     | DM Serif Display, DM Sans (Google Fonts) |

---

## 📁 Project Structure

```
student-scoreboard/
├── index.html
├── vite.config.js
├── package.json
├── .gitignore
└── src/
    ├── main.jsx              # Entry point
    ├── App.jsx               # Root component & state
    ├── index.css             # Global styles & CSS variables
    └── components/
        ├── Header.jsx        # App title & subtitle
        ├── StatsBar.jsx      # Live summary cards
        ├── AddStudentForm.jsx# Name + score form
        ├── StudentTable.jsx  # Table shell & empty state
        └── StudentRow.jsx    # Individual student row
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm v9 or higher

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/student-scoreboard.git

# 2. Navigate into the project
cd student-scoreboard

# 3. Install dependencies
npm install

# 4. Start the dev server
npm run dev
```

The app will be running at **http://localhost:5173**

---

## 📦 Available Scripts

| Command           | Description                        |
|-------------------|------------------------------------|
| `npm run dev`     | Start local development server     |
| `npm run build`   | Build for production (outputs `/dist`) |
| `npm run preview` | Preview the production build locally |

---

## 🎨 Design Decisions

- **CSS Variables** — all colours, shadows, and radii are defined as custom properties in `:root` for easy theming
- **Component state** — all student data lives in `App.jsx` and is passed down via props, keeping components pure and reusable
- **`useCallback`** — handler functions are memoised to prevent unnecessary re-renders in child rows
- **Seeded data** — 5 sample students are pre-loaded so the app is never blank on first launch

---

## 📐 Pass / Fail Logic

```js
const isPassing = student.score >= 40;
```

| Score Range | Status | Colour  |
|-------------|--------|---------|
| 75 – 100    | Pass   | Green   |
| 40 – 74     | Pass   | Amber   |
| 0 – 39      | Fail   | Red     |

---

## 🤝 Contributing

1. Fork the repo
2. Create a feature branch — `git checkout -b feature/my-feature`
3. Commit your changes — `git commit -m "add my feature"`
4. Push to the branch — `git push origin feature/my-feature`
5. Open a Pull Request

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
