dishDash/
├── public/
│   └── (favicon, index.html, static assets)
├── src/
│   ├── assets/          → images, logos, icons
│   ├── components/      → reusable small pieces (Header, Footer, Sidebar, Button, Card)
│   ├── pages/            → full page views (Home, Menu, Cart, About)
│   ├── layouts/          → wrapper components that combine Header+Sidebar+Footer around page content
│   ├── styles/           → global CSS, variables, themes
│   ├── App.jsx           → main component that decides overall layout/routes
│   └── main.jsx          → entry point, renders App into the DOM
└── package.json