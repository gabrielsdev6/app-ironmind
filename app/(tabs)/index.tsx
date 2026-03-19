import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, Alert, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { auth, db } from '../../firebaseConfig'; 
import { signInWithEmailAndPassword } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { useUser } from '../../context/UserContext';

export default function LoginScreen() {
  const router = useRouter();
  const { setUser } = useUser();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [carregando, setCarregando] = useState(false);

  const handleLogin = async () => {
    if (!email || !senha) {
      Alert.alert("Erro", "Preencha todos os campos");
      return;
    }
    setCarregando(true);
    try {
      // 1. Loga no Firebase
      const userCredential = await signInWithEmailAndPassword(auth, email, senha);
      
      // 2. Busca os dados físicos do usuário no Firestore
      const docRef = doc(db, "usuarios", userCredential.user.uid);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        setUser(docSnap.data()); // Coloca os dados do banco no Contexto
        router.replace('/home');
      }
    } catch (error: any) {
      Alert.alert("Erro de Login", "E-mail ou senha incorretos.");
    } finally {
      setCarregando(false);
    }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logo}>IronMind</Text>
        <Text style={styles.titulo}>Seja Bem-vindo!</Text>
        <Text style={styles.subtitulo}>Efetue seu login</Text>
      </View>

      <View style={styles.form}>
        <TextInput style={styles.input} placeholder="E-mail" value={email} onChangeText={setEmail} autoCapitalize="none" />
        <TextInput style={styles.input} placeholder="Senha" secureTextEntry value={senha} onChangeText={setSenha} />
      </View>

      <TouchableOpacity style={styles.botaoAcessar} onPress={handleLogin} disabled={carregando}>
        {carregando ? <ActivityIndicator color="#fff" /> : <Text style={styles.textoBotaoAcessar}>Acessar</Text>}
      </TouchableOpacity>

      <View style={styles.footer}>
        <Text style={styles.textoFooter}>Ainda não se registrou?</Text>
        <TouchableOpacity onPress={() => router.push('/registro')} style={styles.botaoRegistro}>
          <Text style={styles.textoBotaoRegistro}>Crie sua conta</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#ffffff', justifyContent: 'center', paddingHorizontal: 40 },
  header: { alignItems: 'center', marginBottom: 40 },
  logo: { fontSize: 20, color: '#22c55e', fontWeight: 'bold', marginBottom: 40 },
  titulo: { fontSize: 28, color: '#22c55e', fontWeight: 'bold', marginBottom: 10 },
  subtitulo: { fontSize: 14, color: '#666666' },
  form: { marginBottom: 30 },
  input: { height: 50, borderBottomWidth: 1, borderBottomColor: '#e0e0e0', fontSize: 16, marginBottom: 20 },
  botaoAcessar: { backgroundColor: '#4ade80', paddingVertical: 15, borderRadius: 25, alignItems: 'center' },
  textoBotaoAcessar: { color: '#ffffff', fontSize: 16, fontWeight: 'bold' },
  footer: { alignItems: 'center', marginTop: 20 },
  textoFooter: { fontWeight: 'bold', marginBottom: 10 },
  botaoRegistro: { backgroundColor: '#000', paddingHorizontal: 30, paddingVertical: 10, borderRadius: 20 },
  textoBotaoRegistro: { color: '#fff' }
});