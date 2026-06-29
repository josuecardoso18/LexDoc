import React, { useState } from 'react';
import { Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { api } from '../services/api';

const estadoInicial = {
  nome: '', identidade: '', orgaoExpedidor: '', nacionalidade: '', estadoCivil: '', cpf: '', oab: '',
  email: '', telefone: '', logradouro: '', numero: '', complemento: '', cidade: '', uf: '', cep: '', senha: '', confirmarSenha: '',
};

export default function Cadastro({ navigation }) {
  const [form, setForm] = useState(estadoInicial);
  const [carregando, setCarregando] = useState(false);

  function alterar(campo, valor) {
    setForm((atual) => ({ ...atual, [campo]: valor }));
  }

  async function cadastrar() {
    if (!form.nome || !form.cpf || !form.oab || !form.email || !form.telefone || !form.senha || !form.confirmarSenha) {
      Alert.alert('Erro', 'Preencha nome, CPF, OAB, email, telefone e senha.');
      return;
    }

    if (form.senha !== form.confirmarSenha) {
      Alert.alert('Erro', 'As senhas não coincidem.');
      return;
    }

    const payload = { ...form };
    delete payload.confirmarSenha;

    try {
      setCarregando(true);
      await api.criarAdvogado(payload);
      Alert.alert('Sucesso', 'Cadastro realizado com sucesso!');
      navigation.navigate('Login');
    } catch (error) {
      Alert.alert('Erro', error.message || 'Não foi possível concluir o cadastro.');
    } finally {
      setCarregando(false);
    }
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>Cadastro do profissional</Text>
      <Text style={styles.sectionTitle}>Advogado</Text>
      <TextInput style={styles.input} placeholder="Nome completo" value={form.nome} onChangeText={(v) => alterar('nome', v)} />
      <TextInput style={styles.input} placeholder="Identidade" value={form.identidade} onChangeText={(v) => alterar('identidade', v)} />
      <TextInput style={styles.input} placeholder="Órgão expedidor" value={form.orgaoExpedidor} onChangeText={(v) => alterar('orgaoExpedidor', v)} />
      <TextInput style={styles.input} placeholder="Nacionalidade" value={form.nacionalidade} onChangeText={(v) => alterar('nacionalidade', v)} />
      <Picker selectedValue={form.estadoCivil} onValueChange={(v) => alterar('estadoCivil', v)} style={styles.picker}>
        <Picker.Item label="Estado Civil" value="" />
        <Picker.Item label="Solteiro(a)" value="solteiro" />
        <Picker.Item label="Casado(a)" value="casado" />
        <Picker.Item label="Divorciado(a)" value="divorciado" />
        <Picker.Item label="Viúvo(a)" value="viuvo" />
      </Picker>
      <TextInput style={styles.input} placeholder="CPF" value={form.cpf} onChangeText={(v) => alterar('cpf', v)} keyboardType="numeric" />
      <TextInput style={styles.input} placeholder="OAB" value={form.oab} onChangeText={(v) => alterar('oab', v)} />

      <Text style={styles.sectionTitle}>Contatos</Text>
      <TextInput style={styles.input} placeholder="E-mail" value={form.email} onChangeText={(v) => alterar('email', v)} keyboardType="email-address" autoCapitalize="none" />
      <TextInput style={styles.input} placeholder="Telefone ou celular" value={form.telefone} onChangeText={(v) => alterar('telefone', v)} keyboardType="phone-pad" />

      <Text style={styles.sectionTitle}>Endereço do Escritório</Text>
      <TextInput style={styles.input} placeholder="Logradouro" value={form.logradouro} onChangeText={(v) => alterar('logradouro', v)} />
      <TextInput style={styles.input} placeholder="Número" value={form.numero} onChangeText={(v) => alterar('numero', v)} keyboardType="numeric" />
      <TextInput style={styles.input} placeholder="Complemento" value={form.complemento} onChangeText={(v) => alterar('complemento', v)} />
      <TextInput style={styles.input} placeholder="Cidade" value={form.cidade} onChangeText={(v) => alterar('cidade', v)} />
      <Picker selectedValue={form.uf} onValueChange={(v) => alterar('uf', v)} style={styles.picker}>
        <Picker.Item label="UF" value="" />
        {['AC','AL','AP','AM','BA','CE','DF','ES','GO','MA','MT','MS','MG','PA','PB','PR','PE','PI','RJ','RN','RS','RO','RR','SC','SP','SE','TO'].map((uf) => <Picker.Item key={uf} label={uf} value={uf} />)}
      </Picker>
      <TextInput style={styles.input} placeholder="CEP" value={form.cep} onChangeText={(v) => alterar('cep', v)} keyboardType="numeric" />

      <Text style={styles.sectionTitle}>Acesso</Text>
      <TextInput style={styles.input} placeholder="Senha" value={form.senha} onChangeText={(v) => alterar('senha', v)} secureTextEntry />
      <TextInput style={styles.input} placeholder="Confirmação de Senha" value={form.confirmarSenha} onChangeText={(v) => alterar('confirmarSenha', v)} secureTextEntry />

      <TouchableOpacity style={styles.buttonPrimary} onPress={cadastrar} disabled={carregando}>
        {carregando ? <ActivityIndicator /> : <Text style={styles.buttonPrimaryText}>Concluir cadastro</Text>}
      </TouchableOpacity>
      <TouchableOpacity style={styles.buttonSecondary} onPress={() => navigation.goBack()}>
        <Text style={styles.buttonSecondaryText}>Cancelar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F6F7' },
  content: { padding: 16, paddingBottom: 30 },
  title: { backgroundColor: '#0B3A63', color: '#fff', fontSize: 20, fontWeight: 'bold', padding: 16, margin: -16, marginBottom: 16 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#0B3D68', marginTop: 10, marginBottom: 12 },
  input: { backgroundColor: '#FFF', borderWidth: 1, borderColor: '#CFCFCF', borderRadius: 8, paddingHorizontal: 12, height: 50, marginBottom: 12 },
  picker: { backgroundColor: '#FFF', marginBottom: 12 },
  buttonPrimary: { backgroundColor: '#0B3D68', borderRadius: 8, paddingVertical: 15, alignItems: 'center', marginTop: 10, marginBottom: 12 },
  buttonPrimaryText: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  buttonSecondary: { borderWidth: 2, borderColor: '#0B3D68', borderRadius: 8, paddingVertical: 15, alignItems: 'center' },
  buttonSecondaryText: { color: '#0B3D68', fontSize: 18, fontWeight: 'bold' },
});
