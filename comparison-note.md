# Bootstrap vs Plain CSS — Comparison Note

## Week 3 · Task 2 · AceAI — AI Interview Coach

---

### What Became Easier

Bootstrap's grid system (`col-md-6 col-lg-4`) made building a fully responsive 3-column feature layout trivial — what took custom media queries and flexbox calculations in Week 1 was done in minutes. Pre-built components like the navbar collapse, modal, accordion, and utility classes (`d-flex`, `gap-3`, `ms-auto`) eliminated entire blocks of JavaScript and CSS I had written manually before. Responsiveness was near-instant.

### What Became Harder

Customizing Bootstrap's default aesthetic required consistent overrides. The opinionated base styles — especially on forms, accordion buttons, and button colors — fought against the dark glassmorphism theme, demanding careful specificity management and extra `!important` declarations to avoid cascade conflicts.

### Speed & Verdict

Development was roughly 40% faster overall. Bootstrap is ideal for rapid, consistent, production-ready layouts. Plain CSS offers more creative freedom but at the cost of time. The right choice depends on the project's deadline versus its design uniqueness requirements.

---

### Framework Components Used (5+)

| # | Component | Usage |
|---|-----------|-------|
| 1 | **Navbar** | Fixed-top responsive nav with hamburger collapse |
| 2 | **Cards** | Feature cards, pricing cards, testimonial cards |
| 3 | **Buttons** | CTA buttons with Bootstrap `btn` variants |
| 4 | **Modal** | Sign Up modal triggered by hero & nav buttons |
| 5 | **Forms** | Contact form & modal form with Bootstrap validation classes |
| 6 | **Accordion** | FAQ section built with Bootstrap accordion component |
| 7 | **Grid** | Responsive 12-column grid throughout all sections |

---

*Project: AceAI — AI Interview Coach Landing Page*  
*Framework: Bootstrap 5.3.3 + Bootstrap Icons 1.11.3*  
*Assignment: Week 3, Task 2 — Build with a CSS Framework*
