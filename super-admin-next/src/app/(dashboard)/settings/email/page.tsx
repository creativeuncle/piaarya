'use client';

import { useEffect, useState } from 'react';
import { fetchEmailSettings, updateEmailSettings } from '../../../../lib/api/emailSettings';

const EMPTY_FORM = {
  brevoApiKey: '',
  brevoApiKeyMasked: '',
  hasBrevoApiKey: false,
  senderName: 'Cart Dodo',
  senderEmail: '',
};

export default function PlatformEmailSettings() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  function load() {
    fetchEmailSettings()
      .then((data) => {
        setForm({
          brevoApiKey: '',
          brevoApiKeyMasked: data.email.brevoApiKeyMasked,
          hasBrevoApiKey: data.email.hasBrevoApiKey,
          senderName: data.email.senderName,
          senderEmail: data.email.senderEmail,
        });
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }

  useEffect(load, []);

  function setField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSave() {
    setSaving(true);
    setMessage('');
    try {
      const data = await updateEmailSettings({
        email: { brevoApiKey: form.brevoApiKey, senderName: form.senderName, senderEmail: form.senderEmail },
      });
      setForm({
        brevoApiKey: '',
        brevoApiKeyMasked: data.email.brevoApiKeyMasked,
        hasBrevoApiKey: data.email.hasBrevoApiKey,
        senderName: data.email.senderName,
        senderEmail: data.email.senderEmail,
      });
      setMessage('Platform email settings updated.');
    } catch (err) {
      setMessage(err.response?.data?.message || err.message);
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <p className="p-6 text-gray-400 text-sm">Loading...</p>;

  return (
    <div className="p-6 max-w-xl">
      <h1 className="text-2xl font-semibold text-gray-900 mb-2">Platform Email Settings</h1>
      <p className="text-sm text-gray-500 mb-6">
        CartDodo's own Brevo account — used only for the cartdodo.com marketing site's Contact form (delivered to
        CartDodo's own support inbox). Unlike a store's own Settings → Notifications email, this isn't tied to any
        one store. Get your API key from Brevo → SMTP &amp; API → API Keys.
      </p>

      {message && <p className="text-sm text-gray-600 mb-4">{message}</p>}

      <div className="bg-white rounded-lg shadow border border-gray-100 p-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Brevo API Key</label>
          <input
            className="input"
            type="password"
            value={form.brevoApiKey}
            onChange={(e) => setField('brevoApiKey', e.target.value)}
            placeholder={form.hasBrevoApiKey ? form.brevoApiKeyMasked : 'Enter API key'}
          />
          {form.hasBrevoApiKey && (
            <p className="text-xs text-gray-400 mt-1">Currently saved: {form.brevoApiKeyMasked}. Leave blank to keep it.</p>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Sender Name</label>
          <input className="input" value={form.senderName} onChange={(e) => setField('senderName', e.target.value)} />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Sender Email</label>
          <input
            className="input"
            type="email"
            value={form.senderEmail}
            onChange={(e) => setField('senderEmail', e.target.value)}
            placeholder="support@cartdodo.com"
          />
          <p className="text-xs text-gray-400 mt-1">Must be a sender verified in your Brevo account.</p>
        </div>
      </div>

      <button
        onClick={handleSave}
        disabled={saving}
        className="mt-6 bg-gray-900 text-white text-sm font-medium px-5 py-2.5 rounded-md disabled:opacity-60"
      >
        {saving ? 'Saving...' : 'Save'}
      </button>
    </div>
  );
}
