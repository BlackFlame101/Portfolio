export const expertise = [
  { key: 'gen', icon: 'layers', refs: ['socra', 'delege', 'mobiconnect'] },
  { key: 'ml', icon: 'chart', refs: ['waste', 'socra'] },
  { key: 'vision', icon: 'cube', refs: ['orbit', 'waste', 'air'] },
  { key: 'data', icon: 'database', refs: ['food', 'applyr'] },
  {
    key: 'deploy',
    icon: 'server',
    refs: ['delege', 'mobiconnect', 'medicines'],
  },
  { key: 'software', icon: 'code', refs: ['socra', 'delege', 'air'] },
] as const
export const tools = {
  gen: ['RAG', 'pgvector', 'Gemini', 'OpenAI', 'Anthropic'],
  ml: ['Python', 'PyTorch', 'scikit-learn', 'NumPy', 'pandas'],
  vision: [
    'Gaussian Splatting',
    'OpenCV',
    'MediaPipe',
    'Hunyuan3D',
    'Three.js',
  ],
  data: ['SQL', 'PostgreSQL', 'Spark', 'Kafka', 'MongoDB'],
  deploy: ['FastAPI', 'Docker', 'Redis', 'Celery', 'n8n'],
  software: ['TypeScript', 'Next.js', 'React', 'Node.js', 'Spring Boot'],
} as const

export const logos: Readonly<Partial<Record<string, string>>> = {
  Gemini: 'googlegemini',
  Anthropic: 'anthropic',
  Python: 'python',
  PyTorch: 'pytorch',
  OpenCV: 'opencv',
  'Three.js': 'threedotjs',
  PostgreSQL: 'postgresql',
  Spark: 'apachespark',
  FastAPI: 'fastapi',
  Docker: 'docker',
  TypeScript: 'typescript',
  React: 'react',
}
