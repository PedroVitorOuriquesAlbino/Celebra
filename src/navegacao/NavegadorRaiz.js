import React from 'react';
import NavegadorAutenticacao from './NavegadorAutenticacao';
import NavegadorOrganizador from './NavegadorOrganizador';
import NavegadorTecnico from './NavegadorTecnico';
import TelaVinculoEmpresa from '../telas/autenticacao/TelaVinculoEmpresa';

// Escolhe as telas de acordo com a sessão e o perfil do usuário.
export default function NavegadorRaiz({ currentUser, setCurrentUser, onLogout }) {
  if (!currentUser) {
    return (
      <NavegadorAutenticacao
        onLoginSuccess={(usuario) => setCurrentUser(usuario)}
        onRegisterSuccess={(usuario) => setCurrentUser(usuario)}
      />
    );
  }

  if (!currentUser.idEmpresa) {
    return (
      <TelaVinculoEmpresa
        user={currentUser}
        onLogout={onLogout}
        onVinculoConcluido={setCurrentUser}
      />
    );
  }

  if (currentUser.papel !== true) {
    return <NavegadorTecnico user={currentUser} onLogout={onLogout} />;
  }

  // Organizador
  return <NavegadorOrganizador usuario={currentUser} setCurrentUser={setCurrentUser} onLogout={onLogout} />;
}

export const RootNavigator = NavegadorRaiz;
