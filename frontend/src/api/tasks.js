import client from './client';

export const fetchTasks = async (projectId) => {
  const { data } = await client.get(`/projects/${projectId}/tasks`);
  return data;
};

export const createTask = async (projectId, payload) => {
  const { data } = await client.post(`/projects/${projectId}/tasks`, payload);
  return data;
};

export const updateTask = async (projectId, taskId, payload) => {
  const { data } = await client.patch(`/projects/${projectId}/tasks/${taskId}`, payload);
  return data;
};

export const deleteTask = async (projectId, taskId) => {
  const { data } = await client.delete(`/projects/${projectId}/tasks/${taskId}`);
  return data;
};
