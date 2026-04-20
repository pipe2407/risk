import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, SafeAreaView } from 'react-native';
import { predict } from '../model/model';

const RECS_HIGH = [
  'Consulta con un cardiólogo a la brevedad posible',
  'Reduce el consumo de sodio y grasas saturadas',
  'Realiza actividad física moderada supervisada',
  'Monitorea tu presión arterial diariamente',
  'Evita el tabaquismo y el consumo de alcohol',
];
const RECS_LOW = [
  'Mantén una dieta mediterránea equilibrada',
  'Realiza al menos 150 min de ejercicio semanal',
  'Realiza chequeos médicos anuales preventivos',
  'Controla tu peso corporal e índice de masa corporal',
];

export default function ResultScreen({ route, navigation }) {
  const { inputs } = route.params;
  const { probability, risk } = predict(inputs);
  const isHigh = risk === 'alto';
  const color  = isHigh ? '#E24B4A' : '#1D9E75';
  const bgColor = isHigh ? '#FCEBEB' : '#E1F5EE';
  const recs   = isHigh ? RECS_HIGH : RECS_LOW;

  return (
    <SafeAreaView style={s.container}>
      <ScrollView contentContainerStyle={s.scroll}>
        <Text style={s.title}>Resultado del análisis</Text>

        {/* Probabilidad */}
        <View style={[s.resultCard, { backgroundColor: bgColor }]}>
          <Text style={[s.percent, { color }]}>{probability}%</Text>
          <Text style={[s.riskLabel, { color }]}>
            Riesgo cardiovascular {risk.toUpperCase()}
          </Text>
          <Text style={s.formula}>Modelo: ŷ = σ(xW + b)</Text>
        </View>

        {/* Explicación matemática */}
        <View style={s.mathCard}>
          <Text style={s.mathTitle}>Proceso matemático aplicado</Text>
          <Text style={s.mathText}>
            1. Se formó el vector de entrada x ∈ ℝ¹³ con tus datos clínicos.{'\n'}
            2. Se normalizó: x_norm = (x − μ) / σ{'\n'}
            3. Se calculó: z = x_norm · W + b{'\n'}
            4. Se aplicó la función sigmoide: ŷ = 1 / (1 + e⁻ᶻ) = {probability}%
          </Text>
        </View>

        {/* Recomendaciones */}
        <Text style={s.recsTitle}>Recomendaciones preventivas</Text>
        {recs.map((r, i) => (
          <View key={i} style={s.recItem}>
            <View style={[s.dot, { backgroundColor: color }]}/>
            <Text style={s.recText}>{r}</Text>
          </View>
        ))}

        <TouchableOpacity style={s.btn} onPress={() => navigation.navigate('Form')}>
          <Text style={s.btnText}>Nueva evaluación</Text>
        </TouchableOpacity>
        <TouchableOpacity style={s.btnOutline} onPress={() => navigation.navigate('Home')}>
          <Text style={[s.btnText, { color: '#534AB7' }]}>Volver al inicio</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container:  { flex: 1, backgroundColor: '#f8f9fa' },
  scroll:     { padding: 24, paddingBottom: 48 },
  title:      { fontSize: 22, fontWeight: '600', color: '#1a1a1a', marginBottom: 20 },
  resultCard: { borderRadius: 16, padding: 24, alignItems: 'center', marginBottom: 20 },
  percent:    { fontSize: 56, fontWeight: '700' },
  riskLabel:  { fontSize: 18, fontWeight: '600', marginTop: 4 },
  formula:    { fontSize: 12, color: '#888', marginTop: 8, fontStyle: 'italic' },
  mathCard:   { backgroundColor: '#EEEDFE', borderRadius: 12, padding: 16, marginBottom: 24 },
  mathTitle:  { fontSize: 14, fontWeight: '600', color: '#3C3489', marginBottom: 8 },
  mathText:   { fontSize: 13, color: '#534AB7', lineHeight: 22 },
  recsTitle:  { fontSize: 16, fontWeight: '600', color: '#1a1a1a', marginBottom: 12 },
  recItem:    { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 10 },
  dot:        { width: 8, height: 8, borderRadius: 4, marginTop: 6, marginRight: 10 },
  recText:    { flex: 1, fontSize: 14, color: '#444', lineHeight: 20 },
  btn:        { backgroundColor: '#534AB7', borderRadius: 12, paddingVertical: 16,
                alignItems: 'center', marginTop: 24 },
  btnOutline: { borderRadius: 12, paddingVertical: 16, alignItems: 'center',
                marginTop: 12, borderWidth: 0.5, borderColor: '#534AB7' },
  btnText:    { color: '#fff', fontSize: 16, fontWeight: '600' },
});