import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, StatusBar, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons'; 
import { useRouter } from 'expo-router';
import { useUser } from '../../context/UserContext';
// IMPORTANTE: Importamos o auth do seu config e a função signOut do Firebase
import { auth } from '../../firebaseConfig'; 
import { signOut } from 'firebase/auth';

export default function HomeScreen() {
  const router = useRouter();
  const { user, setUser } = useUser();
  const [abaAtiva, setAbaAtiva] = useState('dieta');

  // FUNÇÃO DE LOGOUT (SAIR)
  const handleLogout = () => {
    Alert.alert(
      "Sair do App",
      "Tem certeza que deseja encerrar sua sessão?",
      [
        { text: "Cancelar", style: "cancel" },
        { 
          text: "Sair", 
          style: "destructive", 
          onPress: async () => {
            try {
              await signOut(auth); // 1. Desloga do Firebase
              setUser({ // 2. Limpa a memória do app
                nome: '', idade: '', peso: '', altura: '', sexo: '', objetivo: '', usuario: '', senha: ''
              });
              router.replace('/'); // 3. Volta para o Login
            } catch (error) {
              Alert.alert("Erro", "Não foi possível sair do app.");
            }
          } 
        }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      
      {/* CABEÇALHO COM BOTÃO DE SAIR */}
      <View style={styles.header}>
        <View>
          <Text style={styles.saudacao}>Olá, {user.nome || 'Guerreiro'}! 👊</Text>
          <Text style={styles.subtitulo}> 
            Foco atual: <Text style={styles.destaqueVerde}>{user.objetivo || 'Carregando...'}</Text>
          </Text>
        </View>

        {/* BOTÃO DE SAIR (LOGOUT) */}
        <TouchableOpacity style={styles.botaoSair} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={24} color="#ef4444" />
          <Text style={styles.textoBotaoSair}>Sair</Text>
        </TouchableOpacity>
      </View>

      {/* CORPO DO APP (VERDE ESCURO) */}
      <View style={styles.corpo}>
        
        {/* SELETOR DE ABAS */}
        <View style={styles.tabContainer}>
          <TouchableOpacity 
            style={[styles.tabButton, abaAtiva === 'dieta' && styles.tabActive]}
            onPress={() => setAbaAtiva('dieta')}
          >
            <Text style={[styles.tabText, abaAtiva === 'dieta' && styles.tabTextActive]}>Dieta</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.tabButton, abaAtiva === 'treino' && styles.tabActive]}
            onPress={() => setAbaAtiva('treino')}
          >
            <Text style={[styles.tabText, abaAtiva === 'treino' && styles.tabTextActive]}>Treino</Text>
          </TouchableOpacity>
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          
          {abaAtiva === 'dieta' ? (
            <View>
              {/* Card Exemplo Dieta */}
              <View style={styles.card}>
                <Text style={styles.cardTitulo}>Cafe da Manhã</Text>
                <Text style={styles.cardDescricao}>• 3 Ovos mexidos{'\n'}• Café sem açúcar</Text>
              </View>
            </View>
          ) : (
            <View>
              {/* Card Exemplo Treino */}
              <View style={styles.card}>
                <Text style={styles.cardTitulo}>Treino A</Text>
                <Text style={styles.cardDescricao}>• Supino Reto: 4x12</Text>
              </View>
            </View>
          )}

          <TouchableOpacity style={styles.botaoIA} onPress={() => alert('Integrando IA...')}>
            <Ionicons name="sparkles" size={20} color="#ffffff" />
            <Text style={styles.textoBotaoIA}>Gerar Plano com IA</Text>
          </TouchableOpacity>

        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

// ================= ESTILOS =================
const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#ffffff' },
  header: {
    flexDirection: 'row', // Coloca o texto e o botão de sair lado a lado
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 25,
    paddingVertical: 20,
    backgroundColor: '#ffffff',
  },
  saudacao: { fontSize: 24, fontWeight: 'bold', color: '#000000' },
  subtitulo: { fontSize: 16, color: '#666666', marginTop: 4 },
  destaqueVerde: { color: '#1df26d', fontWeight: 'bold' },
  
  botaoSair: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  textoBotaoSair: {
    fontSize: 10,
    color: '#ef4444',
    fontWeight: 'bold',
    marginTop: 2,
  },

  corpo: { flex: 1, backgroundColor: '#04421e' },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#022c14',
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 15,
    padding: 6,
  },
  tabButton: { flex: 1, paddingVertical: 12, alignItems: 'center', borderRadius: 10 },
  tabActive: { backgroundColor: '#1df26d' },
  tabText: { fontSize: 15, fontWeight: 'bold', color: '#ffffff' },
  tabTextActive: { color: '#000000' },
  scrollContent: { paddingHorizontal: 20, paddingTop: 25, paddingBottom: 40 },
  card: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#065f2b',
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
  },
  cardTitulo: { fontSize: 20, fontWeight: 'bold', color: '#ffffff', marginBottom: 15 },
  cardDescricao: { fontSize: 15, color: '#f0f0f0', lineHeight: 24 },
  botaoIA: {
    flexDirection: 'row',
    backgroundColor: '#000000',
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
    borderWidth: 1,
    borderColor: '#1df26d',
  },
  textoBotaoIA: { color: '#ffffff', fontSize: 16, fontWeight: 'bold', marginLeft: 10 }
});