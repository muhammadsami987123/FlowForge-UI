# FlowForge UI: Visual AI Workflow Builder 🚀

<div align="center">
  <img src="https://raw.githubusercontent.com/FlowForge/flowforge-logo/main/flowforge-light.svg" alt="FlowForge Logo" width="300"/>
  <br/>
  <h3>Empowering Developers to Build, Deploy, and Manage AI Pipelines Visually</h3>
  <p>
    A powerful and intuitive visual workflow builder for creating, managing, and executing AI pipelines with ease.
    Designed for rapid prototyping and seamless deployment of AI-driven processes.
  </p>
  <p>
    <a href="#key-features">✨ Features</a> •
    <a href="#technologies-used">🛠️ Tech Stack</a> •
    <a href="#setup-instructions">🚀 Getting Started</a> •
    <a href="#usage">💡 Usage</a> •
    <a href="#contribution-guidelines">🤝 Contributing</a>
  </p>
</div>

---

## Developed By 🧑‍💻

**Muhammad Sami** - *Initial development and project creation.*

---

## 🌟 Project Overview

FlowForge UI is a cutting-edge web application that redefines how AI pipelines are conceptualized and executed. By offering a visual, drag-and-drop interface, it abstracts the complexities of AI workflow development, making it accessible to a wider range of users, from data scientists to developers. Our mission is to provide a seamless environment where intricate AI models and data processing steps can be orchestrated with unparalleled ease and efficiency.

The platform is built around a highly interactive canvas where users can assemble pipelines using a diverse library of pre-defined blocks. These blocks, categorized into Input, AI, Utility, and Output types, serve as the fundamental building blocks of any AI workflow. The intuitive nature of the visual editor, powered by `@xyflow/react` (React Flow), ensures that users can focus on the logic and flow of their AI processes rather than getting bogged down in coding minutiae.

Beyond just building, FlowForge UI also provides a robust execution engine that processes and manages the flow of data through these interconnected blocks. This allows for real-time simulation and deployment of AI models, fostering an environment of rapid iteration and innovation. Coupled with a modern technology stack, including Next.js, React 19, TypeScript, and Tailwind CSS, FlowForge UI stands as a beacon for the future of AI development.

## ✨ Key Features

Here's what makes FlowForge UI an indispensable tool for AI workflow management:

-   **Visual Workflow Editor** 🎨
    -   An interactive and highly responsive canvas, built on the robust `@xyflow/react` (React Flow) library, for designing and visualizing complex data and AI pipelines.
    -   Drag-and-drop functionality allows for intuitive placement and connection of various workflow blocks.

-   **Drag-and-Drop Block Library** 📦
    -   A rich library of pre-defined, categorized blocks (Input, AI, Utility, Output) ready to be integrated into your workflows.
    -   Easily extendable architecture to add custom blocks for specialized tasks.

-   **Customizable Nodes** ⚙️
    -   Leverages custom-defined node components for enhanced visual representation and bespoke functionality within the workflows.
    -   Each node can be configured with specific parameters via a dedicated settings panel.

-   **AI Pipeline Integration** 🧠
    -   Dedicated AI blocks that simulate AI responses, natural language processing, image recognition, and other AI processing tasks.
    -   Forms the core for building sophisticated AI-driven solutions.

-   **Robust Workflow Execution Engine** ⚡
    -   A custom-built, efficient engine (`workflowEngine.ts`) responsible for orchestrating the execution logic of designed workflows.
    -   Manages data flow, logic transitions, and error handling between interconnected blocks.

-   **Secure User Authentication (Clerk)** 🔒
    -   Seamless and secure user sign-in and sign-up processes powered by Clerk, ensuring data privacy and access control.
    -   Integrates effortlessly with Next.js for a smooth authentication experience.

-   **Intuitive Dashboard** 📊
    -   A central hub for users to view, organize, create, and manage all their AI workflows.
    -   Provides quick access and an overview of active and saved projects.

-   **Dynamic Workflow Pages** 🔗
    -   Each created workflow is assigned a unique dynamic URL, allowing for individual access, sharing, and collaborative editing.
    -   Enhances project organization and accessibility.

-   **Modern & Responsive UI/UX** 📱
    -   Crafted with Next.js, React 19, TypeScript, Tailwind CSS, and Radix UI for a fast, accessible, and visually appealing experience across all devices.
    -   Ensures a consistent and delightful user journey.

-   **Global State Management (Zustand)** 🌐
    -   Efficient and reactive application-wide state management using Zustand, providing a streamlined and performant user interface.
    -   Optimized for handling complex interactions within the workflow canvas.

