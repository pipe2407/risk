import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  Alert,
  KeyboardAvoidingView,
  Platform
} from 'react-native';

export default function FormScreen({ navigation }) {
  const [values, setValues] = useState({});

  const numericFields = [
    { key: 'age', label: 'Edad', placeholder: '52' },
    { key: 'trestbps', label: 'Presión arterial (mmHg)', placeholder: '130' },
    { key: 'chol', label: 'Colesterol (mg/dl)', placeholder: '240' },
    { key: 'thalach', label: 'Frecuencia cardíaca máxima', placeholder: '160' },
    { key: 'oldpeak', label: 'Depresión ST', placeholder: '1.2' },
  ];

  const handleCalculate = () => {
    const requiredKeys = [
      'age','sex','cp','trestbps','chol','fbs','restecg',
      'thalach','exang','oldpeak','slope','ca','thal'
    ];

    const inputs = requiredKeys.map(k => parseFloat(values[k]));
    if (inputs.some(v => isNaN(v))) {
      Alert.alert('Datos incompletos', 'Completa todos los campos.');
      return;
    }

    navigation.navigate('Result', { inputs });
  };

  const Selector = ({ label, field, options }) => (
    <>
      <Text style={s.label}>{label}</Text>
      <View style={s.selectorRow}>
        {options.map(opt => (
          <TouchableOpacity
            key={opt.value}
            style={[
              s.selectorBtn,
              values[field] == opt.value && s.selectorActive
            ]}
            onPress={() =>
              setValues(prev => ({ ...prev, [field]: opt.value }))
            }
          >
            <Text style={[
              s.selectorText,
              values[field] == opt.value && s.selectorTextActive
            ]}>
              {opt.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </>
  );

  return (
    <SafeAreaView style={s.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={s.scroll}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={s.header}>Evaluación Cardiovascular</Text>
          <Text style={s.subheader}>
            Completa la información para calcular tu riesgo
          </Text>

          <View style={s.card}>

            {numericFields.map(field => (
              <View key={field.key} style={{ marginBottom: 16 }}>
                <Text style={s.label}>{field.label}</Text>
                <TextInput
                  style={s.input}
                  placeholder={field.placeholder}
                  keyboardType="numeric"
                  onChangeText={v =>
                    setValues(prev => ({ ...prev, [field.key]: v }))
                  }
                  value={values[field.key] || ''}
                />
              </View>
            ))}

            <Selector
              label="Sexo"
              field="sex"
              options={[
                { label: 'Masculino', value: 1 },
                { label: 'Femenino', value: 0 }
              ]}
            />

            <Selector
              label="Tipo dolor pecho"
              field="cp"
              options={[
                { label: '0', value: 0 },
                { label: '1', value: 1 },
                { label: '2', value: 2 },
                { label: '3', value: 3 }
              ]}
            />

            <Selector
              label="Glucosa >120 mg/dl"
              field="fbs"
              options={[
                { label: 'Sí', value: 1 },
                { label: 'No', value: 0 }
              ]}
            />

            <Selector
              label="Resultado ECG"
              field="restecg"
              options={[
                { label: '0', value: 0 },
                { label: '1', value: 1 },
                { label: '2', value: 2 }
              ]}
            />

            <Selector
              label="Angina por ejercicio"
              field="exang"
              options={[
                { label: 'Sí', value: 1 },
                { label: 'No', value: 0 }
              ]}
            />

            <Selector
              label="Pendiente ST"
              field="slope"
              options={[
                { label: '0', value: 0 },
                { label: '1', value: 1 },
                { label: '2', value: 2 }
              ]}
            />

            <Selector
              label="Vasos coloreados"
              field="ca"
              options={[
                { label: '0', value: 0 },
                { label: '1', value: 1 },
                { label: '2', value: 2 },
                { label: '3', value: 3 }
              ]}
            />

            <Selector
              label="Thalasemia"
              field="thal"
              options={[
                { label: 'Normal', value: 1 },
                { label: 'Fijo', value: 2 },
                { label: 'Reversible', value: 3 }
              ]}
            />

          </View>

          <TouchableOpacity style={s.calculateBtn} onPress={handleCalculate}>
            <Text style={s.calculateText}>Calcular Riesgo</Text>
          </TouchableOpacity>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F2F4F7' },
  scroll: { padding: 20, paddingBottom: 40 },

  header: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1D3557',
    marginBottom: 6
  },

  subheader: {
    fontSize: 14,
    color: '#6C757D',
    marginBottom: 20
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    elevation: 3
  },

  label: {
    fontSize: 13,
    color: '#495057',
    marginBottom: 6,
    fontWeight: '500',
    marginTop: 16
  },

  input: {
    backgroundColor: '#F8F9FA',
    borderRadius: 10,
    padding: 12,
    fontSize: 15
  },

  selectorRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 8
  },

  selectorBtn: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: '#E9ECEF',
    margin: 4
  },

  selectorActive: {
    backgroundColor: '#1D9E75'
  },

  selectorText: {
    color: '#495057'
  },

  selectorTextActive: {
    color: '#fff'
  },

  calculateBtn: {
    backgroundColor: '#1D9E75',
    marginTop: 24,
    paddingVertical: 18,
    borderRadius: 14,
    alignItems: 'center'
  },

  calculateText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600'
  }
});