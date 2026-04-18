import re

css_path = r'i:\xampp\htdocs\laclasedigital_nvo\css\main.css'

with open(css_path, 'r', encoding='utf-8') as f:
    css = f.read()

# Replace :root with the light theme colors from [data-theme="light"]
# We will just append the override to the end of the file which is safer and ensures it overrides properly!
# No need to parse root.

append_css = """
/* ==============================================================
   DESIGN 1 OVERRIDES
   ============================================================== */
:root {
  /* Colors - Light Theme (default now) */
  --color-bg-primary: #ffffff;
  --color-bg-secondary: #f4f7f9;
  --color-bg-card: #ffffff;
  --color-bg-glass: rgba(0, 0, 0, 0.03);
  --color-border-glass: rgba(0, 0, 0, 0.08);

  --color-text-primary: #0f172a;
  --color-text-secondary: #334155;
  --color-text-muted: #64748b;

  --color-accent-violet: #0c5c94;
  --color-accent-violet-light: #0a4a7a;
  --color-accent-cyan: #0092cc;
  --color-accent-cyan-light: #006a99;
  --color-accent-green: #10b981;
  --color-accent-green-light: #6ee7b7;
  --color-accent-amber: #f59e0b;
  --color-accent-blue: #1e3a8a;

  --gradient-primary: linear-gradient(135deg, #0c5c94 0%, #00aeef 100%);
  --gradient-hero: linear-gradient(160deg, #f8fafc 0%, #e2e8f0 100%);
  --gradient-card: linear-gradient(145deg, rgba(255, 255, 255, 1) 0%, rgba(220, 240, 255, 0.5) 100%);
  --gradient-cta: #0f172a; /* Solid dark button */

  /* Navbar backgrounds */
  --navbar-bg-scrolled: rgba(255, 255, 255, 0.95);
  --navbar-mobile-bg: rgba(255, 255, 255, 0.98);
  --dropdown-bg: rgba(255, 255, 255, 0.98);

  /* Typography */
  --font-heading: 'Outfit', sans-serif;
  --font-body: 'Inter', sans-serif;
  --text-xs: 0.75rem;
  --text-sm: 0.875rem;
  --text-base: 1rem;
  --text-lg: 1.125rem;
  --text-xl: 1.25rem;
  --text-2xl: 1.5rem;
  --text-3xl: 1.875rem;
  --text-4xl: 2.25rem;
  --text-5xl: 3rem;
  --text-6xl: 3.75rem;

  /* Shadows */
  --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.08);
  --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.08);
  --shadow-lg: 0 20px 40px -5px rgba(0, 0, 0, 0.05);
  --shadow-xl: 0 20px 50px -5px rgba(0, 0, 0, 0.12);
}

.theme-toggle { display: none !important; }

/* Custom Hero Layout */
.hero__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  gap: var(--space-8);
}
@media (max-width: 900px) {
  .hero__grid { grid-template-columns: 1fr; }
  .hero__visual { order: -1; margin-bottom: var(--space-8); }
}

.hero__visual {
  position: relative;
  width: 100%;
}

.hero__shape {
  position: absolute;
  z-index: -1;
}
.hero__shape--1 {
  width: 100%; height: 100%;
  background: var(--color-accent-blue);
  top: -10%; left: 10%;
  clip-path: polygon(0 0, 100% 0, 100% 80%, 20% 100%);
}
.hero__shape--2 {
  width: 100%; height: 100%;
  background: var(--color-accent-cyan-light);
  top: 10%; right: -10%;
  clip-path: polygon(20% 0, 100% 20%, 80% 100%, 0 100%);
  opacity: 0.5;
}
.hero__shape--3 {
  width: 50%; height: 50%;
  background: var(--color-accent-green-light);
  bottom: -5%; right: -5%;
  clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%);
  opacity: 0.8;
}

.hero__visual-img {
  border-radius: var(--border-radius-xl);
  box-shadow: var(--shadow-xl);
  position: relative;
  z-index: 2;
  width: 100%; /* Ensure it does not overflow */
}

/* Updated Stats Layout */
.hero__stats {
  display: flex !important;
  gap: var(--space-6) !important;
  margin-top: var(--space-12) !important;
  padding-top: var(--space-8) !important;
  border-top: none !important;
  flex-direction: row;
}

@media (max-width: 768px) {
  .hero__stats {
    flex-direction: column;
    gap: var(--space-4) !important;
    padding-top: var(--space-4) !important;
  }
}

.hero__stat {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}
.hero__stat-icon {
  display: flex;
  align-items: center;
  justify-content: center;
}
.hero__stat-number {
  font-size: var(--text-2xl) !important;
  color: var(--color-text-primary) !important;
  background: none !important;
  -webkit-text-fill-color: var(--color-text-primary) !important;
}
.hero__stat-label {
  font-size: var(--text-xs) !important;
  line-height: 1.2;
}

/* Card Redesign */
.card {
  border-radius: 24px !important;
  box-shadow: var(--shadow-lg) !important;
  border: none !important;
  background: var(--color-bg-card) !important;
}
.card--image .card__body {
  background: linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(230, 246, 255, 0.4) 100%) !important;
  border-radius: 0 0 24px 24px !important;
}
.card__img { border-radius: 24px 24px 0 0 !important; }
.btn--pill {
  background: #0f172a !important;
  color: white !important;
  border-radius: 50px !important;
  padding: 10px 24px !important;
  font-weight: 500 !important;
  text-decoration: none !important;
  display: inline-flex !important;
}
.text-dark {
  color: #0c2340 !important;
}

/* Button override */
.btn--primary.btn--pill {
  background: #0f172a !important;
  color: white !important;
  box-shadow: none !important;
  animation: none !important;
}
.btn--primary.btn--pill:hover {
  background: #1e293b !important;
  transform: translateY(-2px);
}
"""

with open(css_path, 'a', encoding='utf-8') as f:
    f.write(append_css)

print("CSS Overrides injected.")
