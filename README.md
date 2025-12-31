# 🎫 Customer Support Zone

A modern and interactive customer support ticket management system built with React. This application helps support teams efficiently manage, track, and resolve customer tickets with an intuitive drag-and-drop workflow.

![Customer Support Zone](https://i.ibb.co/placeholder.png)

## 🌐 Live Demo

**[View Live Project](https://customers-support-tickets.netlify.app/)**

--

## 📋 Project Overview

Customer Support Zone is a comprehensive ticket management dashboard that enables support teams to:

- View all incoming customer support tickets
- Track ticket priorities (High, Medium, Low)
- Move tickets through different stages (New → In Progress → Resolved)
- Monitor real-time statistics with visual progress indicators
- Manage customer inquiries efficiently with toast notifications

---

## 🚀 Core Features

✅ **Dynamic Ticket Management** - Display and manage customer support tickets with detailed information  
✅ **Task Status Tracking** - Move tickets to "In Progress" status with duplicate prevention  
✅ **Resolution Workflow** - Mark tickets as resolved and track completed tasks  
✅ **Real-time Statistics** - Visual dashboard showing total tickets, in-progress, and resolved counts  
✅ **Priority Indicators** - Color-coded priority badges (High, Medium, Low)  
✅ **Toast Notifications** - Real-time feedback for all user actions  
✅ **Responsive Design** - Fully optimized for mobile, tablet, and desktop devices  
✅ **Modern UI/UX** - Clean and professional interface with smooth interactions

---

## 💻 Technologies Used

- **React 19.1.1** - Modern JavaScript library for building user interfaces
- **Vite 7.1.7** - Next-generation frontend build tool
- **Tailwind CSS 4.1.13** - Utility-first CSS framework for rapid UI development
- **DaisyUI 5.1.18** - Tailwind CSS component library
- **React Toastify 11.0.5** - Beautiful toast notifications

---

## 📦 Dependencies

### Production Dependencies

```json
{
  "@tailwindcss/vite": "^4.1.13",
  "react": "^19.1.1",
  "react-dom": "^19.1.1",
  "react-toastify": "^11.0.5",
  "tailwindcss": "^4.1.13"
}
```

### Development Dependencies

```json
{
  "@eslint/js": "^9.36.0",
  "@types/react": "^19.1.13",
  "@types/react-dom": "^19.1.9",
  "@vitejs/plugin-react": "^5.0.3",
  "daisyui": "^5.1.18",
  "eslint": "^9.36.0",
  "eslint-plugin-react-hooks": "^5.2.0",
  "eslint-plugin-react-refresh": "^0.4.20",
  "globals": "^16.4.0",
  "vite": "^7.1.7"
}
```

---

## 🛠️ Installation & Setup

Follow these steps to run the project locally:

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn package manager

### Step 1: Clone the Repository

```bash
git clone https://github.com/yourusername/b12a7-customer-support-zone-chowdhoury.git
cd b12a7-customer-support-zone-chowdhoury
```

### Step 2: Install Dependencies

```bash
npm install
```

or

```bash
yarn install
```

### Step 3: Run the Development Server

```bash
npm run dev
```

or

```bash
yarn dev
```

The application will open at `http://localhost:5173/`

### Step 4: Build for Production

```bash
npm run build
```

or

```bash
yarn build
```

### Step 5: Preview Production Build

```bash
npm run preview
```

or

```bash
yarn preview
```

---

## 📁 Project Structure

```
customer-support-zone/
├── public/
│   └── tickets.json          # Sample ticket data
├── src/
│   ├── assets/               # Images and static assets
│   ├── Components/
│   │   ├── CustomerTicket/   # Individual ticket card component
│   │   ├── Footer/           # Footer component
│   │   ├── Hero/             # Hero section with statistics
│   │   ├── Nav/              # Navigation bar
│   │   ├── ResolvedCard/     # Resolved ticket card
│   │   ├── TaskStatusCard/   # In-progress ticket card
│   │   └── Tickets/          # Main tickets container
│   ├── App.jsx               # Main application component
│   ├── App.css               # Application styles
│   ├── main.jsx              # Application entry point
│   └── index.css             # Global styles
├── index.html                # HTML template
├── package.json              # Project dependencies
├── vite.config.js            # Vite configuration
└── README.md                 # Project documentation
```

---

## 🎯 Key Functionalities

### Ticket Workflow

1. **View Tickets** - All new tickets are displayed in the main grid
2. **Move to In-Progress** - Click "View" to move a ticket to the Task Status section
3. **Resolve Ticket** - Click "Resolve" to mark the ticket as completed
4. **Track Progress** - Monitor statistics in real-time through the dashboard

### State Management

- **Lifting State Up** pattern for sharing state between components
- `useState` hook for managing ticket states (in-progress and resolved)
- Props drilling for passing data and handlers to child components

---

## 🔗 Resources & Links

- **Live Project**: [https://customers-support-tickets.netlify.app/](https://customers-support-tickets.netlify.app/)
- **GitHub Repository**: [Add your repository link here]
- **React Documentation**: [https://react.dev/](https://react.dev/)
- **Tailwind CSS**: [https://tailwindcss.com/](https://tailwindcss.com/)
- **DaisyUI**: [https://daisyui.com/](https://daisyui.com/)

---

## 📝 License

This project is part of Programming Hero's React learning module.

---

## 👨‍💻 Developer

**Chowdhoury**  
Programming Hero - Batch 12 Assignment 7

---

## 🙏 Acknowledgments

Special thanks to Programming Hero for the project requirements and guidance.

---

<details>
<summary><h2>📚 React Concepts Reference</h2></summary>

## 1. What is JSX, and why is it used?

The full form of JSX is Javascript XML. It is used to write code in React. It allows developers to write HTML-like code inside JavaScript, which makes the UI structure more readable and easier to visualize.

### Without JSX

```
React.createElement("h1", null, "Hello World");
```

### With JSX

```
<h1>Hello World</h1>;
```

## 2. What is the difference between State and Props?

### Difference Between State and Props

| Feature    | State                                                            | Props                                                           |
| ---------- | ---------------------------------------------------------------- | --------------------------------------------------------------- |
| Definition | State represents **mutable data** managed inside a component.    | Props are **read-only inputs** passed from a parent component.  |
| Ownership  | Owned and managed by the component itself.                       | Passed **from parent to child**.                                |
| Usage      | Used for dynamic, interactive data (e.g., form inputs, toggles). | Used for configuration and passing data (e.g., labels, styles). |

## 3. What is the useState hook, and how does it work?

`useState` is a React hook that allows functional components to have state.

```javascript
const [state, setState] = useState(initialValue);
```

- **state** → Current value of the state.
- **setState** → Function to update the state.
- **initialValue** → Starting value of the state.

### Example

```javascript
import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increase</button>
    </div>
  );
}
```

## 4. How can you share state between components in React?

1. **Lifting State Up** – Move the state to the nearest common parent and pass it via props.

```javascript
function Parent() {
  const [value, setValue] = useState("");
  return (
    <>
      <ChildInput value={value} setValue={setValue} />
      <ChildDisplay value={value} />
    </>
  );
}
```

2. **Context API** – Use `createContext` and `useContext` for global state.

```javascript
const AppContext = createContext();
function Parent() {
  const [user, setUser] = useState("Alice");
  return (
    <AppContext.Provider value={{ user, setUser }}>
      <Child />
    </AppContext.Provider>
  );
}
function Child() {
  const { user } = useContext(AppContext);
  return <p>User: {user}</p>;
}
```

3. **State Management Libraries** – For complex apps, use Redux, Zustand, or Recoil.

## 5. How is event handling done in React?

Here's a **short and clean version** of your Event Handling section for a README:

Event handling in React is similar to HTML but uses **camelCase** syntax and **functions** instead of strings.

### Example

```javascript
function Button() {
  const handleClick = () => {
    alert("Button clicked!");
  };

  return <button onClick={handleClick}>Click Me</button>;
}
```

**Key Points:**

- Events use **camelCase**: `onClick`, `onChange`, etc.
- Handlers are passed as **functions**, not strings.
- React uses **Synthetic Events** for cross-browser compatibility.

</details>
