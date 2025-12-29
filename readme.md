# 🚀 Tailwind CSS Setup with React + Vite

This repository contains my practice project where I connected **Tailwind CSS** with a **new React project created using Vite**.

---

## 📌 Step 1: Create a New React Project Using Vite

Run the following command in the terminal:

```bash
npm create vite@latest
```

### While setting up, choose the following options:

- **Project name**
  - Use only lowercase letters and hyphens (`-`)
  - Avoid uppercase letters, spaces, or special characters
  - Reason: the project name is also used as the **npm package name**, which must follow npm naming rules

- **Framework** → React  
- **Variant** → JavaScript  
- **rolldown-vite** → No  
- **Install dependencies and start now** → Yes  

---

## 📌 Step 2: Verify Project Creation

- A new folder with the project name will be created
- A default Vite + React page will open on the local server
- Verify that the page loads correctly

---

## 📌 Step 3: Stop the Development Server

Before installing Tailwind CSS, stop the running server:

```bash
Ctrl + C
```

---

## 📌 Step 4: Install Tailwind CSS

Navigate into your project folder and run:

```bash
npm install tailwindcss @tailwindcss/vite
```

---

## 📌 Step 5: Configure Vite for Tailwind CSS

Open `vite.config.js` and update it as shown below:

```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

---

## 📌 Step 6: Add Tailwind to CSS

Open the `index.css` file and add the following line at the top:

```css
@import "tailwindcss";
```

---

## ✅ Tailwind CSS Successfully Connected

Tailwind CSS is now successfully connected to the Vite + React project.  
You can start using Tailwind utility classes in your components.

### Example test:

```jsx
<h1 className="bg-green-400 text-black p-4 rounded-xl">
  Tailwind Successfully Connected
</h1>
```

---

## 🧠 Important Notes

- Always restart the development server after configuration changes:
  ```bash
  npm run dev
  ```
- In React JSX, use `className` instead of `class`
- Tailwind utility classes work only after proper configuration

---

## 📦 Tech Stack Used

- React
- Vite
- Tailwind CSS
- JavaScript
- npm

---
