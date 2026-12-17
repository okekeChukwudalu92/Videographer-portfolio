import { supabase, BUCKET } from './supabase';

const MAX_MB = 5;

export async function uploadImage(file, folder) {
  if (!file.type.startsWith('image/')) throw new Error('Please choose an image file.');
  if (file.size > MAX_MB * 1024 * 1024) throw new Error(`Image is over ${MAX_MB}MB. Please use a smaller one.`);
  const ext = (file.name.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '');
  const path = `${folder}/${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage.from(BUCKET).upload(path, file, { cacheControl: '31536000', contentType: file.type });
  if (error) throw error;
  return supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
}

// Best-effort cleanup of the file behind a public URL; never blocks the caller.
export async function removeImageByUrl(url) {
  if (!url) return;
  const marker = `/object/public/${BUCKET}/`;
  const i = url.indexOf(marker);
  if (i === -1) return;
  try { await supabase.storage.from(BUCKET).remove([decodeURIComponent(url.slice(i + marker.length))]); } catch { /* ignore */ }
}
