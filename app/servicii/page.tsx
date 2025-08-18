import { Metadata } from 'next'
import ServicesPageContent from '@/components/sections/ServicesPageContent'

export const metadata: Metadata = {
  title: 'Servicii MAO',
  description: 'De la idee la lansare și optimizare, într-un proces clar. Analiză, strategie, design, implementare și mentenanță.',
  openGraph: {
    title: 'Servicii MAO',
    description: 'De la idee la lansare și optimizare, într-un proces clar.',
  },
}

const steps = [
  {
    id: 'analiza',
    title: 'Analiză & Strategie',
    description: 'Înțelegem nevoile tale și definim obiectivele clare.',
    content: [
      'Workshop de descoperire și planificare',
      'Analiză competitivă și de piață',
      'Definirea KPIs și metricilor de succes',
      'Arhitectura informațională',
      'Timeline și roadmap detaliat'
    ]
  },
  {
    id: 'tooling',
    title: 'Tooling & Stack',
    description: 'Alegerea tehnologiilor potrivite pentru proiectul tău.',
    content: [
      'Next.js - Framework React pentru performanță și SEO',
      'TypeScript - Tipizare statică pentru cod mai sigur',
      'Tailwind CSS - Styling rapid și consistent',
      'Framer Motion - Animații fluide și interacțiuni',
      'Three.js - Grafice 3D și efecte vizuale',
      'Vercel/Netlify - Deploy automat și scalabil',
      'GitHub Actions - CI/CD și automatizări',
      'Analytics - Tracking și insights',
      'Sentry - Monitorizare erori în timp real'
    ]
  },
  {
    id: 'design',
    title: 'Design după preferințele clientului',
    description: 'Creăm experiența vizuală perfectă pentru brandul tău.',
    content: [
      'Identitate vizuală și branding',
      'Wireframes și structură informațională',
      'UI kit cu tipografie, culori și componente',
      'Prototip interactiv și user flows',
      'Design responsive pentru toate dispozitivele'
    ]
  },
  {
    id: 'implementare',
    title: 'Implementare & Performanță',
    description: 'Cod curat, rapid și optimizat pentru rezultate excelente.',
    content: [
      'SSR/SSG pentru performanță și SEO',
      'Optimizări Core Web Vitals',
      'Lazy loading și code splitting',
      'Optimizare imagini și fonturi',
      'Caching și optimizări de viteză'
    ]
  },
  {
    id: 'testare',
    title: 'Testare, Lansare & Mentenanță',
    description: 'Asigurăm calitatea și suportul continuu.',
    content: [
      'Testare accesibilitate (WCAG AA+)',
      'SEO tehnic și optimizări',
      'Monitorizare performanță și erori',
      'Suport post-lansare',
      'Iterări și îmbunătățiri continue'
    ]
  }
]

const codeExamples = [
  {
    title: 'Configurare Next.js',
    description: 'payload.config.ts - Configurare CMS și optimizări',
    code: `// payload.config.ts
export default buildConfig({
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL,
  collections: [
    Pages,
    Posts,
    Categories,
  ],
  typescript: {
    outputFile: path.resolve(__dirname, 'payload-types.ts'),
  },
  graphQL: {
    schemaOutputFile: path.resolve(__dirname, 'generated-schema.graphql'),
  },
  plugins: [
    seoPlugin({
      collections: ['pages', 'posts'],
      uploadsCollection: 'media',
      generateTitle: ({ doc }) => \`\${doc.title} | MAO Agency\`,
    }),
  ],
})`,
    image: '/api/placeholder/400/250'
  },
  {
    title: 'Layout React Component',
    description: 'Layout.tsx - Structură principală cu secțiuni',
    code: `// Layout.tsx
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        {children}
      </main>
      <Footer />
    </div>
  )
}`,
    image: '/api/placeholder/400/250'
  },
  {
    title: 'Hero cu Three.js',
    description: 'HeroCube.tsx - Component 3D cu animații',
    code: `// HeroCube.tsx
export default function HeroCube() {
  const mountRef = useRef<HTMLDivElement>(null)
  
  useEffect(() => {
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ alpha: true })
    
    // Cube setup with rotation and particle effects
    const cube = new THREE.Mesh(geometry, material)
    scene.add(cube)
    
    // Animation loop
    const animate = () => {
      cube.rotation.x += 0.01
      cube.rotation.y += 0.01
      renderer.render(scene, camera)
      requestAnimationFrame(animate)
    }
  }, [])
  
  return <div ref={mountRef} className="w-full h-full" />
}`,
    image: '/api/placeholder/400/250'
  },
  {
    title: 'Pipeline Deploy',
    description: '.github/workflows/deploy.yml - CI/CD automat',
    code: `# .github/workflows/deploy.yml
name: Deploy to Production
on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run build
      - run: npm run test
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v25
        with:
          vercel-token: \${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: \${{ secrets.ORG_ID }}
          vercel-project-id: \${{ secrets.PROJECT_ID }}`,
    image: '/api/placeholder/400/250'
  }
]

export default function ServicesPage() {
  return <ServicesPageContent steps={steps} codeExamples={codeExamples} />
}


