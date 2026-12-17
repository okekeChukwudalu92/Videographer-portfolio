import { useCallback, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { uploadImage, removeImageByUrl } from '../lib/storage';

export default function PhotosManager() {
  const [rows, setRows] = useState([]);
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    const { data, error } = await supabase.from('hero_photos').select('*').order('sort_order').order('created_at');
    if (error) setMsg(error.message); else setRows(data);
  }, []);
  useEffect(() => { load(); }, [load]);

  const add = async (files) => {
    setBusy(true); setMsg('');
    try {
      let order = Math.max(-1, ...rows.map((r) => r.sort_order)) + 1;
      for (const file of files) {
        const url = await uploadImage(file, 'hero');
        const { error } = await supabase.from('hero_photos').insert({ image_url: url, sort_order: order++ });
        if (error) throw error;
      }
    } catch (err) { setMsg(err.message); }
    setBusy(false);
    load();
  };

  const remove = async (p) => {
    if (!window.confirm('Delete this photo?')) return;
    const { error } = await supabase.from('hero_photos').delete().eq('id', p.id);
    if (error) return setMsg(error.message);
    removeImageByUrl(p.image_url);
    load();
  };

  const move = async (i, dir) => {
    const j = i + dir;
    if (j < 0 || j >= rows.length) return;
    const next = [...rows];
    [next[i], next[j]] = [next[j], next[i]];
    setRows(next);
    await Promise.all(next.map((r, idx) => supabase.from('hero_photos').update({ sort_order: idx }).eq('id', r.id)));
    load();
  };

  return (
    <div>
      <h2>Hero photos</h2>
      <p className="adm-hint">These rotate on the home section. While this list is empty, the site shows its original five photos. Once you add one here, only the photos listed here are shown.</p>
      <label className="adm-upload">{busy ? 'Uploading…' : '+ Add photos'}
        <input type="file" accept="image/*" multiple disabled={busy} onChange={(e) => add([...e.target.files])} />
      </label>
      {msg && <p className="adm-err">{msg}</p>}
      <ul className="adm-grid">
        {rows.map((p, i) => (
          <li key={p.id}>
            <img src={p.image_url} alt="" />
            <div className="adm-row">
              <button className="adm-ghost" onClick={() => move(i, -1)} disabled={i === 0} aria-label="Move earlier">←</button>
              <button className="adm-ghost" onClick={() => move(i, 1)} disabled={i === rows.length - 1} aria-label="Move later">→</button>
              <button className="adm-ghost danger" onClick={() => remove(p)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
