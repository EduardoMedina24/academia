import api from './api';

export const getMySchedule = async () => {
  const res = await api.get('/schedules/my');
  return res.data;
};

export const createSchedule = async (data: any) => {
  const res = await api.post('/schedules', data);
  return res.data;
};
