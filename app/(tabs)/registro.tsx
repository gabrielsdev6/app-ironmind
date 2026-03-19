import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, Alert } from 'react-native';
import { useRouter } from 'expo-router'; 
import { useUser } from '../../context/UserContext'; 

export default function RegistroScreen() {
  const router = useRouter();
  const { setUser } = useUser(); 

  // Estados para os inputs
  const [nome, setNome] = useState('');
  const [idade, setIdade] = useState('');
  const [sexo, setSexo] = useState('');
  const [altura, setAltura] = useState('');
  const [peso, setPeso] = useState('');
  const [usuario, setUsuario] = useState(''); // Este será o e-mail no Firebase
  const [senha, setSenha] = useState('');

  const irParaObjetivo = () => {
    // Validação: Verificando se campos cruciais estão vazios
    if (!nome || !peso || !altura || !usuario || !senha) {
      Alert.alert("Atenção", "Por favor, preencha todos os campos, incluindo usuário e senha!");
      return;
    }

    // Verificação de segurança para o Firebase (senha mínima de 6 caracteres)
    if (senha.length < 6) {
      Alert.alert("Erro", "A senha deve ter pelo menos 6 caracteres.");
      return;
    }

    // SALVANDO TUDO NO CONTEXTO
    setUser({
      nome,
      idade,
      peso,
      altura,
      sexo,
      usuario, // AGORA SALVAMOS O USUÁRIO
      senha,   // AGORA SALVAMOS A SENHA
      objetivo: '' 
    });

    router.push('/objetivo');
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        <View style={styles.header}>
          <Text style={styles.titulo}>Crie sua conta{'\n'}gratuitamente</Text>
          <Text style={styles.subtitulo}>Preencha os campos abaixo para prosseguir</Text>
        </View>

        <View style={styles.form}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Nome:</Text>
            <TextInput style={styles.input} placeholder="Nome completo" value={nome} onChangeText={setNome} />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Idade:</Text>
            <TextInput style={styles.input} placeholder="Idade" keyboardType="numeric" value={idade} onChangeText={setIdade} />
          </View>
          
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Sexo:</Text>
            <View style={styles.sexoContainer}>
              <TouchableOpacity 
                style={[styles.sexoBotao, sexo === 'Masculino' && styles.sexoBotaoSelecionado]}
                onPress={() => setSexo('Masculino')}
              >
                <Text style={[styles.sexoTexto, sexo === 'Masculino' && styles.sexoTextoSelecionado]}>Masculino</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={[styles.sexoBotao, sexo === 'Feminino' && styles.sexoBotaoSelecionado]}
                onPress={() => setSexo('Feminino')}
              >
                <Text style={[styles.sexoTexto, sexo === 'Feminino' && styles.sexoTextoSelecionado]}>Feminino</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Altura:</Text>
            <TextInput style={styles.input} placeholder="Ex: 1.80" keyboardType="numeric" value={altura} onChangeText={setAltura} />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Peso atual:</Text>
            <TextInput style={styles.input} placeholder="Peso em kg" keyboardType="numeric" value={peso} onChangeText={setPeso} />
          </View>

          <Text style={styles.sectionTitle}>Informações de login</Text>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>E-mail (Usuário):</Text>
            <TextInput 
              style={styles.input} 
              placeholder="seu@email.com" 
              autoCapitalize="none" 
              keyboardType="email-address"
              value={usuario} 
              onChangeText={setUsuario} 
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Senha (mínimo 6 caracteres):</Text>
            <TextInput 
              style={styles.input} 
              placeholder="Senha forte" 
              secureTextEntry={true} 
              value={senha} 
              onChangeText={setSenha} 
            />
          </View>
        </View>

        <TouchableOpacity style={styles.botaoAcessar} onPress={irParaObjetivo}>
          <Text style={styles.textoBotaoAcessar}>Continuar</Text>
        </TouchableOpacity>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#ffffff' },

  scrollContent: { paddingHorizontal: 40, paddingTop: 60, paddingBottom: 40 },

  header: { marginBottom: 30, alignItems: 'flex-start' },

  titulo: { fontSize: 32, color: '#22c55e', fontWeight: 'bold', marginBottom: 10, lineHeight: 36 },

  subtitulo: { fontSize: 14, color: '#666666' },

  form: { marginBottom: 20 },

  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#666666', marginTop: 10, marginBottom: 20 },

  inputGroup: { marginBottom: 20 },

  label: { fontSize: 12, fontWeight: 'bold', color: '#000000', marginBottom: 5 },

  input: { height: 40, 
    borderBottomWidth: 1, 
    borderBottomColor: '#e0e0e0', 
    fontSize: 16, 
    color: '#333333' 
  },

  botaoAcessar: { backgroundColor: '#4ade80', 
    paddingVertical: 15, 
    borderRadius: 25, 
    alignItems: 'center', 
    marginTop: 10
   },

  textoBotaoAcessar: { color: '#ffffff', 
    fontSize: 16, 
    fontWeight: 'bold' },

  sexoContainer: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    marginTop: 5 },

  sexoBotao: { 
    flex: 1, 
    borderWidth: 1, 
    borderColor: '#e0e0e0', 
    paddingVertical: 10, 
    borderRadius: 8, 
    alignItems: 'center', 
    marginHorizontal: 5, 
    backgroundColor: '#f9f9f9' },

  sexoBotaoSelecionado: {
     backgroundColor: '#4ade80', borderColor: '#4ade80'
   },

  sexoTexto: { 
    color: '#666666', fontWeight: 'bold' 
  },

  sexoTextoSelecionado: { 
    color: '#ffffff'
   }

});