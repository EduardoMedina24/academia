import axios from 'axios';

const API = 'http://localhost:3000/api/dashboard';

export const getDashboardStats = async (token: string) => {
  const res = await axios.get(`${API}/stats`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
  return res.data;
};
