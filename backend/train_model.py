import numpy as np
import pickle
from sklearn.linear_model import LinearRegression

# 1. Generate Synthetic Data
# Logic: Success is roughly the average of Grammar, Clarity, and Confidence + some random noise
# Scores are out of 10. Success is out of 100.

# Generate 500 samples
np.random.seed(42)

# Features: [Grammar (0-10), Clarity (0-10), Confidence (0-10)]
X = np.random.uniform(low=5.0, high=10.0, size=(500, 3))

# Target: Success % (0-100)
# Base formula: Average * 10
# Add weights: Confidence might matter slightly more? Let's keep it equal for now as per user prompt.
# success = (g + c + f) / 3 * 10
y = np.mean(X, axis=1) * 10

# Add some noise to make it realistic ( +/- 2%)
noise = np.random.normal(0, 2, 500)
y = y + noise
y = np.clip(y, 0, 100) # Clip between 0 and 100

# 2. Train Model
model = LinearRegression()
model.fit(X, y)

print("Model Trained!")
print("Coefficients:", model.coef_)
print("Intercept:", model.intercept_)

# Test with a sample
test_sample = np.array([[8.0, 7.5, 9.0]]) # Expect ~ 81.6%
prediction = model.predict(test_sample)
print(f"Test Prediction for {test_sample}: {prediction[0]:.2f}%")

# 3. Save Model
with open("model.pkl", "wb") as f:
    pickle.dump(model, f)

print("Model saved to model.pkl")
