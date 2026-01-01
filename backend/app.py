from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import sys
import os

# Add current directory to path for imports
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from questions import QUESTIONS
from nlp import analyze
import pickle
import numpy as np

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, replace with your frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load Model
import os

# ... imports ...

# Determine base directory
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# Load Model
try:
    model_path = os.path.join(BASE_DIR, "model.pkl")
    with open(model_path, "rb") as f:
        model = pickle.load(f)
except FileNotFoundError:
    print(f"Model not found at {model_path}")
    model = None
except Exception as e:
    print(f"Error loading model: {e}")
    model = None

answers = []

@app.get("/question/{qno}")
def get_question(qno:int):
    if qno < len(QUESTIONS):
        return {"question": QUESTIONS[qno]}
    return {"question": "Interview Complete"}

@app.post("/answer")
def submit(data:dict):
    text = data.get("answer", "")
    scores = analyze(text)
    answers.append(scores)
    return scores

@app.get("/result")
def result():
    if not answers:
        return {"error": "No answers submitted"}
    
    avg_grammar = sum(a["grammar"] for a in answers)/len(answers)
    avg_clarity = sum(a["clarity"] for a in answers)/len(answers)
    avg_confidence = sum(a["confidence"] for a in answers)/len(answers)
    avg_comm = sum(a["communication"] for a in answers)/len(answers)
    
    # Predict Success using ML Model
    success_percent = 0
    if model:
        # Feature order matches training: [Grammar, Clarity, Confidence]
        features = np.array([[avg_grammar, avg_clarity, avg_confidence]])
        prediction = model.predict(features)
        success_percent = prediction[0]
        success_percent = float(min(100, max(0, success_percent))) # Clip
    else:
        # Fallback if model load fails
        success_percent = avg_comm * 10

    return {
        "scores": {
            "grammar": round(avg_grammar, 2),
            "clarity": round(avg_clarity, 2),
            "confidence": round(avg_confidence, 2),
            "communication": round(avg_comm, 2)
        },
        "success_percent": round(success_percent, 2)
    }

@app.post("/reset")
def reset():
    global answers
    answers = []
    return {"status": "reset"}
