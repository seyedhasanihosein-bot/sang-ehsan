import axios from 'axios';

const http = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '',
});

export default http;

export async function apiGet(url) {
  const { data } = await http.get(url);
  return data.data;
}

export async function apiPost(url, body) {
  const { data } = await http.post(url, body);
  return data.data;
}

export async function apiPatch(url, body) {
  const { data } = await http.patch(url, body);
  return data.data;
}

export async function apiDelete(url) {
  const { data } = await http.delete(url);
  return data.data;
}
