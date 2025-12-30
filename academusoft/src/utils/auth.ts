export const getAuthUser = () => {
  const auth = localStorage.getItem('auth');
  return auth ? JSON.parse(auth) : null;
};

export const isAdmin = () => {
  const user = getAuthUser();
  return user?.role === 'admin';
};

export const isDocente = () => {
  const user = getAuthUser();
  return user?.role === 'docente';
};

export const isEstudiante = () => {
  const user = getAuthUser();
  return user?.role === 'estudiante';
};
