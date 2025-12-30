import api from './api';

export const getMySubjects = async () => {
  const res = await api.get('/subjects/my');
  return res.data;
};

export const createSubject = async (data: any) => {
  const res = await api.post('/subjects', data);
  return res.data;
};
