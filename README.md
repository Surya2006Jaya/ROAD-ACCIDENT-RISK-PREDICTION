# Road Accident Risk Prediction System

![Road Accident Risk Prediction](https://img.shields.io/badge/AI-Machine%20Learning-blue.svg) ![Next.js](https://img.shields.io/badge/Next.js-14.2-black.svg) ![FastAPI](https://img.shields.io/badge/FastAPI-0.100+-green.svg) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-teal.svg)

A full-stack AI-powered web application that analyzes various environmental and behavioral factors to predict the risk level of road accidents. The system provides real-time risk assessments, detailed explanations for its predictions, and actionable safety recommendations to promote safer driving.

---

## 📌 Features

- **Real-Time Risk Prediction:** Input weather, traffic, local time, and driver behavior to get an instant accident risk level (Low, Medium, or High).
- **Explainable AI:** The system doesn't just provide a score—it clearly explains the *Reasons* for the risk assessment and provides targeted *Recommendations* for the driver.
- **Advanced Machine Learning Model:** Powered by a Random Forest Classifier trained on synthetic data comprising 15,000 samples, demonstrating precision in detecting high-risk scenarios.
- **Prediction History Tracking:** Past predictions are tracked and persistently stored via a local SQLite database, allowing users to review historical risk levels.
- **Analytics & Dashboard Visualization:** The comprehensive frontend dashboard visualizes trends using beautiful responsive charts powered by `recharts`. Features monthly accident overviews and heatmaps.

---

## 💻 Tech Stack

### Frontend
- **Framework:** [Next.js](https://nextjs.org/) (React 18)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Charts:** [Recharts](https://recharts.org/)

### Backend
- **Framework:** [FastAPI](https://fastapi.tiangolo.com/) (Python)
- **Machine Learning:** [Scikit-Learn](https://scikit-learn.org/), Pandas, NumPy
- **Model Serialization:** Joblib
- **Database:** SQLite3
- **ASGI Server:** Uvicorn

---

## 🚀 Getting Started

To get the project up and running locally, you must run both the backend API and the frontend client simultaneously.

### 1. Backend Setup

The backend serves the API endpoints and the ML model.

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Create and activate a virtual environment (optional but recommended):
   ```bash
   python -m venv venv
   # On Windows:
   venv\Scripts\activate
   # On MacOS/Linux:
   source venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Train the Machine Learning model (this will generate the `model.joblib` and metrics files):
   ```bash
   python train_model.py
   ```
5. Start the FastAPI development server:
   ```bash
   uvicorn main:app --reload
   ```
   *The backend will now run on `http://127.0.0.1:8000`*

---

### 2. Frontend Setup

The frontend consumes the API and powers the user dashboard.

1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install npm dependencies:
   ```bash
   npm install
   ```
3. Start the Next.js development server:
   ```bash
   npm run dev
   ```
   *The frontend will now run on `http://localhost:3000`*

---

## 📡 API Endpoints

- `POST /predict`: Submit environmental variables and receive risk prediction, probabilities, reasons, and safety recommendations.
- `GET /metrics`: Fetch the ML model's performance metrics (accuracy, precision, recall, f1-score).
- `GET /history`: Fetch the 10 most recent predictions made by the user.
- `GET /stats`: Retrieve aggregated statistics required for charting on the dashboard.

---

## 👨‍💻 Developer Notes

- The model uses synthetic generated data inside `train_model.py`. You can modify the generated distributions and the threshold logic in `calculate_risk`.
- Metrics are re-calculated and saved each time the model is trained, and dynamically loaded by FastAPI via lazily loading `model.joblib`. Ensure your model path is correctly resolved depending on where you execute Uvicorn.
