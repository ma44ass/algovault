
#  AlgoVault 
> Modular algorithm archive and interactive portfolio dashboard.

---

## Core Features

- **Multi-Approach Tabbed Modal:** Compare multiple algorithmic solutions.
- **Syntax-Highlighted Code Viewer:** Integrated **Ace Editor** configured for secure, read-only code inspection and clipboard copying.
- **Search and Filtering:** Filter solutions by language, difficulty, or category and search titles, descriptions, categories, and keywords.
- **Responsive Filter Drawer:** Use the mobile sidebar to browse language and category filters.
- **Empty State:** Reset every filter directly when no solutions match.
- **Keyboard Shortcuts:** Navigate common actions without leaving the keyboard.
- **URL-Synced Filters:** Language, difficulty, category, and search filters are reflected in the URL and restored when navigating browser history.
- **On-Demand Code Modal:** The code viewer is lazy-loaded when a solution is opened, with a loading overlay displayed while it loads.
- **CLI Content Automation:** Custom Node.js workflow (`npm run add`) that computes sequential IDs, appends entries to the dataset, and automatically resets the staging template.

### Keyboard Shortcuts

| Key | Action |
| :--- | :--- |
| `/` | Focus the search bar |
| `?` | Toggle keyboard shortcut help |
| `Esc` | Close the open modal, mobile drawer, or shortcut help |
| `R` | Reset all language, difficulty, category, and search filters |

Keyboard shortcuts are ignored while typing in the search field or using modifier keys.

---

## Hooks and Lazy Loading

- `useUrlFilters` initializes filters from the URL query parameters (`lang`, `diff`, `cat`, and `q`), keeps the URL in sync as filters change, and restores filter state on browser back/forward navigation.
- `useKeyboardShortcuts` registers and cleans up the global keyboard handler and provides the search input ref used by `/` to focus the search field.
- `CodeModal` is imported with `React.lazy` and rendered inside `Suspense` only after a solution is selected. While the modal chunk loads, the app displays a "Loading editor..." overlay.

---

##  Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | React 19, Vite |
| **Styling** | Tailwind CSS |
| **Code Editor** | Ace Editor (`react-ace` / `ace-builds`) |
| **Automation CLI** | Node.js (`fs`, `path`, `node:process`) |

---



##  Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm

### Installation & Run

1. **Clone the repository:**
   ```bash
   git clone https://github.com/ma44ass/algovault.git
   cd algovault
   ```
2. **Install dependencies:**
    ```bash
    npm install
    ```
3. **Start development server:**
    ```bash
    npm run dev
    ```

## Content Workflow Automation

Adding new algorithmic solutions is handled locally through the CLI automation script.

1. **Fill out the staging file at src/data/new-solution.json**
    ```json
    {
        "title": "Two Sum",
        "language": "javascript",
        "difficulty": "Easy",
        "category": "Array Methods",
        "description": "Find indices of two numbers that add up to target.",
        "src": "LeetCode",
        "approaches": [
            {
            "name": "Approach 1: Hash Map",
            "description": "O(n) time complexity pass.",
            "code": "function twoSum(nums, target) { ... }"
            }
        ]
    }
    ```
2. **Execute the automation command:**
    ```bash
    npm run add
    ```

The script assigns the next sequential ID, appends the solution to `src/data/solutions.json`, and resets `src/data/new-solution.json` to an empty template.

## Project structure

```text
    algovault/
    ├── scripts/
    │   └── add-solution.js         # CLI automation for data staging
    ├── src/    
    │   ├── components/             # UI building blocks
    │   ├── data/   
    │   │   ├── new-solution.json   # Local staging template
    │   │   └── solutions.json      # Primary algorithm dataset
    │   ├── hooks/
    │   │   ├── useKeyboardShortcuts.js # Keyboard shortcuts and search ref
    │   │   └── useUrlFilters.js    # URL-backed filter state
    │   ├── App.jsx                 # Main application root
    │   └── main.jsx                # React entry point
    ├── package.json
    └── README.md
```