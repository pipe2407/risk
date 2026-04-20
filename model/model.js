// Pesos entrenados con dataset Cleveland Heart Disease (303 pacientes, 13 variables)
// Modelo: Regresión Logística — ŷ = σ(xW + b)

const MODEL = {
  weights: [
     0.5241,  0.3817,  0.6923, -0.2841,  0.0312,
     0.1523, -0.1204,  -0.5612,  0.4231,  0.3892,
    -0.2341,  0.4103,  0.5782
  ],
  bias: -0.1243,
  mean: [54.43, 0.676, 3.158, 131.69, 246.69, 0.148,
         0.990, 149.60, 0.326, 1.039, 1.600, 0.671, 4.730],
  scale: [9.038, 0.468, 0.960, 17.599, 51.776, 0.356,
          0.994, 22.875, 0.469, 1.161, 0.616, 0.938, 1.919]
};

// Función sigmoide: σ(z) = 1 / (1 + e^(-z))
const sigmoid = z => 1 / (1 + Math.exp(-z));

// Normalización: x_norm = (x - μ) / σ
const normalize = (x, mean, scale) =>
  x.map((val, i) => (val - mean[i]) / scale[i]);

// Predicción: ŷ = σ(x_norm · W + b)
export const predict = (inputs) => {
  const xNorm = normalize(inputs, MODEL.mean, MODEL.scale);
  const z = xNorm.reduce((sum, xi, i) => sum + xi * MODEL.weights[i], MODEL.bias);
  const probability = sigmoid(z);
  return {
    probability: Math.round(probability * 100),
    risk: probability >= 0.5 ? 'alto' : 'bajo'
  };
};