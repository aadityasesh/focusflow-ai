# FocusFlow AI 🧠✨

> A next-generation cognitive productivity engine that transforms unstructured thoughts into actionable strategic plans instantly.

![FocusFlow Banner](https://via.placeholder.com/1200x600/0f172a/38bdf8?text=FocusFlow+AI+Preview)
*(Note: You can replace this link with a screenshot of your app later!)*

## 🚀 Overview
FocusFlow AI solves "analysis paralysis" by using **Google's experimental Gemini 3 Flash-Preview model** to analyze brain dumps and categorize them into Summaries, Action Plans, or Tasks. 

Built with a **Glassmorphism UI** philosophy, it features a distraction-free, local-first architecture designed for deep work.

## 🛠️ Tech Stack
* **Core:** React 19, TypeScript, Vite
* **AI Engine:** Google Gemini 3 Flash-Preview (Experimental High-Throughput Tier)
* **Styling:** Tailwind CSS (JIT), PostCSS, Custom Glassmorphism Utilities
* **State:** React Hooks & LocalStorage Persistence

## ✨ Key Features
* **⚡ Sub-200ms Inference:** Optimized specifically for the Gemini 3 Flash model.
* **🎨 Glassmorphic UI:** Modern, translucent interface with dynamic blurring.
* **🔒 Local-First:** Data persists locally; no external database required.
* **📱 Responsive:** Fully adaptive layout for mobile and desktop.

## 📦 How to Run Locally

1.  **Clone the repository**
    ```bash
    git clone [https://github.com/aadityasesh/focusflow-ai.git](https://github.com/aadityasesh/focusflow-ai.git)
    cd focusflow-ai
    ```

2.  **Install Dependencies**
    ```bash
    npm install
    ```

3.  **Setup Environment**
    Create a `.env` file in the root folder and add your Google AI Key:
    ```env
    VITE_GEMINI_API_KEY=your_api_key_here
    ```

4.  **Run the App**
    ```bash
    npm run dev
    ```

---
*Created by Aditya Sharma*
