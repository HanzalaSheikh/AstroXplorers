from sklearn.ensemble import RandomForestClassifier
import numpy as np
import joblib

# Dummy training data
X = np.array([
    [365.2, 1.0, 1.0],
    [50.0, 0.5, 0.1],
    [400.0, 1.2, 1.1],
    [10.0, 0.3, 0.05]
])
y = np.array([1, 0, 1, 0])  # 1 = Exoplanet, 0 = Not Exoplanet

# Train model
model = RandomForestClassifier()
model.fit(X, y)

# Save as joblib
joblib.dump(model, "exoplanet_model.pkl")
print("✅ Dummy model created as exoplanet_model.pkl")
