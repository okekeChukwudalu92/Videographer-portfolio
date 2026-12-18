import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import Login from './Login';
import ProjectsManager from './ProjectsManager';
import ContentEditor from './ContentEditor';
import PhotosManager from './PhotosManager';
import './admin.css';

const TABS = [
  ['projects', 'Projects'],
  ['content', 'About & Contact'],
  ['photos', 'Hero photos'],
];

export default function AdminApp() {
  const [session, setSession] = useState(undefined); // undefined = still checking
  const [tab, setTab] = useState('projects');

  useEffect(() => {
    document.title = 'Site editor';
    const m = document.createElement('meta');
    m.name = 'robots'; m.content = 'noindex, nofollow';
    document.head.appendChild(m);
    return () => m.remove();
  }, []);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => sub.subscription.unsubscribe();
  }, []);

  if (!supabase) return <p className="adm-wrap">Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.</p>;
  if (session === undefined) return <p className="adm-wrap">Loading…</p>;
  if (!session) return <Login />;

  return (
    <div className="adm-wrap">
      <header className="adm-head">
        <h1>Site editor</h1>
        <div>
          <a href="/" target="_blank" rel="noopener noreferrer">View site ↗</a>
          <button className="adm-link" onClick={() => supabase.auth.signOut()}>Log out</button>
        </div>
      </header>
      <nav className="adm-tabs">
        {TABS.map(([id, label]) => (
          <button key={id} className={tab === id ? 'on' : ''} onClick={() => setTab(id)}>{label}</button>
        ))}
      </nav>
      {tab === 'projects' && <ProjectsManager />}
      {tab === 'content' && <ContentEditor />}
      {tab === 'photos' && <PhotosManager />}
    </div>
  );
}
