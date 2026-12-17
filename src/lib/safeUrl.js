// Only allow http(s) links so a bad value can never become a javascript: href.
export const safeUrl = (u) => (/^https?:\/\//i.test((u || '').trim()) ? u.trim() : '');
