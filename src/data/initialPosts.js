export const CATEGORIES = [
  { id: 'todos', label: 'Todos', color: '#7986a3' },
  { id: 'trabajo', label: 'Laburo', color: '#f5a623' },
  { id: 'soledad', label: 'Nini', color: '#9b7fde' },
  { id: 'duelo', label: 'Me cagaron', color: '#7986a3' },
  { id: 'identidad', label: '¿Qué mierda voy a hacer?', color: '#5c7cfa' },
  { id: 'ludopatia', label: 'Ludopatía', color: '#fb7185' },
  { id: 'paternidad', label: 'Paternidad', color: '#4caf67' },
  { id: 'internet', label: 'Internet', color: '#06b6d4' },
  { id: 'cultura', label: 'Cultura', color: '#a78bfa' },
  { id: 'entretenimiento', label: 'Entretenimiento', color: '#34d399' },
  { id: 'tecnologia', label: 'Tecnología', color: '#60a5fa' },
  { id: 'mujeres', label: 'Mujeres', color: '#f472b6' },
]

export const CATEGORY_MAP = Object.fromEntries(CATEGORIES.map(c => [c.id, c]))

export const initialPosts = []
