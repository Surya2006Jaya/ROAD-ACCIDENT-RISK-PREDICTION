import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score
import joblib
import json
import os

np.random.seed(42)
num_samples = 15000

weather = np.random.choice([0, 1, 2, 3, 4], size=num_samples, p=[0.5, 0.2, 0.15, 0.05, 0.1])
road_type = np.random.choice([0, 1, 2], size=num_samples, p=[0.4, 0.5, 0.1])
traffic_density = np.random.choice([0, 1, 2], size=num_samples, p=[0.3, 0.4, 0.3])
time_of_day = np.random.randint(0, 24, size=num_samples)
location = np.random.choice([0, 1, 2, 3, 4], size=num_samples)
vehicle_type = np.random.choice([0, 1, 2, 3], size=num_samples, p=[0.5, 0.3, 0.1, 0.1])
driver_behavior = np.random.choice([0, 1, 2], size=num_samples, p=[0.7, 0.15, 0.15])

df = pd.DataFrame({
    'Weather': weather,
    'Road_Type': road_type,
    'Traffic_Density': traffic_density,
    'Time_of_Day': time_of_day,
    'Location': location,
    'Vehicle_Type': vehicle_type,
    'Driver_Behavior': driver_behavior
})

def calculate_risk(row):
    risk_score = 0
    if row['Weather'] >= 2: risk_score += 2
    if row['Traffic_Density'] == 2: risk_score += 1
    if row['Time_of_Day'] >= 22 or row['Time_of_Day'] <= 4: risk_score += 1
    if row['Driver_Behavior'] >= 1: risk_score += 2
    if row['Vehicle_Type'] == 3 and row['Weather'] >= 2: risk_score += 1
    
    if risk_score >= 4:
        return 2 # High
    elif risk_score >= 2:
        return 1 # Medium
    else:
        return 0 # Low

df['Risk_Level'] = df.apply(calculate_risk, axis=1)

X = df[['Weather', 'Road_Type', 'Traffic_Density', 'Time_of_Day', 'Location', 'Vehicle_Type', 'Driver_Behavior']]
y = df['Risk_Level']

print("Training Advanced Model...")
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
clf = RandomForestClassifier(n_estimators=150, max_depth=12, random_state=42)
clf.fit(X_train, y_train)

y_pred = clf.predict(X_test)
acc = accuracy_score(y_test, y_pred)
prec = precision_score(y_test, y_pred, average='weighted', zero_division=0)
rec = recall_score(y_test, y_pred, average='weighted', zero_division=0)
f1 = f1_score(y_test, y_pred, average='weighted', zero_division=0)

model_dir = os.path.dirname(os.path.abspath(__file__))
joblib.dump(clf, os.path.join(model_dir, 'model.joblib'))

metrics = {
    "accuracy": acc,
    "precision": prec,
    "recall": rec,
    "f1_score": f1
}
with open(os.path.join(model_dir, 'metrics.json'), 'w') as f:
    json.dump(metrics, f)

print(f"Model saved. Metrics: Acc={acc:.2f}, Prec={prec:.2f}, Rec={rec:.2f}, F1={f1:.2f}")
