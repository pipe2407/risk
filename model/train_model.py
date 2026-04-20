import numpy as np
import pandas as pd
from sklearn.linear_model import LogisticRegression
from sklearn.preprocessing import StandardScaler
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, roc_auc_score
import json

# Cargar dataset Cleveland Heart Disease
url = "https://archive.ics.uci.edu/ml/machine-learning-databases/heart-disease/processed.cleveland.data"
cols = ['age','sex','cp','trestbps','chol','fbs','restecg',
        'thalach','exang','oldpeak','slope','ca','thal','target']
df = pd.read_csv(url, names=cols, na_values='?').dropna()
df['target'] = (df['target'] > 0).astype(int)

X = df.drop('target', axis=1).values
y = df['target'].values

# Normalizar — operación matricial: X_norm = (X - μ) / σ
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)

# Dividir datos
X_train, X_test, y_train, y_test = train_test_split(
    X_scaled, y, test_size=0.2, random_state=42)

# Entrenar modelo: minimiza J(W) = -1/n Σ[y·log(ŷ) + (1-y)·log(1-ŷ)]
model = LogisticRegression(max_iter=1000)
model.fit(X_train, y_train)

# Métricas
y_pred = model.predict(X_test)
print(f"Accuracy:  {accuracy_score(y_test, y_pred):.4f}")
print(f"AUC-ROC:   {roc_auc_score(y_test, model.predict_proba(X_test)[:,1]):.4f}")

# Exportar pesos para React Native
output = {
    "weights": model.coef_[0].tolist(),   # W ∈ R^13
    "bias": float(model.intercept_[0]),    # b ∈ R
    "mean": scaler.mean_.tolist(),         # μ para normalizar
    "scale": scaler.scale_.tolist()        # σ para normalizar
}
print("\n// Pega esto en model.js:")
print(json.dumps(output, indent=2))