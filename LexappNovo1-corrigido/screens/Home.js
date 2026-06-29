import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  Image,
} from 'react-native';

export default function Home({ navigation, route }) {
  const advogado = route.params?.advogado;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Image
          source={require('../assets/logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />

        <Text style={styles.title}>Escolha qual seção deseja iniciar:</Text>

        <TouchableOpacity
          style={styles.card}
          onPress={() => navigation.navigate('FormularioCliente')}
        >
          <Text style={styles.icon}>▤</Text>
          <Text style={styles.cardText}>Envio de{`\n`}Formulário</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.card}
          onPress={() => navigation.navigate('EmitirProcuracao', { advogado })}
        >
          <Text style={styles.icon}>📄</Text>
          <Text style={styles.cardText}>Emitir{`\n`}Procuração</Text>
        </TouchableOpacity>



        <TouchableOpacity
          style={styles.cardSecondary}
          onPress={() => navigation.navigate('Cadastro')}
        >
          <Text style={styles.cardSecondaryText}>Cadastro de advogado</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.card}
          onPress={() => navigation.navigate('Clientes', { advogado })}
        >
          <Text style={styles.icon}>◯</Text>
          <Text style={styles.cardText}>Consulta de{`\n`}clientes</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  content: { alignItems: 'center', paddingTop: 30, paddingBottom: 30 },
  logo: { width: 180, height: 120, marginBottom: 25 },
  title: { fontSize: 22, color: '#4A4A4A', fontWeight: '600', marginBottom: 20, textAlign: 'center' },
  card: { width: '82%', backgroundColor: '#0B3D68', borderRadius: 12, paddingVertical: 28, paddingHorizontal: 20, alignItems: 'center', justifyContent: 'center', marginBottom: 22, elevation: 3 },
  icon: { fontSize: 42, color: '#FFFFFF', marginBottom: 12 },
  cardText: { fontSize: 18, color: '#FFFFFF', textAlign: 'center', fontWeight: '600', lineHeight: 24 },
  cardSecondary: { width: '82%', borderWidth: 2, borderColor: '#0B3D68', borderRadius: 12, paddingVertical: 14, alignItems: 'center', marginBottom: 22 },
  cardSecondaryText: { color: '#0B3D68', fontSize: 16, fontWeight: 'bold' },
});
