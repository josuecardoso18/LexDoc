import React, { useCallback, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { api } from '../services/api';
import { gerarProcuracaoPDF } from '../utils/procuracaoPdf';

export default function EmitirProcuracao({ navigation, route }) {
  const advogado = route.params?.advogado;

  const [busca, setBusca] = useState('');
  const [clientes, setClientes] = useState([]);
  const [clienteSelecionado, setClienteSelecionado] = useState(null);
  const [carregando, setCarregando] = useState(false);

  const carregarClientes = useCallback(async () => {
    try {
      setCarregando(true);
      const dados = await api.listarClientes(busca);
      setClientes(Array.isArray(dados) ? dados : []);
    } catch (error) {
      Alert.alert('Erro', error.message || 'Não foi possível carregar os clientes.');
    } finally {
      setCarregando(false);
    }
  }, [busca]);

  useFocusEffect(
    useCallback(() => {
      carregarClientes();
    }, [carregarClientes])
  );

  async function emitir() {
    await gerarProcuracaoPDF(clienteSelecionado, advogado);
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Emitir Procuração</Text>
        <Text style={styles.headerSubtitle}>Selecione o cliente e gere o PDF para imprimir ou compartilhar.</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.searchBox}>
          <TextInput
            style={styles.input}
            placeholder="Pesquisar cliente"
            value={busca}
            onChangeText={setBusca}
            onSubmitEditing={carregarClientes}
          />
          <TouchableOpacity onPress={carregarClientes}>
            <Text style={styles.searchIcon}>⌕</Text>
          </TouchableOpacity>
        </View>

        {carregando && <ActivityIndicator style={styles.loading} />}

        {!carregando && clientes.length === 0 && (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyTitle}>Nenhum cliente encontrado.</Text>
            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={() => navigation.navigate('FormularioCliente')}
            >
              <Text style={styles.secondaryButtonText}>Cadastrar cliente</Text>
            </TouchableOpacity>
          </View>
        )}

        {clientes.map((cliente) => {
          const selecionado = clienteSelecionado?.id === cliente.id;

          return (
            <TouchableOpacity
              key={cliente.id || cliente.cpf}
              style={[styles.clienteCard, selecionado && styles.clienteCardSelecionado]}
              onPress={() => setClienteSelecionado(cliente)}
            >
              <Text style={styles.clienteNome}>{cliente.nome}</Text>
              <Text style={styles.clienteDados}>CPF: {cliente.cpf || 'não informado'}</Text>
              <Text style={styles.clienteDados}>{cliente.cidade || ''}{cliente.uf ? `/${cliente.uf}` : ''}</Text>
              <Text style={styles.status}>{selecionado ? 'Selecionado' : 'Toque para selecionar'}</Text>
            </TouchableOpacity>
          );
        })}

        <TouchableOpacity
          style={[styles.primaryButton, !clienteSelecionado && styles.primaryButtonDisabled]}
          onPress={emitir}
          disabled={!clienteSelecionado}
        >
          <Text style={styles.primaryButtonText}>Emitir procuração em PDF</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.linkButton} onPress={() => navigation.goBack()}>
          <Text style={styles.linkButtonText}>Voltar</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F4F4' },
  header: { backgroundColor: '#0B3A63', paddingVertical: 18, paddingHorizontal: 16 },
  headerTitle: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
  headerSubtitle: { color: '#DCE9F5', fontSize: 14, marginTop: 4 },
  content: { padding: 14, paddingBottom: 30 },
  searchBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderWidth: 1, borderColor: '#D4D8DD', borderRadius: 8, marginBottom: 18, paddingHorizontal: 12 },
  input: { flex: 1, height: 48, fontSize: 16 },
  searchIcon: { fontSize: 24, color: '#666' },
  loading: { marginVertical: 20 },
  emptyBox: { backgroundColor: '#fff', borderRadius: 10, padding: 16, alignItems: 'center', marginBottom: 16 },
  emptyTitle: { fontSize: 16, color: '#444', marginBottom: 12 },
  clienteCard: { backgroundColor: '#fff', borderRadius: 10, padding: 14, marginBottom: 12, borderWidth: 1, borderColor: '#D4D8DD' },
  clienteCardSelecionado: { borderColor: '#0B3A63', borderWidth: 2 },
  clienteNome: { fontSize: 18, fontWeight: 'bold', color: '#233A56', marginBottom: 4 },
  clienteDados: { fontSize: 14, color: '#555', marginBottom: 2 },
  status: { fontSize: 13, color: '#0B3A63', marginTop: 8, fontWeight: 'bold' },
  primaryButton: { backgroundColor: '#0B3A63', borderRadius: 8, paddingVertical: 15, alignItems: 'center', marginTop: 12 },
  primaryButtonDisabled: { backgroundColor: '#8DA3B5' },
  primaryButtonText: { color: '#fff', fontSize: 17, fontWeight: 'bold' },
  secondaryButton: { borderWidth: 2, borderColor: '#0B3A63', borderRadius: 8, paddingVertical: 11, paddingHorizontal: 18 },
  secondaryButtonText: { color: '#0B3A63', fontSize: 16, fontWeight: 'bold' },
  linkButton: { paddingVertical: 15, alignItems: 'center' },
  linkButtonText: { color: '#0B3A63', fontSize: 16, fontWeight: 'bold' },
});
