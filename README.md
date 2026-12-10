# ResearchMate AI 🔬

An AI-powered autonomous research assistant that uses multiple AI agents to search, analyze, fact-check, and generate structured research reports.

## 🚀 Features

- **AI Research Planner:** Breaks research topics into manageable tasks.
- **Web Research:** Collects information using Tavily Search.
- **AI Analyzer:** Analyzes collected information.
- **Fact Checker:** Reviews generated findings.
- **Report Generator:** Creates structured research reports.
- **Interactive Dashboard:** React-based user interface.

## 🛠️ Tech Stack

**Frontend**
- React.js
- Vite
- CSS
- Axios
- React Markdown
- Lucide React

**Backend**
- Python
- FastAPI
- LangGraph
- LangChain
- OpenRouter
- Tavily Search

## 🏗️ Project Structure

```text
researchmate-ai/
├── backend/
│   ├── agents/
│   ├── tools/
│   ├── workflow/
│   ├── main.py
│   └── requirements.txt
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Jeevana4545283/researchmate-ai.git
cd researchmate-ai
```

### 2. Backend Setup

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
```

Create a `.env` file inside the backend folder:

```env
OPENROUTER_API_KEY=your_openrouter_api_key
TAVILY_API_KEY=your_tavily_api_key
```

Start the backend:

```bash
uvicorn main:app --reload
```

Backend URL: http://127.0.0.1:8000

API Documentation: http://127.0.0.1:8000/docs

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL: http://localhost:5173

## 🔄 Research Workflow

1. Planner – Plans the research task.
2. Researcher – Searches the web for relevant information.
3. Analyzer – Analyzes collected information.
4. Fact Checker – Reviews research findings.
5. Report Generator – Generates the final report.

## 🔐 Environment Variables

Keep API keys private. Never upload `.env` files to GitHub.

## 👩‍💻 Author

**Sapavath Jeevana**

GitHub: https://github.com/Jeevana4545283

## 📌 Future Improvements

- Real-time agent execution tracking
- PDF report downloads
- Improved source verification
- Deployment and cloud hosting

---

⭐ If you find this project interesting, consider giving it a star!