Mini-Storefront Project 🛒

This project is a small, fully functional storefront application built with Next.js App Router and React, styled using Tailwind CSS. It demonstrates key React concepts, including state management, effects with cleanup, conditional rendering, and client/server component architecture.

⚙️ Setup and Execution

Follow these steps to clone the repository and run the application locally.

    Clone the Repository
    Bash

git clone [YOUR_GITHUB_REPO_URL]
cd mini-storefront

Install Dependencies
Bash

npm install

Run the Development Server
Bash

    npm run dev

    View the Application

    Open your browser and navigate to: http://localhost:3000

🧠 Project Architecture & Key Features

    Structure: All application code is housed in the src/ directory, with components located in src/app/components and the API route at src/app/api/products/route.js.

    Data Flow: Catalog.jsx is the main Client Component, responsible for lifting all state (products, filters, cartItems) and managing data flow via props and callbacks.

    Inventory Simulation: Product stock levels are simulated using a setInterval loop in Catalog.jsx with proper cleanup (clearInterval), randomly decrementing stock every 5 seconds.

    Filtering: The CategoryFilter and PriceFilter are implemented as controlled components that update the central state in Catalog.jsx.