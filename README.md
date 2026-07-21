<div align="center">
  
  # 🌌 Atrayee Das — Personal Portfolio
  
  **A premium, conversion-focused personal portfolio website.**  
  Built with performance, modern aesthetics, and interactive 3D elements in mind.
  
  [![Live Demo](https://img.shields.io/badge/Live-Demo-7c5cfc?style=for-the-badge)](#)
  [![Tech Stack](https://img.shields.io/badge/Stack-HTML5%20%7C%20CSS3%20%7C%20JS-1f2328?style=for-the-badge)](#)
  
</div>

---

## ✨ Key Features

- **Premium Dark UI**: Sleek, high-contrast, modern glassmorphism design.
- **Three.js 3D Backgrounds**: Interactive particle systems and floating geometry.
- **GSAP Animations**: Fluid, physics-based scroll-triggered reveals and transitions.
- **Magnetic Cursor**: Custom interactive cursor that morphs over links and buttons.
- **3D Card Tilt**: Immersive hover effects utilizing `preserve-3d` CSS and custom math.
- **Job Simulations Section**: Showcases virtual experience from Forage (Goldman Sachs, JPMorgan, etc.).
- **Fully Responsive**: Flawless experience across desktop, tablet, and mobile.

---

## 🏗️ Visual Architecture

```mermaid
graph TD
    A[Client Browser] -->|HTTP Request| B(Local Node / Python Server)
    B -->|Serves Static Files| C{Portfolio Engine}
    
    C --> D[HTML5 Structure]
    C --> E[CSS3 Design System]
    C --> F[JavaScript Logic]
    
    D --> D1(Semantic Tags)
    D --> D2(BEM-inspired Classes)
    
    E --> E1(CSS Variables / Theming)
    E --> E2(Responsive Grid / Flexbox)
    E --> E3(Glassmorphism & Gradients)
    
    F --> F1(Three.js - WebGL Rendering)
    F --> F2(GSAP - Scroll Animations)
    F --> F3(DOM Manipulation & Interactions)
    
    style A fill:#7c5cfc,stroke:#fff,stroke-width:2px,color:#fff
    style C fill:#1f2328,stroke:#7c5cfc,stroke-width:2px,color:#fff
```

---

## 📁 Folder Architecture

```text
Atrayee-Portfolio/
├── 📂 assets/
│   └── 📂 images/
│       └── 🖼️ portrait.png       # High-res profile image
├── 📂 css/
│   └── 🎨 style.css            # Custom design system & animations
├── 📂 js/
│   └── 📜 script.js            # Three.js logic & GSAP triggers
├── 📄 index.html               # Main semantic document
├── ⚙️ local-server.js                # Node.js local development server
├── 🐍 local-server.py                # Python local development server
├── 📝 .gitignore               # Git ignore rules
└── 📖 README.md                # Project documentation
```

---

## 🚀 How to Run Locally

Follow these steps to run the portfolio on your own machine:

**1. Clone the repository:**
```bash
git clone https://github.com/abhranilsingharoy-cloud/Atrayee-Portfolio.git
```

**2. Navigate into the project folder:**
```bash
cd Atrayee-Portfolio
```

**3. Start a local server:**
Because the site uses 3D libraries (Three.js), opening `index.html` directly might block some features due to browser CORS policies. Use one of the provided servers instead:

*Option A: Using Node.js (Recommended)*
```bash
node local-server.js
```

*Option B: Using Python*
```bash
python local-server.py
```

**4. View the site:**
Open your browser and navigate to: [http://localhost:4000](http://localhost:4000)

---

<div align="center">
  <p><i>Design and Built by Atrayee Das</i></p>
</div>

