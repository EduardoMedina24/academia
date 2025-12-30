import api from './api';

export const login = async (email: string, password: string) => {
  const res = await api.post('/auth/login', { email, password });

  // GUARDAMOS TODO LO QUE DEVUELVE EL BACKEND
  localStorage.setItem(
    'auth',
    JSON.stringify({
      token: res.data.token,
      role: res.data.role,
      mustChangePassword: res.data.mustChangePassword
    })
  );

  return res.data;
};

export const getAuthUser = () => {
  const auth = localStorage.getItem('auth');
  return auth ? JSON.parse(auth) : null;
};

export const logout = () => {
  localStorage.removeItem('auth');
};
