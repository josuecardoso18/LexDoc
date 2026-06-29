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
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { api } from '../services/api';

export default function Clientes({ navigation, route }) {
  const advogado = route.params?.advogado;

  const [busca, setBusca] = useState('');
  const [clientes, setClientes] = useState([]);
  const [aberto, setAberto] = useState({});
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

  function texto(valor) {
    return valor || '';
  }

  function estadoCivilFormatado(valor) {
    const mapa = {
      solteiro: 'solteiro(a)',
      casado: 'casado(a)',
      divorciado: 'divorciado(a)',
      viuvo: 'viúvo(a)',
    };
    return mapa[valor] || valor || '';
  }

  function dataExtenso() {
    return new Date().toLocaleDateString('pt-BR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  }

  async function gerarProcuracao(cliente) {
    if (!advogado) {
      Alert.alert('Erro', 'Dados do advogado não encontrados. Faça login novamente.');
      return;
    }

    try {
      const local = texto(cliente.cidade) || texto(advogado.cidade) || 'Niterói';

      const html = `
        <html>
          <head>
            <meta charset="UTF-8" />
            <style>
              body {
                font-family: Arial, Helvetica, sans-serif;
                padding: 45px;
                font-size: 14px;
                line-height: 1.7;
                color: #000;
              }
              h1 {
                text-align: center;
                font-size: 20px;
                margin-bottom: 40px;
              }
              p {
                text-align: justify;
                margin-bottom: 18px;
              }
              .assinatura {
                margin-top: 80px;
                text-align: center;
              }
              .linha {
                margin: 0 auto 5px auto;
                width: 320px;
                border-top: 1px solid #000;
              }
            </style>
          </head>
          <body>
            <h1>PROCURAÇÃO</h1>

            <p>
              <strong>OUTORGANTE:</strong> ${texto(cliente.nome)},
              ${texto(cliente.nacionalidade)},
              ${estadoCivilFormatado(cliente.estadoCivil)},
              ${texto(cliente.profissao)},
              portador(a) da carteira de identidade nº ${texto(cliente.identidade)},
              expedida pelo ${texto(cliente.orgaoExpedidor)},
              inscrito(a) no CPF sob o nº ${texto(cliente.cpf)},
              residente e domiciliado(a) na ${texto(cliente.logradouro)},
              nº ${texto(cliente.numero)},
              ${texto(cliente.complemento)},
              ${texto(cliente.cidade)}/${texto(cliente.uf)},
              CEP ${texto(cliente.cep)}.
            </p>

            <p>
              <strong>OUTORGADO:</strong> ${texto(advogado.nome)},
              advogado(a), inscrito(a) na OAB sob o nº ${texto(advogado.oab)},
              com escritório profissional na ${texto(advogado.logradouro)},
              nº ${texto(advogado.numero)},
              ${texto(advogado.complemento)},
              ${texto(advogado.cidade)}/${texto(advogado.uf)},
              CEP ${texto(advogado.cep)},
              e-mail ${texto(advogado.email)}, telefone ${texto(advogado.telefone)}.
            </p>

            <p>
              Pelo presente instrumento particular de procuração, o(a) OUTORGANTE nomeia e constitui
              seu bastante procurador o(a) OUTORGADO acima qualificado, conferindo-lhe poderes da
              cláusula <em>ad judicia et extra</em>, para o foro em geral, em qualquer Juízo,
              instância ou tribunal, bem como perante órgãos públicos, autarquias, repartições
              administrativas e entidades privadas.
            </p>

            <p>
              Ficam conferidos poderes para propor ações, apresentar defesas, recursos, requerimentos,
              manifestações, acompanhar processos, receber citações e intimações, firmar declarações,
              acordar, transigir, desistir, renunciar, receber e dar quitação, assinar documentos,
              requerer certidões, praticar atos perante órgãos administrativos, substabelecer, com ou
              sem reserva de poderes, e praticar todos os demais atos necessários ao fiel cumprimento
              deste mandato.
            </p>

            <p>${local}, ${dataExtenso()}.</p>

            <div class="assinatura">
              <div class="linha"></div>
              ${texto(cliente.nome)}<br />
              Outorgante
            </div>
          </body>
        </html>
      `;

      const arquivo = await Print.printToFileAsync({ html });

      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(arquivo.uri, {
          mimeType: 'application/pdf',
          dialogTitle: 'Compartilhar procuração',
          UTI: 'com.adobe.pdf',
        });
      } else {
        await Print.printAsync({ uri: arquivo.uri });
      }
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível gerar a procuração em PDF.');
    }
  }

  async function excluirCliente(cliente) {
    Alert.alert('Confirmar', `Deseja excluir ${cliente.nome}?`, [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: async () => {
          try {
            await api.excluirCliente(cliente.id);
            carregarClientes();
          } catch (error) {
            Alert.alert('Erro', error.message || 'Não foi possível excluir o cliente.');
          }
        },
      },
    ]);
  }

  function toggleItem(id) {
    setAberto((atual) => ({ ...atual, [id]: !atual[id] }));
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Clientes</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.searchBox}>
          <TextInput
            style={styles.input}
            placeholder="Pesquisar"
            value={busca}
            onChangeText={setBusca}
            onSubmitEditing={carregarClientes}
          />
          <TouchableOpacity onPress={carregarClientes}>
            <Text style={styles.searchIcon}>⌕</Text>
          </TouchableOpacity>
        </View>

        {carregando && <ActivityIndicator />}
        {!carregando && clientes.length === 0 && <Text style={styles.empty}>Nenhum cliente encontrado.</Text>}

        {clientes.map((cliente) => (
          <View key={cliente.id || cliente.cpf}>
            <TouchableOpacity style={styles.item} onPress={() => toggleItem(cliente.id)}>
              <Text style={styles.itemText}>{cliente.nome}</Text>
              <Text style={styles.arrow}>{aberto[cliente.id] ? '▴' : '▾'}</Text>
            </TouchableOpacity>

            {aberto[cliente.id] && (
              <View style={styles.detailsBox}>
                <Text style={styles.detailSmall}>
                  {cliente.nacionalidade} | {cliente.identidade} | {cliente.orgaoExpedidor} | CPF {cliente.cpf} | {cliente.estadoCivil}
                </Text>
                <Text style={styles.detailText}>{cliente.email}</Text>
                <Text style={styles.detailText}>{cliente.telefone}</Text>
                <Text style={styles.detailText}>
                  {cliente.logradouro}, {cliente.numero} {cliente.complemento} - {cliente.cidade}/{cliente.uf}
                </Text>
                <Text style={styles.detailText}>CEP: {cliente.cep}</Text>

                <View style={styles.buttonRow}>
                  <TouchableOpacity style={styles.smallButton} onPress={() => navigation.navigate('FormularioCliente', { cliente })}>
                    <Text style={styles.smallButtonText}>Editar</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.smallButton} onPress={() => excluirCliente(cliente)}>
                    <Text style={styles.smallButtonText}>Excluir</Text>
                  </TouchableOpacity>
                </View>

                <TouchableOpacity style={styles.pdfButton} onPress={() => gerarProcuracao(cliente)}>
                  <Text style={styles.pdfButtonText}>Gerar procuração em PDF</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        ))}

        <TouchableOpacity style={styles.addButton} onPress={() => navigation.navigate('FormularioCliente')}>
          <Text style={styles.addButtonText}>Cadastrar novo cliente</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F4F4' },
  header: { backgroundColor: '#0B3A63', paddingVertical: 18, paddingHorizontal: 16 },
  headerTitle: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
  content: { padding: 14, paddingBottom: 30 },
  searchBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderWidth: 1, borderColor: '#D4D8DD', borderRadius: 8, marginBottom: 18, paddingHorizontal: 12 },
  input: { flex: 1, height: 48, fontSize: 16 },
  searchIcon: { fontSize: 24, color: '#666' },
  empty: { textAlign: 'center', color: '#666', marginVertical: 18 },
  item: { borderBottomWidth: 1, borderBottomColor: '#CFCFCF', paddingVertical: 14, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  itemText: { fontSize: 18, color: '#233A56' },
  arrow: { fontSize: 18, color: '#222' },
  detailsBox: { paddingTop: 8, paddingBottom: 12, borderBottomWidth: 1, borderBottomColor: '#CFCFCF' },
  detailSmall: { fontSize: 13, color: '#777', marginBottom: 4 },
  detailText: { fontSize: 15, color: '#555', marginBottom: 2 },
  buttonRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
  smallButton: { borderWidth: 1.5, borderColor: '#6C8AA5', borderRadius: 8, paddingVertical: 8, paddingHorizontal: 14, width: '48%', alignItems: 'center', backgroundColor: '#F8FAFC' },
  smallButtonText: { color: '#4A6780', fontSize: 15, fontWeight: '600' },
  pdfButton: { backgroundColor: '#0B3A63', borderRadius: 8, paddingVertical: 11, alignItems: 'center', marginTop: 10 },
  pdfButtonText: { color: '#fff', fontSize: 15, fontWeight: 'bold' },
  addButton: { backgroundColor: '#0B3A63', borderRadius: 8, paddingVertical: 16, alignItems: 'center', marginTop: 22 },
  addButtonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
});
