export const projects = {
  socra: {
    name: 'Socra',
    stack: ['RAG', 'pgvector', 'Next.js', 'Gemini', 'Supabase'],
    github: 'https://github.com/BlackFlame101/sucra-full-repo',
    live: 'https://my-socra-project.vercel.app/',
  },
  orbit: {
    name: 'Orbit 3D Vision',
    stack: [
      'Hunyuan3D-2mv',
      'PyTorch',
      'OpenCV',
      'Gaussian Splatting',
      'PyCOLMAP',
      'Three.js',
    ],
    github: 'https://github.com/BlackFlame101/Orbit_3D_Vision',
  },
  delege: {
    name: 'Délégé',
    stack: ['FastAPI', 'Celery', 'Redis', 'pgvector', 'Gemini'],
    github: 'https://github.com/BlackFlame101/D-l-g-_Agentic',
  },
  waste: {
    name: 'WasteSorter AI',
    stack: ['PyTorch', 'MobileNetV3', 'EfficientNet', 'Grad-CAM'],
    github: 'https://github.com/BlackFlame101/WasteSorter-AI',
    live: 'https://github.com/BlackFlame101/WasteSorter-AI/tree/demo',
  },
  food: {
    name: 'FastFood Big Data',
    stack: ['Kafka', 'Spark SQL', 'Structured Streaming'],
  },
  medicines: {
    name: 'Médicaments MLOps',
    stack: ['MLflow', 'DVC', 'FastAPI', 'Docker'],
    github: 'https://github.com/touilYasser/medicaments-mlops',
  },
  applyr: {
    name: 'Applyr',
    stack: ['Next.js', 'TypeScript', 'FastAPI', 'SQLite'],
    github: 'https://github.com/BlackFlame101/Applyr',
  },
  air: {
    name: 'AirWriter',
    stack: ['MediaPipe', 'JavaScript', 'Canvas 2D'],
    github: 'https://github.com/BlackFlame101/AirWriter',
    live: 'https://blackflame101.github.io/AirWriter/',
  },
} as const
export type Project = keyof typeof projects
export const featured = ['socra', 'orbit', 'delege', 'applyr'] as const
export const additional = ['waste', 'food', 'medicines', 'air'] as const
export const routes = {
  socra: 'socra',
  orbit: 'orbit-3d',
  delege: 'delege',
  applyr: 'applyr',
  waste: 'wastesorter',
  food: 'fastfood-bigdata',
} as const
export type Study = keyof typeof routes
export const studyIds = Object.keys(routes) as Study[]
export const route = (id: Study) => '#/projects/' + routes[id]
export const wasteEvidence =
  'https://github.com/BlackFlame101/WasteSorter-AI/blob/demo/app/demo-tables.json'
export const socraScreens = [
  'media/socra65.png',
  'media/socra71.png',
  'media/socra77.png',
]
