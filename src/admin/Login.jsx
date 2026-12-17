import { useState } from 'react';
import { supabase } from '../lib/supabase';
import './admin.css';

export default function Login() {
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true); setError('');
    const { email, password } = Object.fromEntries(new FormData(e.target));
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setError('Wrong email or password.');
    setBusy(false);
  };

  return (
    <form className="adm-login" onSubmit={submit}>
      <h1>Site editor</h1>
      <input name="email" type="email" placeholder="Email" autoComplete="username" required />
      <input name="password" type="password" placeholder="Password" autoComplete="current-password" required />
      {error && <p className="adm-err">{error}</p>}
      <button disabled={busy}>{busy ? 'Signing in…' : 'Log in'}</button>
    </form>
  );
}
