// Importa as funções básicas do Firebase
import { initializeApp } from "firebase/app";

// IMPORTANTE: Importa os serviços de Autenticação e Banco de Dados
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Sua configuração (já com as suas chaves)
const firebaseConfig = {
  apiKey: "AIzaSyADLdsVVPHEAEvukF5HiL5kq9HzOTXjQ5g",
  authDomain: "ironmind-695df.firebaseapp.com",
  projectId: "ironmind-695df",
  storageBucket: "ironmind-695df.firebasestorage.app",
  messagingSenderId: "1095457796810",
  appId: "1:1095457796810:web:192a25474edaee6f2e3a33"
};

// Inicializa o Firebase
const app = initializeApp(firebaseConfig);

// EXPORTA para o resto do app usar:
export const auth = getAuth(app); // Para Login/Cadastro
export const db = getFirestore(app); // Para o Banco de Dados Firestore