import axios from 'axios';

export async function fetchEmailSettings() {
  const { data } = await axios.get('/api/platform/email-settings');
  return data;
}

export async function updateEmailSettings(payload: {
  email: { brevoApiKey?: string; senderName?: string; senderEmail?: string };
}) {
  const { data } = await axios.put('/api/platform/email-settings', payload);
  return data;
}
