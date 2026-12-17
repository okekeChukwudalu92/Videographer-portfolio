import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { defaultContent, defaultProjects, defaultPhotos } from '../data/defaults';

const clean = (v) => (typeof v === 'string' ? v.trim() : v);

// Merge DB values over defaults, ignoring empty fields.
const mergeContent = (row) => {
  if (!row) return defaultContent;
  const out = { ...defaultContent };
  for (const k of Object.keys(defaultContent)) {
    const v = row[k];
    if (Array.isArray(v) ? v.length : clean(v)) out[k] = v;
  }
  return out;
};

export function usePortfolio() {
  const [state, setState] = useState({
    content: defaultContent,
    projects: defaultProjects,
    photos: defaultPhotos,
  });

  useEffect(() => {
    if (!supabase) return;
    let alive = true;
    (async () => {
      try {
        const [c, p, h] = await Promise.all([
          supabase.from('site_content').select('*').eq('id', 1).maybeSingle(),
          supabase.from('projects').select('*').order('featured', { ascending: false }).order('sort_order').order('created_at'),
          supabase.from('hero_photos').select('*').order('sort_order').order('created_at'),
        ]);
        if (!alive) return;
        setState({
          content: mergeContent(c.data),
          projects: p.data?.length ? p.data : defaultProjects,
          photos: h.data?.length ? h.data.map((x) => x.image_url) : defaultPhotos,
        });
      } catch (e) {
        console.error('Could not load portfolio data, using defaults', e);
      }
    })();
    return () => { alive = false; };
  }, []);

  return state;
}
