import client, { setAuthToken } from './client';

export const login = async (credentials) => {
  const { data } = await client.post('/auth/login', credentials);
  setAuthToken(data.token);
  return data;
};

export const register = async (payload) => {
  const { data } = await client.post('/auth/register', payload);
  setAuthToken(data.token);
  return data;
};

export const logout = () => {
  setAuthToken(null);
};
