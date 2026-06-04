export const API_ROUTES = {
  fastapi: 'http://localhost:5000/api/v1/roadmaps',
  n8n: 'http://localhost:5678/webhook-test/api/v1/roadmaps',
};

export type BackendType = 'fastapi' | 'n8n';
