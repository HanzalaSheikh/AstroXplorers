
````markdown
<p align="center">
  <img src="https://github.com/HanzalaSheikh/AstroXplorers/blob/main/banner.jpg" alt="AstroXplorers Banner" width="100%">
</p>

<h1 align="center">🌌 Exoplanet Classification System</h1>

<p align="center">
  A full-stack project designed to <b>classify exoplanets</b> using Machine Learning on the backend (FastAPI) and visualize insights on an interactive dashboard (React + Vite).
</p>

---

## 🧾 Overview

> “Exploring worlds beyond our solar system — one prediction at a time.”

This project combines **FastAPI (Python)** for serving a trained ML model and **React (Vite)** for the frontend dashboard.  
It allows users to input planetary data, run predictions, and visualize performance metrics.

---

## 🧩 Tech Stack

| Layer | Technology |
|-------|-------------|
| **Frontend** | React, Vite, JavaScript, CSS Modules |
| **Backend** | FastAPI, Python 3.11+, Uvicorn |
| **ML / Data** | Scikit-learn, Pandas, NumPy, Pickle |
| **Dev Tools** | VS Code, Git, Node.js, Virtual Environment |

---

## ⚙️ Backend Setup (FastAPI)

### 1️⃣ Create a virtual environment
```bash
python -m venv venv
source venv/Scripts/activate   # Windows
# or
source venv/bin/activate       # macOS / Linux
````

### 2️⃣ Install dependencies

```bash
pip install -r requirements.txt
```

### 3️⃣ Run the backend server

```bash
uvicorn main:app --reload
```

### 4️⃣ Access API

* 🩺 **Health Check:** [http://127.0.0.1:8000](http://127.0.0.1:8000)
* 📘 **Swagger Docs:** [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)

---

## 🧠 API Endpoints

### `GET /`

Checks server status.

**Response**

```json
{"message": "Exoplanet Classification API is running!"}
```

---

### `POST /classify`

Predicts exoplanet classification based on orbital data.

**Request JSON**

```json
{
  "orbital_period": 365.2,
  "radius": 1.0,
  "mass": 1.0
}
```

**Response JSON**

```json
{
  "input": {"orbital_period": 365.2, "radius": 1.0, "mass": 1.0},
  "prediction": "Confirmed Exoplanet",
  "confidence": 0.94
}
```

---

### `GET /metrics`

Fetches model performance statistics.

**Response**

```json
{
  "accuracy": 0.92,
  "precision": 0.88,
  "recall": 0.90,
  "f1_score": 0.89
}
```

---

## 🧬 AI Team Instructions

1. Train your ML model using:

   * `orbital_period`
   * `radius`
   * `mass`
2. Save it as **`exoplanet_model.pkl`**
3. Place it in the root of the backend folder (`EXOPLANET-BACKEND/`)
4. Run:

   ```bash
   uvicorn main:app --reload
   ```

   ✅ You should see:
   `Trained model loaded successfully!`

---

## 💻 Frontend Setup (React + Vite)

### 1️⃣ Navigate to UI folder

```bash
cd ui
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Run the development server

```bash
npm run dev
```

### 4️⃣ Access the frontend

🌍 [http://127.0.0.1:5173](http://127.0.0.1:5173)

---

## 🔗 Frontend–Backend Integration

* The frontend interacts with the backend using **`api.js`** located in `/src`.
* Example call:

  ```js
  const response = await fetch("http://127.0.0.1:8000/classify", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      orbital_period: 365.2,
      radius: 1.0,
      mass: 1.0
    })
  });
  const data = await response.json();
  console.log(data.prediction);
  ```

---

## 📊 Components Overview

| Component            | Description                                           |
| -------------------- | ----------------------------------------------------- |
| **Dashboard.jsx**    | Displays key model metrics and recent classifications |
| **ClassifyForm.jsx** | Form to input exoplanet data for prediction           |
| **MetricsPage.jsx**  | Visual summary of model performance                   |
| **HealthBadge.jsx**  | Shows backend connection status                       |

---

## 🛠️ Development Tools

![FastAPI](https://img.shields.io/badge/FastAPI-005571?logo=fastapi\&logoColor=white)
![Python](https://img.shields.io/badge/Python-3.11+-3776AB?logo=python\&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?logo=react\&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-3-646CFF?logo=vite\&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-18+-339933?logo=node.js\&logoColor=white)
![Scikit-learn](https://img.shields.io/badge/Scikit--learn-F7931E?logo=scikitlearn\&logoColor=white)
![Pandas](https://img.shields.io/badge/Pandas-150458?logo=pandas\&logoColor=white)
![VS Code](https://img.shields.io/badge/VS%20Code-007ACC?logo=visualstudiocode\&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-green)

---

## 🚀 Future Enhancements

* 🔐 Add authentication & API keys
* 📈 Add visualization charts for metrics
* 🧮 Enable dynamic retraining via API
* ☁️ Deploy backend & frontend to cloud (Render / Vercel / AWS)

---

## 👨‍💻 Contributors

| Role              | Team / Developer            |
| ----------------- | --------------------------- |
| **Backend & API** | Python / FastAPI Developers |
| **Frontend & UI** | React Development Team      |
| **ML Model**      | AI / Data Science Team      |

---

## 🪐 License

This project is licensed under the **MIT License**.
You are free to use, modify, and distribute with attribution.

---

> ⭐ *“From starlight to data — discovering new worlds with code.”*

```

---

Would you like me to make a **GitHub-optimized banner (1280×640 px)** version of your uploaded *AstroXplorers* image — keeping its style but ensuring perfect readability on both light and dark GitHub themes?  
It’ll look much more polished when displayed at the top of your README.
```
