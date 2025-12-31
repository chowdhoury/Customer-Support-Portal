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
