import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

export default function EstacionamentoScreen() {
  const [horas, setHoras] = useState('');
  const [valorHora, setValorHora] = useState('');
  const [resultado, setResultado] = useState('');

  function calcularEstacionamento() {
    const h = parseFloat(horas.replace(',', '.'));
    const v = parseFloat(valorHora.replace(',', '.'));
    const taxaFixa = 5.00;

    if (!h || !v) {
      setResultado('Digite valores válidos para horas e tarifa.');
      return;
    }

    const valorEstacionamento = h * v;
    const totalPagar = valorEstacionamento + taxaFixa;

    setResultado(
      `Valor do estacionamento: R$ ${valorEstacionamento.toFixed(2)}\n` +
      `Total a pagar: R$ ${totalPagar.toFixed(2)}`
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Calculadora de Estacionamento</Text>

      <TextInput
        style={styles.input}
        placeholder="Quantidade de horas"
        keyboardType="numeric"
        value={horas}
        onChangeText={setHoras}
      />

      <TextInput
        style={styles.input}
        placeholder="Valor por hora (R$)"
        keyboardType="numeric"
        value={valorHora}
        onChangeText={setValorHora}
      />

      <View style={styles.botao}>
        <Button title="Calcular" onPress={calcularEstacionamento} />
      </View>

      {resultado !== '' && (
        <Text style={styles.resultado}>{resultado}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f2f2f2',
    padding: 20,
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
    textAlign: 'center',
  },
  input: {
    width: '100%',
    height: 45,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    paddingHorizontal: 12,
    marginBottom: 15,
    fontSize: 16,
  },
  botao: {
    width: '100%',
    marginTop: 5,
  },
  resultado: {
    marginTop: 25,
    fontSize: 18,
    fontWeight: 'bold',
    color: '#222',
    textAlign: 'center',
    lineHeight: 26,
  },
});
