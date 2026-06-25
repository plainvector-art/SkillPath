# 🎓 SkillPath - Interactive Career Learning Platform

SkillPath is a modern, responsive, multi-page React application designed for ambitious students seeking to acquire tech and creative competencies. Built with React and Vite, the platform features HSL-tailored custom styling, frosted glassmorphism cards, and interactive states that resemble a real startup landing page rather than a basic academic project.

---

## 🌟 Key Features

*   **⚡ Landing Page**: A premium layout composed of a dynamic Hero section, hover-animated Feature cards, responsive Testimonials, and a conversion Call-To-Action (CTA) banner.
*   **📖 About Page**: Features a professional platform biography, key statistics (such as job placement rates), mission/vision grids, and a detailed four-step learning methodology section.
*   **✉️ Contact Page**: Centered inside a responsive glass card containing controlled inputs. Includes input states, client-side validation, error handling, and a success banner that clears all fields upon submission.
*   **🧭 Custom 404 Page**: An error routing page with custom typography, friendly description, and redirect buttons back to the home route.
*   **🍔 Responsive Sticky Navbar**: Frosted glass header featuring deskop horizontal layouts, active page matching with router NavLinks, and an animated sliding mobile drawer menu.
*   **🌐 Flexible Footers**: Consistently displays social icons, quick links, contact coordinates, and copyright info across all pages.

---

## 🛠️ Tech Stack & React Concepts

This project demonstrates core React and web standards:
*   **React (v19)**: Built utilizing Functional Components.
*   **React Router DOM (v6)**: Custom route layout wrapping `<Navbar />`, `<Routes>`, and `<Footer />`.
*   **Hooks**: `useState` for state management, and `useEffect` for viewport events and anchor scroll management.
*   **Controlled Components**: Form inputs dynamically sync to state with real-time change events.
*   **Dynamic Rendering**: Features and testimonials are mapped dynamically from JavaScript data structures.
*   **Vanilla CSS Variables**: Configured custom colors, borders, scales, and media queries for mobile-first responsiveness.
*   **React Icons**: Integrates SVG iconography from the `react-icons/fa` package.

---

## 📂 Project Structure

```
src/
│
├── assets/                  # Public and local media assets
│
├── components/              # Reusable functional UI components
│   ├── CTABanner.jsx        # Bottom action conversion banner
│   ├── FeatureCard.jsx      # Individual item grid cards
│   ├── Footer.jsx           # Global persistent footer
│   ├── HeroSection.jsx      # Top landing fold graphic
│   ├── Navbar.jsx           # Sticky header with mobile drawer
│   └── TestimonialSection.jsx # Student reviews grid
│
├── pages/                   # Main viewport container templates
│   ├── AboutPage.jsx        # Story, vision, and methodology
│   ├── ContactPage.jsx      # Validation form with inputs
│   ├── LandingPage.jsx      # Main landing layout wrapper
│   └── NotFoundPage.jsx     # Custom 404 page template
│
├── App.css                  # Core component layouts & animations
├── App.jsx                  # Main router config & visual shell
├── index.css                # Style variables, resets, and orbs
└── main.jsx                 # React root render mounting script
```

---

## 🎨 Design System

All styles are configured in [src/index.css](file:///c:/Users/Nyx/Downloads/asssignment%201/src/index.css) and [src/App.css](file:///c:/Users/Nyx/Downloads/asssignment%201/src/App.css):
*   **Primary Background**: Deep Navy (`#090d16`) with active gradient background orbs that float dynamically.
*   **Primary Accents**: High-contrast Indigo (`#6366f1`), Violet (`#8b5cf6`), and Cyan (`#06b6d4`).
*   **Glassmorphism**: Cards use translucent background colors (`rgba(15, 22, 42, 0.65)`) with active blur-filters (`backdrop-filter: blur(16px)`) and thin borders.
*   **Hover states**: Buttons lift (`translateY(-2px)`) and glow, and feature cards scale on hover.

---

## 💻 Local Setup

Follow these commands to deploy or modify the project locally:

### Prerequisites
*   Node.js (v18.0 or higher)
*   npm (v9.0 or higher)

### Installation
Clone or navigate to the project directory and install required dependencies:
```bash
npm install
```

### Run in Development
Start the local server with hot module replacement:
```bash
npm run dev
```
Open `http://localhost:5173/` in your browser.

### Build for Production
Verify compilation and output an optimized production bundle in the `/dist` directory:
```bash
npm run build
```
