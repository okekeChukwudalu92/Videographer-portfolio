import projects from './project';

// Shown until the database responds (or if it is empty/unreachable).
export const defaultContent = {
  name: 'Njoku Queen Ujunwa',
  tagline: 'Cut. Create. Captivate.',
  bio: `I’m a video editor, animator, and content creator specializing in commercials, podcasts, YouTube shows, and social media campaigns. I help brands and creators turn raw footage into polished, engaging content that captures attention and drives results.

I’ve worked with brands like G.U.O. Transport, The Nines, and Blueline Care Consult (UK), delivering projects that balance creativity with professionalism.`,
  skills: ['Video Editing (Commercials, Podcasts, YouTube)', 'Animation & Motion Graphics', 'Green Screen Editing', 'Content Creation', 'Social Media Management'],
  tools: ['Adobe Premiere Pro', 'DaVinci Resolve', 'Canva', 'CapCut', 'YouTube Studio'],
  email: 'okekechukwudalu92@gmail.com',
  whatsapp: '2347088796985',
  instagram: 'https://instagram.com/okekechukwudalu92',
  youtube: 'https://youtube.com/okekechukwudalu92',
};

export const defaultProjects = projects.map((p, i) => ({
  id: `local-${i}`,
  title: p.title,
  description: p.description,
  tools: p.tools.split(',').map((t) => t.trim()),
  link: p.link,
  thumbnail_url: '',
  featured: false,
}));

export const defaultPhotos = [1, 2, 3, 4, 5].map((n) => `/images/profile${n}.jpg`);
