import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={s.container}>
      <View style={s.content}>
        <View style={s.iconBox}>
          <Text style={s.icon}>♥</Text>
        </View>
        <Text style={s.title}>CardioRisk</Text>
        <Text style={s.subtitle}>
          Sistema predictivo de riesgo cardiovascular basado en álgebra lineal
          y aprendizaje automático
        </Text>
        <View style={s.infoCard}>
          <Text style={s.infoText}>
            Modelo entrenado con el dataset Cleveland Heart Disease
            (303 pacientes, 13 variables clínicas)
          </Text>
        </View>
        <TouchableOpacity style={s.btn} onPress={() => navigation.navigate('Form')}>
          <Text style={s.btnText}>Iniciar evaluación</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa' },
  content:   { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  iconBox:   { width: 80, height: 80, borderRadius: 40, backgroundColor: '#FAECE7',
               alignItems: 'center', justifyContent: 'center', marginBottom: 20 },
  icon:      { fontSize: 36, color: '#D85A30' },
  title:     { fontSize: 28, fontWeight: '600', color: '#1a1a1a', marginBottom: 12 },
  subtitle:  { fontSize: 15, color: '#666', textAlign: 'center', lineHeight: 22, marginBottom: 24 },
  infoCard:  { backgroundColor: '#E1F5EE', borderRadius: 12, padding: 16,
               marginBottom: 32, width: '100%' },
  infoText:  { fontSize: 13, color: '#0F6E56', textAlign: 'center', lineHeight: 20 },
  btn:       { backgroundColor: '#534AB7', borderRadius: 12, paddingVertical: 16,
               paddingHorizontal: 48, width: '100%', alignItems: 'center' },
  btnText:   { color: '#fff', fontSize: 16, fontWeight: '600' },
});