-   **Rich Iconography (Lucide React)** 🖼️
    -   Integrated with Lucide React for a consistent, high-quality, and extensive icon set that enhances usability and aesthetic appeal throughout the application.

## 🛠️ Technologies Used

FlowForge UI is built on a cutting-edge and highly performant web development stack, leveraging the latest advancements in frontend engineering:

-   **Frontend Framework:** <img alt="Next.js" src="https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white" height="20"/> (v16.0.3)
    -   Provides server-side rendering, static site generation, and API routes for a robust and scalable application.
-   **JavaScript Library:** <img alt="React" src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" height="20"/> (v19.2.0)
    -   The foundation for building dynamic and interactive user interfaces.
-   **Language:** <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" height="20"/> (v5)
    -   Ensures type safety, improves code quality, and enhances developer experience.
-   **Styling:**
    -   <img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" height="20"/> (v4): A utility-first CSS framework for rapidly building custom designs.
    -   <img alt="PostCSS" src="https://img.shields.io/badge/PostCSS-DD3A0A?style=for-the-badge&logo=postcss&logoColor=white" height="20"/>: A tool for transforming CSS with JavaScript.
    -   `class-variance-authority`, `clsx`, `tailwind-merge`: For elegant and efficient class management and conditional styling.
    -   `tw-animate-css`: Enhances UI with smooth and performant animations.
-   **UI Components:** <img alt="Radix UI" src="https://img.shields.io/badge/Radix_UI-161618?style=for-the-badge&logo=radix-ui&logoColor=white" height="20"/>
    -   Accessible, unstyled primitives for building high-quality design systems.
-   **Icons:** <img alt="Lucide React" src="https://img.shields.io/badge/Lucide_React-24292E?style=for-the-badge&logo=lucide&logoColor=white" height="20"/> (v0.554.0)
    -   A beautiful, simply designed icon set for React applications.
-   **Workflow Visualization:** <img alt="React Flow" src="https://img.shields.io/badge/React_Flow-0072E7?style=for-the-badge&logo=react-flow&logoColor=white" height="20"/> (@xyflow/react v12.9.3)
    -   A powerful library for building node-based editors and interactive diagrams.
-   **Authentication:** <img alt="Clerk" src="https://img.shields.io/badge/Clerk-6B46C1?style=for-the-badge&logo=clerk&logoColor=white" height="20"/> (@clerk/nextjs v6.35.4)
    -   A complete user management platform for React, Next.js, and more.
-   **State Management:** <img alt="Zustand" src="https://img.shields.io/badge/Zustand-393939?style=for-the-badge&logo=zustand&logoColor=white" height="20"/> (v5.0.8)
    -   A small, fast, and scalable bear-necessities state-management solution.
-   **Linting:** <img alt="ESLint" src="https://img.shields.io/badge/ESLint-4B32C3?style=for-the-badge&logo=eslint&logoColor=white" height="20"/> (v9)
    -   Ensures code consistency and catches errors early in the development cycle.

## 📁 Project Structure

The project maintains a clean and modular structure, primarily leveraging Next.js App Router conventions within the `src/` directory.

```
FlowForge UI/
├── .cursor/
├── .gitignore
├── .specify/
├── public/                     # 🌐 Static assets (images, fonts)
├── src/
│   ├── app/                    # 🚀 Next.js App Router (pages, layouts, routes)
│   │   ├── (auth)/             # 🔒 Authentication routes (sign-in, sign-up)
│   │   ├── dashboard/          # 📊 User dashboard page
│   │   ├── workflow/[id]/      # 📝 Dynamic workflow editing pages
│   │   ├── layout.tsx          # 🎨 Root layout component
│   │   └── page.tsx            # 🏠 Main landing page
│   ├── components/             # 🧩 Reusable React components
│   │   ├── canvas/             # 🖼️ React Flow canvas components
│   │   │   ├── nodes/          # 🛠️ Custom node definitions
│   │   │   └── FlowCanvas.tsx  # 🎨 Main workflow canvas
│   │   ├── sidebar-left/       # ⬅️ Left sidebar components
│   │   │   └── BlockLibrary.tsx# 📦 Draggable block library
│   │   ├── sidebar-right/      # ➡️ Right sidebar components
│   │   │   └── SettingsPanel.tsx# ⚙️ Node/workflow settings
│   │   ├── topbar/             # ⬆️ Top navigation bar components
│   │   │   └── RunButton.tsx   # ▶️ Workflow execution button
│   │   └── ui/                 # ✨ Generic UI components (Radix + Tailwind)
│   ├── lib/                    # 📚 Utility functions and core logic
│   │   ├── utils.ts            # 💡 General utilities
│   │   └── workflowEngine.ts   # 🧠 Workflow execution engine
│   ├── store/                  # 🚦 Global application state management
│   │   └── useStore.ts         # 🐻 Zustand store for React Flow
│   └── types/                  # 📝 TypeScript type definitions
│       ├── block.ts            # 🧱 Block type enums and interfaces
│       └── ...
├── next.config.ts              # ⚙️ Next.js configuration
├── package.json                # 📦 Project metadata and dependencies
├── postcss.config.mjs          # 🎨 PostCSS configuration
├── eslint.config.mjs           # 🔎 ESLint configuration
├── tsconfig.json               # 🔵 TypeScript configuration
└── README.md                   # 📄 This README file
```

