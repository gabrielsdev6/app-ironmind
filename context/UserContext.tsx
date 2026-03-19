import React, { createContext, useState, useContext } from 'react';

interface UserData {
  nome: string;
  idade: string;
  peso: string;
  altura: string;
  sexo: string;
  objetivo: string;
  usuario: string; // Campo de e-mail
  senha?: string;
}

const UserContext = createContext<any>(null);

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserData>({
    nome: '', idade: '', peso: '', altura: '', sexo: '', objetivo: '', usuario: '', senha: ''
  });

  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  );
}

export const useUser = () => useContext(UserContext);