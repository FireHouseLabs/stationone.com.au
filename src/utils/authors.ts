export interface Author {
  name: string;
  role: string;
  bio: string;
  linkedin?: string;
  email?: string;
}

export const AUTHORS: Record<string, Author> = {
  'Kai Eliason': {
    name: 'Kai Eliason',
    role: 'Mining & Industry Account Lead, StationOne',
    bio: 'Kai works with mining and industrial emergency response teams to keep equipment, inspections and response readiness visible and accountable.',
    linkedin: 'https://www.linkedin.com/in/kaieliason/',
    email: 'kai@firehouselabs.com.au',
  },
  'Jeremy West': {
    name: 'Jeremy West',
    role: 'Co-founder & CTO, StationOne',
    bio: 'Jeremy co-founded StationOne and leads its technology, building tools that keep emergency response equipment, inspections and follow-up actions visible and accountable.',
    linkedin: 'https://www.linkedin.com/in/jeremygwest/',
    email: 'jeremy@firehouselabs.com.au',
  },
};

export const findAuthor = (name?: string): Author | undefined => (name ? AUTHORS[name] : undefined);