## 🚀 Setup Instructions

Follow these steps to get your FlowForge UI development environment up and running:

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-repo/flowforge-ui.git
    cd "FlowForge UI" # Note: The directory name includes a space, so it's quoted
    ```

2.  **Install dependencies:**
    Use your preferred package manager:
    ```bash
    npm install
    # or yarn install
    # or pnpm install
    ```

3.  **Set up environment variables:**
    Create a `.env.local` file in the root directory (`D:/FlowForge UI/`) and add your Clerk environment variables. These are crucial for user authentication.

    ```dotenv
    NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_... # Replace with your Clerk Publishable Key
    CLERK_SECRET_KEY=sk_test_...             # Replace with your Clerk Secret Key
    ```
    You can obtain these keys from your [Clerk Dashboard](https://dashboard.clerk.com/) after setting up a new application.

4.  **Run the development server:**
    Start the Next.js development server:
    ```bash
    npm run dev
    # or yarn dev
    # or pnpm dev
    ```
    Open your browser and navigate to [http://localhost:3000](http://localhost:3000) to see the application in action.

5.  **Build for production:**
    To create an optimized production build of the application:
    ```bash
    npm run build
    # or yarn build
    # or pnpm build
    ```

6.  **Start production server:**
    After a successful build, you can serve the production application:
    ```bash
    npm run start
    # or yarn start
    # or pnpm start
    ```

## 💡 Usage

FlowForge UI is designed for an intuitive user experience:

-   **Dashboard Navigation:** Upon signing in, you'll be directed to the dashboard. Here, you can view existing workflows or kickstart a new project.
-   **Workflow Creation:**
    -   Enter the visual editor to begin building.
    -   Drag and drop various `BlockType` elements (Input, AI, Utility, Output) from the left sidebar onto the canvas.
    -   Connect blocks by dragging edges between their ports to define the flow of data.
    -   Select any block to open the right-hand settings panel and configure its unique properties and parameters.
-   **Workflow Execution:**
    -   Once your pipeline is designed, click the "Run" button located in the top bar to simulate the execution of your AI workflow.
    -   Observe the data processing and AI responses as they flow through your interconnected blocks.
-   **User Account Management:**
    -   Securely manage your profile and created workflows through your authenticated Clerk account.

## 🤝 Contribution Guidelines

We warmly welcome contributions to the FlowForge UI project! Whether you're fixing bugs, adding new features, or improving documentation, your efforts are highly appreciated. Please follow these guidelines to ensure a smooth contribution process:

-   **Fork the Repository:** Begin by forking the main `FlowForge UI` repository to your personal GitHub account.
-   **Create a New Branch:** For every new feature or bug fix, create a dedicated branch from the `master` branch. Use descriptive names like `feature/add-new-image-block` or `fix/connection-issue`.
-   **Code Standards:** We adhere to strict code quality standards enforced by <img alt="ESLint" src="https://img.shields.io/badge/ESLint-4B32C3?style=for-the-badge&logo=eslint&logoColor=white" height="15"/>. Before submitting a pull request, ensure your code passes all linting checks by running `npm run lint`.
-   **Meaningful Commit Messages:** Write clear, concise, and atomic commit messages that accurately describe the purpose and scope of your changes.
-   **Testing:** If applicable, add or update tests to cover your changes. Ensure all existing tests pass.
-   **Pull Requests:** Submit your pull requests to the `master` branch of the original repository. Provide a detailed explanation of your changes, including why they were made and how they address the issue or enhance the feature. Include screenshots or GIFs if your changes involve UI modifications.

Your contributions help make FlowForge UI better for everyone! Thank you for being a part of our community.

---
