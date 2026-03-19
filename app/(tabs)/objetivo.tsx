import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { useUser } from '../../context/UserContext';
import { auth, db } from '../../firebaseConfig'; 
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';

export default function ObjetivoScreen() {
  const router = useRouter();
  const { user, setUser } = useUser();
  const [objetivoSelecionado, setObjetivoSelecionado] = useState('');
  const [carregando, setCarregando] = useState(false);

  const finalizarCadastro = async () => {
    if (!objetivoSelecionado) {
      Alert.alert('Atenção', 'Selecione um objetivo!');
      return;
    }

    // LOG DE TESTE: Vamos ver no terminal o que o app está tentando enviar
    console.log("Dados no Contexto:", user);

    setCarregando(true);
    try {
      // 1. Cria o login no Firebase
      const userCredential = await createUserWithEmailAndPassword(
        auth, 
        user.usuario.trim(), // Remove espaços extras
        user.senha
      );
      
      const dadosFinais = {
        nome: user.nome,
        idade: user.idade,
        peso: user.peso,
        altura: user.altura,
        sexo: user.sexo,
        objetivo: objetivoSelecionado,
        email: user.usuario,
        uid: userCredential.user.uid
      };

      await setDoc(doc(db, "usuarios", userCredential.user.uid), dadosFinais);
      
      setUser(dadosFinais);
      router.replace('/home');
    } catch (error: any) {
      console.log("ERRO REAL DO FIREBASE:", error.code);
      
      // Mensagens amigáveis para cada erro
      let msg = "Erro ao cadastrar.";
      if (error.code === 'auth/invalid-email') msg = "O 'Usuário' deve ser um e-mail válido (ex: nome@email.com).";
      if (error.code === 'auth/weak-password') msg = "A senha deve ter pelo menos 6 caracteres.";
      if (error.code === 'auth/email-already-in-use') msg = "Este e-mail já está cadastrado.";
      if (error.code === 'auth/network-request-failed') msg = "Sem conexão com a internet.";

      Alert.alert("Erro no Cadastro", msg);
    } finally {
      setCarregando(false);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.titulo}>Olá, {user.nome}!{'\n'}Qual seu objetivo?</Text>
        
        {['Emagrecer', 'Ganhar Massa', 'Definição'].map((obj) => (
          <TouchableOpacity 
            key={obj} 
            style={[styles.card, objetivoSelecionado === obj && styles.cardActive]} 
            onPress={() => setObjetivoSelecionado(obj)}
          >
            <Text style={[styles.cardTitle, objetivoSelecionado === obj && styles.textActive]}>{obj}</Text>
          </TouchableOpacity>
        ))}

        <TouchableOpacity style={styles.btn} onPress={finalizarCadastro} disabled={carregando}>
          {carregando ? <ActivityIndicator color="#fff" /> : <Text style={styles.btnText}>Concluir</Text>}
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  scrollContent: { padding: 40, paddingTop: 60 },
  titulo: { fontSize: 28, fontWeight: 'bold', color: '#22c55e', marginBottom: 30 },
  card: { padding: 20, borderWidth: 1, borderColor: '#eee', borderRadius: 15, marginBottom: 15 },
  cardActive: { backgroundColor: '#4ade80', borderColor: '#4ade80' },
  cardTitle: { fontSize: 18, fontWeight: 'bold' },
  textActive: { color: '#fff' },
  btn: { backgroundColor: '#000', padding: 15, borderRadius: 25, alignItems: 'center', marginTop: 20 },
  btnText: { color: '#fff', fontWeight: 'bold' }
});