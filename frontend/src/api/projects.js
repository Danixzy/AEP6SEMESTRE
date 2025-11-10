import client from './client';

export const fetchProjects = async () => {
  const { data } = await client.get('/projects');
  return data;
};

export const fetchProject = async (projectId) => {
  const { data } = await client.get(`/projects/${projectId}`);
  return data;
};

export const createProject = async (payload) => {
  const { data } = await client.post('/projects', payload);
  return data;
};

export const updateProject = async (projectId, payload) => {
  const { data } = await client.put(`/projects/${projectId}`, payload);
  return data;
};

export const deleteProject = async (projectId) => {
  const { data } = await client.delete(`/projects/${projectId}`);
  return data;
};
