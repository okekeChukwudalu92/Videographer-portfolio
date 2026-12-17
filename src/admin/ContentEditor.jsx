import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

const lines = (s) => s.split('\n').map((x) => x.trim()).filter(Boolean);

export default function ContentEditor() {
  const [f, setF] = useState(null);
  const [msg, setMsg] = useState('');
  const [ok, setOk] = useState(false);

  useEffect(() => {
    supabase.from('site_content').select('*').eq('id', 1).maybeSingle().then(({ data, error }) => {
      if (error) return setMsg(error.message);
      const d = data || {};
      setF({
        name: d.name || '', tagline: d.tagline || '', bio: d.bio || '',
        skills: (d.skills || []).join('\n'), tools: (d.tools || []).join('\n'),
        email: d.email || '', whatsapp: d.whatsapp || '', instagram: d.instagram || '', youtube: d.youtube || '',
      });
    });
  }, []);

  if (!f) return <p>{msg || 'Loading…'}</p>;
  const set = (k) => (e) => { setF({ ...f, [k]: e.target.value }); setOk(false); };

  const save = async (e) => {
    e.preventDefault();
    setMsg(''); setOk(false);
    for (const k of ['instagram', 'youtube']) {
      if (f[k].trim() && !/^https?:\/\//i.test(f[k].trim())) return setMsg(`${k} link must start with https://`);
    }
    const { error } = await supabase.from('site_content').update({
      name: f.name.trim(), tagline: f.tagline.trim(), bio: f.bio.trim(),
      skills: lines(f.skills), tools: lines(f.tools),
      email: f.email.trim(), whatsapp: f.whatsapp.trim(), instagram: f.instagram.trim(), youtube: f.youtube.trim(),
      updated_at: new Date().toISOString(),
    }).eq('id', 1);
    if (error) setMsg(error.message); else setOk(true);
  };

  return (
    <form className="adm-form" onSubmit={save}>
      <h2>About & Contact</h2>
      <label>Name<input value={f.name} onChange={set('name')} /></label>
      <label>Tagline<input value={f.tagline} onChange={set('tagline')} /></label>
      <label>Bio (leave a blank line between paragraphs)<textarea rows="9" value={f.bio} onChange={set('bio')} /></label>
      <label>Skills (one per line)<textarea rows="6" value={f.skills} onChange={set('skills')} /></label>
      <label>Tools (one per line)<textarea rows="6" value={f.tools} onChange={set('tools')} /></label>
      <h3>Contact</h3>
      <label>Email<input type="email" value={f.email} onChange={set('email')} /></label>
      <label>WhatsApp number (with country code, digits only)<input value={f.whatsapp} onChange={set('whatsapp')} placeholder="2348012345678" /></label>
      <label>Instagram link<input value={f.instagram} onChange={set('instagram')} placeholder="https://instagram.com/yourname" /></label>
      <label>YouTube link<input value={f.youtube} onChange={set('youtube')} placeholder="https://youtube.com/@yourname" /></label>
      {msg && <p className="adm-err">{msg}</p>}
      {ok && <p className="adm-ok">Saved. The live site updates on next refresh.</p>}
      <button>Save changes</button>
    </form>
  );
}
