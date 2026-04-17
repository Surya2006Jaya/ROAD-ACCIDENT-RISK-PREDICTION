from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import joblib
import os
import json
import numpy as np
import random
import sqlite3
from typing import List
from datetime import datetime

app = FastAPI(title="Road Accident Risk Prediction API v2")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

model_dir = os.path.dirname(os.path.abspath(__file__))
model_path = os.path.join(model_dir, 'model.joblib')
metrics_path = os.path.join(model_dir, 'metrics.json')
db_path = os.path.join(model_dir, 'history.db')

clf = None
metrics_data = {}

if os.path.exists(model_path):
    clf = joblib.load(model_path)

if os.path.exists(metrics_path):
    with open(metrics_path, 'r') as f:
        metrics_data = json.load(f)

# DB Setup
def init_db():
    conn = sqlite3.connect(db_path)
    c = conn.cursor()
    c.execute('''CREATE TABLE IF NOT EXISTS history
                 (id INTEGER PRIMARY KEY AUTOINCREMENT, 
                  timestamp TEXT, 
                  risk_level TEXT, 
                  probability REAL)''')
    conn.commit()
    conn.close()

init_db()

class PredictionInput(BaseModel):
    Weather: int
    Road_Type: int
    Traffic_Density: int
    Time_of_Day: int
    Location: int
    Vehicle_Type: int
    Driver_Behavior: int

class PredictionOutput(BaseModel):
    Risk_Level: str
    Probability_Score: float
    Reasons: List[str]
    Recommendations: List[str]

def get_reasons_and_recs(inputs: PredictionInput, risk_level: str) -> tuple[List[str], List[str]]:
    reasons = []
    recs = []
    
    # Weather
    weather_map = {0: "Clear", 1: "Cloudy", 2: "Rainy weather 🌧️", 3: "Snowy weather ❄️", 4: "Foggy conditions 🌫️"}
    if inputs.Weather >= 2:
        reasons.append(weather_map.get(inputs.Weather, "Adverse weather"))
        recs.append("Reduce speed")
        if inputs.Weather == 2: recs.append("Turn on wipers and headlights")
        
    # Traffic
    traffic_map = {0: "Light traffic", 1: "Moderate traffic", 2: "Heavy traffic 🚗"}
    if inputs.Traffic_Density == 2:
        reasons.append(traffic_map[2])
        recs.append("Avoid sudden braking")
        recs.append("Stay alert for unpredictable lane changes")
        
    # Time
    if inputs.Time_of_Day >= 22 or inputs.Time_of_Day <= 4:
        reasons.append("Night time 🌙")
        recs.append("Use high beams when appropriate")
    
    # Driver Behavior
    behavior_map = {0: "Normal", 1: "Aggressive driving ⚠️", 2: "Drowsy/Distracted driver 😴"}
    if inputs.Driver_Behavior >= 1:
        reasons.append(behavior_map[inputs.Driver_Behavior])
        recs.append("Take a break or switch drivers immediately")
        
    if not reasons:
        reasons.append("Clear conditions ✅")
        recs.append("Drive safely and observe normal speed limits")
        
    # Deduplicate recs
    recs = list(dict.fromkeys(recs))
    return reasons, recs

@app.post("/predict", response_model=PredictionOutput)
def predict(input_data: PredictionInput):
    global clf, metrics_data
    if clf is None:
        # Before returning error, try to dynamically load since it might have just trained
        try:
            clf = joblib.load(model_path)
            with open(metrics_path, 'r') as f:
                metrics_data = json.load(f)
        except Exception:
            pass

    features = np.array([[
        input_data.Weather,
        input_data.Road_Type,
        input_data.Traffic_Density,
        input_data.Time_of_Day,
        input_data.Location,
        input_data.Vehicle_Type,
        input_data.Driver_Behavior
    ]])
    
    prediction = int(clf.predict(features)[0])
    probabilities = clf.predict_proba(features)[0]
    
    risk_labels = {0: "Low Risk", 1: "Medium Risk", 2: "High Risk"}
    risk_level_str = risk_labels.get(prediction, "Unknown")
    prob_score = float(probabilities[prediction]) * 100
    
    reasons, recs = get_reasons_and_recs(input_data, risk_level_str)
    
    conn = sqlite3.connect(db_path)
    c = conn.cursor()
    c.execute("INSERT INTO history (timestamp, risk_level, probability) VALUES (?, ?, ?)",
              (datetime.now().strftime("%Y-%m-%d %H:%M:%S"), risk_level_str, prob_score))
    conn.commit()
    conn.close()
    
    return PredictionOutput(
        Risk_Level=risk_level_str,
        Probability_Score=prob_score,
        Reasons=reasons,
        Recommendations=recs
    )

@app.get("/metrics")
def get_metrics():
    # Attempt lazy load
    global metrics_data
    if not metrics_data and os.path.exists(metrics_path):
        with open(metrics_path, 'r') as f:
            metrics_data = json.load(f)
    return metrics_data

@app.get("/history")
def get_history():
    conn = sqlite3.connect(db_path)
    c = conn.cursor()
    c.execute("SELECT timestamp, risk_level, probability FROM history ORDER BY id DESC LIMIT 10")
    rows = c.fetchall()
    conn.close()
    
    return [
        {"timestamp": row[0], "risk_level": row[1], "probability": row[2]}
        for row in rows
    ]

@app.get("/stats")
def get_stats():
    return {
        "monthly_accidents": [120, 150, 140, 110, 80, 200, 250, 210, 180, 190, 160, 130],
        "weather_factors": [
            {"name": "Clear", "value": 30},
            {"name": "Rain", "value": 45},
            {"name": "Snow", "value": 15},
            {"name": "Fog", "value": 10}
        ],
        "time_heatmap": [
            {"hour": "00:00", "accidents": random.randint(10, 50)},
            {"hour": "04:00", "accidents": random.randint(5, 30)},
            {"hour": "08:00", "accidents": random.randint(50, 150)},
            {"hour": "12:00", "accidents": random.randint(40, 100)},
            {"hour": "16:00", "accidents": random.randint(60, 180)},
            {"hour": "20:00", "accidents": random.randint(70, 200)},
        ],
        "accident_causes": [
            {"name": "Weather", "value": 35},
            {"name": "Speeding", "value": 25},
            {"name": "Distraction", "value": 20},
            {"name": "DUI", "value": 15},
            {"name": "Other", "value": 5}
        ]
    }
