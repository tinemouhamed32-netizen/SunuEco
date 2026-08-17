import axios from 'axios';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3001',
  timeout: 8000,
});

export const loginDemoUser = async (email: string, password: string) => {
  try {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  } catch {
    const demoMap: Record<string, any> = {
      'citizen@sunu.eco': { user: { id: 'u-001', name: 'Awa Diop', email, role: 'citizen' }, token: 'demo-token-citizen' },
      'agent@sunu.eco': { user: { id: 'u-002', name: 'Mamadou Niane', email, role: 'agent' }, token: 'demo-token-agent' },
      'admin@sunu.eco': { user: { id: 'u-003', name: 'Seynabou Fall', email, role: 'admin' }, token: 'demo-token-admin' },
    };

    return demoMap[email] ?? {
      user: { id: 'u-001', name: 'Awa Diop', email, role: 'citizen' },
      token: 'demo-token-citizen',
    };
  }
};
