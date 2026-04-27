# CMLabs Meal Explorer

This project is a React-based web application built for the **PT CMLABS INDONESIA DIGITAL** Front-end Developer Practical Test.

## Features

- **Ingredients Exploration**: Browse a comprehensive list of meal ingredients.
- **Dynamic Search**: Filter ingredients and meals in real-time.
- **Ingredient Details**: View all meals associated with a specific ingredient.
- **Meal Details**: Deep dive into individual meals with recipes, step-by-step instructions, and video tutorials.
- **Responsive Design**: Optimized for Desktop, Tablet, and Mobile devices.
- **Atomic Components**: Built with reusable and modular component architecture.
- **Modern UI**: Styled using Tailwind CSS with smooth animations via Motion.

## Tech Stack

- **React 19**: Modern UI library with hooks.
- **React Router 7**: For seamless single-page application navigation.
- **Tailwind CSS 4**: Utility-first CSS framework for rapid UI development.
- **Lucide React**: For clean and consistent iconography.
- **Motion**: For smooth layout transitions and interactions.
- **Vite**: Ultra-fast build tool and development server.

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository**:
   ```bash
   git clone [repository-url]
   cd cmlabs-frontend-internship-test
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Build for production**:
   ```bash
   npm run build
   ```

## API Usage

This application consumes data from **TheMealDB API**:
- List Ingredients: `www.themealdb.com/api/json/v1/1/list.php?i=list`
- Filter by Ingredient: `www.themealdb.com/api/json/v1/1/filter.php?i={ingredient}`
- Meal Details: `www.themealdb.com/api/json/v1/1/lookup.php?i={id}`

---

Developed by Dimas Rachmadika
