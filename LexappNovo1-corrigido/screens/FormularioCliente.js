import React, { useEffect, useState } from 'react';
import { Text, TextInput, StyleSheet, ScrollView, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { api } from '../services/api';

const estadoInicial = {
  nome: '', identidade: '', orgaoExpedidor: '', nacionalidade: '', estadoCivil: '', cpf: '', profissao: '',
  email: '', telefone: '', logradouro: '', numero: '', complemento: '', cidade: '', uf: '', cep: '', senha: '', confirmarSenha: '',
};

export default function FormularioCliente({ navigation, route }) {
  const clienteEdicao = route?.params?.cliente;
  const [form, setForm] = useState(estadoInicial);
  const [carregando, setCarregando] = useState(false);

  useEffect(() => {
    if (clienteEdicao) {
      setForm({ ...estadoInicial, ...clienteEdicao, senha: '', confirmarSenha: '' });
    }
  }, [clienteEdicao]);

  function alterar(campo, valor) {
    setForm((atual) => ({ ...atual, [campo]: valor }));
  }

  async function concluirCadastro() {
    if (!form.nome || !form.cpf || !form.email) {
      Alert.alert('Atenção', 'Preencha nome, CPF e e-mail.');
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
      if (clienteEdicao?.id) {
        await api.atualizarCliente(clienteEdicao.id, payload);
        Alert.alert('Sucesso', 'Cliente atualizado com sucesso.');
      } else {
        await api.criarCliente(payload);
        Alert.alert('Sucesso', 'Cliente cadastrado com sucesso.');
      }
      navigation.navigate('Clientes');
    } catch (error) {
      Alert.alert('Erro', error.message || 'Não foi possível salvar o cliente.');
    } finally {
      setCarregando(false);
    }
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.sectionTitle}>Cliente</Text>
      <TextInput style={styles.inputFull} placeholder="Nome completo" value={form.nome} onChangeText={(v) => alterar('nome', v)} />
      <TextInput style={styles.inputFull} placeholder="CPF" value={form.cpf} onChangeText={(v) => alterar('cpf', v)} keyboardType="numeric" />
      <TextInput style={styles.inputFull} placeholder="Identidade" value={form.identidade} onChangeText={(v) => alterar('identidade', v)} />
      <TextInput style={styles.inputFull} placeholder="Órgão expedidor" value={form.orgaoExpedidor} onChangeText={(v) => alterar('orgaoExpedidor', v)} />
      <TextInput style={styles.inputFull} placeholder="Nacionalidade" value={form.nacionalidade} onChangeText={(v) => alterar('nacionalidade', v)} />
      <TextInput style={styles.inputFull} placeholder="Profissão" value={form.profissao} onChangeText={(v) => alterar('profissao', v)} />

      <Picker selectedValue={form.estadoCivil} onValueChange={(v) => alterar('estadoCivil', v)} style={styles.pickerFull}>
        <Picker.Item label="Estado Civil" value="" />
        <Picker.Item label="Solteiro(a)" value="solteiro" />
        <Picker.Item label="Casado(a)" value="casado" />
        <Picker.Item label="Divorciado(a)" value="divorciado" />
        <Picker.Item label="Viúvo(a)" value="viuvo" />
      </Picker>

      <Text style={styles.sectionTitle}>Contatos</Text>
      <TextInput style={styles.inputFull} placeholder="E-mail" value={form.email} onChangeText={(v) => alterar('email', v)} keyboardType="email-address" autoCapitalize="none" />
      <TextInput style={styles.inputFull} placeholder="Telefone celular" value={form.telefone} onChangeText={(v) => alterar('telefone', v)} keyboardType="phone-pad" />

      <Text style={styles.sectionTitle}>Endereço</Text>
      <TextInput style={styles.inputFull} placeholder="Logradouro" value={form.logradouro} onChangeText={(v) => alterar('logradouro', v)} />
      <TextInput style={styles.inputFull} placeholder="Número" value={form.numero} onChangeText={(v) => alterar('numero', v)} />
      <TextInput style={styles.inputFull} placeholder="Complemento" value={form.complemento} onChangeText={(v) => alterar('complemento', v)} />
      <TextInput style={styles.inputFull} placeholder="Cidade" value={form.cidade} onChangeText={(v) => alterar('cidade', v)} />
      <Picker selectedValue={form.uf} onValueChange={(v) => alterar('uf', v)} style={styles.pickerFull}>
        <Picker.Item label="UF" value="" />
        {['AC','AL','AP','AM','BA','CE','DF','ES','GO','MA','MT','MS','MG','PA','PB','PR','PE','PI','RJ','RN','RS','RO','RR','SC','SP','SE','TO'].map((uf) => <Picker.Item key={uf} label={uf} value={uf} />)}
      </Picker>
      <TextInput style={styles.inputFull} placeholder="CEP" value={form.cep} onChangeText={(v) => alterar('cep', v)} keyboardType="numeric" />

      <Text style={styles.sectionTitle}>Senha do cliente</Text>
      <TextInput style={styles.inputFull} placeholder="Senha" value={form.senha} onChangeText={(v) => alterar('senha', v)} secureTextEntry />
      <TextInput style={styles.inputFull} placeholder="Confirmação de Senha" value={form.confirmarSenha} onChangeText={(v) => alterar('confirmarSenha', v)} secureTextEntry />

      <TouchableOpacity style={styles.buttonPrimary} onPress={concluirCadastro} disabled={carregando}>
        {carregando ? <ActivityIndicator /> : <Text style={styles.buttonPrimaryText}>{clienteEdicao ? 'Salvar alterações' : 'Concluir cadastro'}</Text>}
      </TouchableOpacity>

      <TouchableOpacity style={styles.buttonSecondary} onPress={() => navigation.goBack()}>
        <Text style={styles.buttonSecondaryText}>Cancelar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F4F4' },
  content: { padding: 16, paddingBottom: 30 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#0B3D68', marginTop: 10, marginBottom: 12 },
  inputFull: { backgroundColor: '#FFF', borderWidth: 1, borderColor: '#CFCFCF', borderRadius: 8, paddingHorizontal: 12, height: 50, marginBottom: 12 },
  pickerFull: { backgroundColor: '#FFF', marginBottom: 12 },
  buttonPrimary: { backgroundColor: '#0B3D68', borderRadius: 8, paddingVertical: 15, alignItems: 'center', marginTop: 10, marginBottom: 12 },
  buttonPrimaryText: { color: '#FFF', fontSize: 18, fontWeight: 'bold' },
  buttonSecondary: { borderWidth: 2, borderColor: '#0B3D68', borderRadius: 8, paddingVertical: 15, alignItems: 'center' },
  buttonSecondaryText: { color: '#0B3D68', fontSize: 18, fontWeight: 'bold' },
});
