import { useCallback, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { uploadImage, removeImageByUrl } from '../lib/storage';

const EMPTY = { title: '', description: '', tools: '', link: '', thumbnail_url: '', featured: false };

const toForm = (p) => ({ ...p, tools: (p.tools || []).join(', '), link: p.link || '', description: p.description || '', thumbnail_url: p.thumbnail_url || '' });
const toTools = (s) => s.split(',').map((t) => t.trim()).filter(Boolean);

export default function ProjectsManager() {
  const [rows, setRows] = useState([]);
  const [editing, setEditing] = useState(null); // null | {id?, ...form}
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    const { data, error } = await supabase.from('projects').select('*').order('featured', { ascending: false }).order('sort_order').order('created_at');
    if (error) setMsg(error.message); else setRows(data);
  }, []);
  useEffect(() => { load(); }, [load]);

  const save = async (e) => {
    e.preventDefault();
    setBusy(true); setMsg('');
    try {
      const f = editing;
      const payload = {
        title: f.title.trim(),
        description: f.description.trim(),
        tools: toTools(f.tools),
        link: f.link.trim() || null,
        thumbnail_url: f.thumbnail_url || null,
        featured: !!f.featured,
      };
      if (!payload.title) throw new Error('A title is required.');
      if (payload.link && !/^https?:\/\//i.test(payload.link)) throw new Error('The video link must start with http:// or https://');
      const res = f.id
        ? await supabase.from('projects').update(payload).eq('id', f.id)
        : await supabase.from('projects').insert({ ...payload, sort_order: Math.min(0, ...rows.map((r) => r.sort_order)) - 1 });
      if (res.error) throw res.error;
      setEditing(null);
      await load();
    } catch (err) { setMsg(err.message); }
    setBusy(false);
  };

  const pickThumb = async (file) => {
    if (!file) return;
    setBusy(true); setMsg('');
    try {
      const url = await uploadImage(file, 'thumbnails');
      setEditing((s) => ({ ...s, thumbnail_url: url }));
    } catch (err) { setMsg(err.message); }
    setBusy(false);
  };

  const remove = async (p) => {
    if (!window.confirm(`Delete "${p.title}"? This cannot be undone.`)) return;
    const { error } = await supabase.from('projects').delete().eq('id', p.id);
    if (error) return setMsg(error.message);
    removeImageByUrl(p.thumbnail_url);
    load();
  };

  const move = async (i, dir) => {
    const j = i + dir;
    if (j < 0 || j >= rows.length) return;
    const next = [...rows];
    [next[i], next[j]] = [next[j], next[i]];
    setRows(next);
    const results = await Promise.all(next.map((r, idx) => supabase.from('projects').update({ sort_order: idx }).eq('id', r.id)));
    const failed = results.find((r) => r.error);
    if (failed) setMsg(failed.error.message);
    load();
  };

  if (editing) {
    return (
      <form className="adm-form" onSubmit={save}>
        <h2>{editing.id ? 'Edit project' : 'New project'}</h2>
        <label>Title<input value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value })} required /></label>
        <label>Description<textarea rows="3" value={editing.description} onChange={(e) => setEditing({ ...editing, description: e.target.value })} /></label>
        <label>Tools (separate with commas)<input value={editing.tools} onChange={(e) => setEditing({ ...editing, tools: e.target.value })} placeholder="Premiere Pro, DaVinci Resolve" /></label>
        <label>Video link (leave empty if the video isn’t ready)<input value={editing.link} onChange={(e) => setEditing({ ...editing, link: e.target.value })} placeholder="https://" /></label>
        <label>Thumbnail
          {editing.thumbnail_url && <img className="adm-thumb" src={editing.thumbnail_url} alt="" />}
          <input type="file" accept="image/*" onChange={(e) => pickThumb(e.target.files[0])} />
        </label>
        {editing.thumbnail_url && <button type="button" className="adm-link" onClick={() => setEditing({ ...editing, thumbnail_url: '' })}>Remove thumbnail</button>}
        <label className="adm-check"><input type="checkbox" checked={editing.featured} onChange={(e) => setEditing({ ...editing, featured: e.target.checked })} /> Feature at the top</label>
        {msg && <p className="adm-err">{msg}</p>}
        <div className="adm-row">
          <button disabled={busy}>{busy ? 'Saving…' : 'Save'}</button>
          <button type="button" className="adm-ghost" onClick={() => { setEditing(null); setMsg(''); }}>Cancel</button>
        </div>
      </form>
    );
  }

  return (
    <div>
      <div className="adm-row between">
        <h2>Projects</h2>
        <button onClick={() => setEditing({ ...EMPTY })}>+ Add project</button>
      </div>
      {msg && <p className="adm-err">{msg}</p>}
      <p className="adm-hint">Order here is the order on the site. Featured projects always sit first.</p>
      <ul className="adm-list">
        {rows.map((p, i) => (
          <li key={p.id}>
            {p.thumbnail_url ? <img className="adm-mini" src={p.thumbnail_url} alt="" /> : <span className="adm-mini empty" />}
            <div className="grow"><strong>{p.featured ? '★ ' : ''}{p.title}</strong><small>{p.link ? 'Video linked' : 'No video link'}</small></div>
            <button className="adm-ghost" onClick={() => move(i, -1)} disabled={i === 0} aria-label="Move up">↑</button>
            <button className="adm-ghost" onClick={() => move(i, 1)} disabled={i === rows.length - 1} aria-label="Move down">↓</button>
            <button className="adm-ghost" onClick={() => setEditing(toForm(p))}>Edit</button>
            <button className="adm-ghost danger" onClick={() => remove(p)}>Delete</button>
          </li>
        ))}
        {!rows.length && <li>No projects yet. The site is showing its built-in examples until you add one.</li>}
      </ul>
    </div>
  );
}
