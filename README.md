# MAO — Make. Apply. Optimize.

Un website modern și performant pentru agenția MAO, construit cu Next.js, React, TypeScript și Tailwind CSS.

## 🚀 Caracteristici

- **Design Modern**: Tema întunecată cu efecte cinematice și spotlight
- **3D Interactive**: Cub rotativ cu efecte de particule folosind Three.js
- **Performanță Optimizată**: Core Web Vitals excelente și SEO tehnic
- **Responsive**: Design adaptat pentru desktop, tabletă și mobil
- **Accesibilitate**: Conform cu standardele WCAG AA+
- **Animații Fluide**: Framer Motion pentru tranziții și micro-interacțiuni

## 🛠️ Tehnologii

- **Framework**: Next.js 14 cu App Router
- **UI**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Animații**: Framer Motion
- **3D Graphics**: Three.js
- **SEO**: next-seo
- **Fonturi**: Google Fonts (Poppins, Inter)

## 📁 Structura Proiectului

```
mao-website/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx           # Pagina principală
│   ├── servicii/          # Pagina servicii
│   ├── contact/           # Pagina contact
│   └── globals.css        # Stiluri globale
├── components/            # Componente React
│   ├── ui/               # Componente UI de bază
│   ├── layout/           # Header, Footer
│   ├── sections/         # Secțiuni de pagină
│   └── hero/             # Componente Hero
├── public/               # Assets statice
└── package.json          # Dependențe
```

## 🎨 Design System

### Culori
- **Background**: `#0B0C10` (negru profund)
- **Text**: `#FFFFFF` (alb)
- **Accent Gradient**: `#0ea5e9` → `#6366f1` → `#8b5cf6`

### Tipografie
- **Headings**: Poppins (800/700)
- **Body**: Inter (400/500)

### Componente
- Glass cards cu backdrop blur
- Gradient borders și butoane
- Spotlight backgrounds
- Noise overlay pentru textură

## 🚀 Instalare și Rulare

### Cerințe
- Node.js 18+ 
- npm sau yarn

### Pași de instalare

1. **Clonează repository-ul**
```bash
git clone <repository-url>
cd mao-website
```

2. **Instalează dependențele**
```bash
npm install
# sau
yarn install
```

3. **Rulează în development**
```bash
npm run dev
# sau
yarn dev
```

4. **Deschide în browser**
```
http://localhost:3000
```

### Comenzi disponibile

```bash
npm run dev      # Development server
npm run build    # Build pentru producție
npm run start    # Server de producție
npm run lint     # Linting
```

## 📱 Pagini

### 1. Homepage (`/`)
- **Hero Section**: Cub 3D rotativ cu efecte de particule
- **Servicii**: 6 carduri cu serviciile oferite
- **Testimoniale**: Carousel auto-play cu feedback clienți
- **CTA**: Secțiune call-to-action pentru contact

### 2. Servicii (`/servicii`)
- **Proces în 5 pași**: Analiză → Tooling → Design → Implementare → Testare
- **Exemple de cod**: Screenshot-uri cu cod branduit MAO
- **Ancore interne**: Navigare rapidă între secțiuni

### 3. Contact (`/contact`)
- **Formular validat**: Nume, email, mesaj + GDPR
- **Informații contact**: Email, program, social media
- **Feedback vizual**: Mesaje de succes/eroare

## 🎯 Componente Cheie

### HeroCube
- Cub 3D cu rotație continuă pe X, Y, Z
- Efect de dezintegrare în particule la fiecare 8 secunde
- Spotlight lighting dinamic
- Optimizat pentru performanță

### Testimonials Carousel
- Auto-play cu interval de 5 secunde
- Drag pentru navigare manuală
- Dots pentru navigare rapidă
- Responsive design

### Contact Form
- Validare client-side completă
- Feedback vizual în timp real
- GDPR compliance
- Simulare API call

## 🔧 Configurare

### Variabile de mediu
Creează un fișier `.env.local`:

```env
NEXT_PUBLIC_SITE_URL=https://mao.agency
NEXT_PUBLIC_GA_ID=your-google-analytics-id
```

### SEO
- Meta tags configurate pentru fiecare pagină
- Open Graph și Twitter Cards
- Structured data pentru search engines
- Sitemap automat

### Performance
- Lazy loading pentru componente grele
- Image optimization cu next/image
- Code splitting automat
- Bundle analysis disponibil

## 🎨 Personalizare

### Culori
Modifică culorile în `tailwind.config.js`:

```javascript
colors: {
  background: '#0B0C10',
  text: '#FFFFFF',
  accent: {
    from: '#0ea5e9',
    via: '#6366f1', 
    to: '#8b5cf6',
  }
}
```

### Fonturi
Fonturile sunt configurate în `app/layout.tsx`:

```typescript
const poppins = Poppins({ 
  weight: ['400', '500', '700', '800'],
  subsets: ['latin']
})
```

## 📊 Performance

### Core Web Vitals
- **LCP**: < 2.5s
- **FID**: < 100ms  
- **CLS**: < 0.1

### Optimizări
- SSR/SSG pentru pagini statice
- Lazy loading pentru Three.js
- Font optimization
- Image compression

## 🔒 Accesibilitate

- Focus management complet
- ARIA labels și roles
- Keyboard navigation
- Screen reader support
- Contrast ratio conform WCAG AA+

## 🚀 Deployment

### Vercel (Recomandat)
1. Conectează repository-ul la Vercel
2. Configurează variabilele de mediu
3. Deploy automat la push

### Netlify
1. Build command: `npm run build`
2. Publish directory: `.next`
3. Configurează redirects pentru SPA

## 🤝 Contribuții

1. Fork repository-ul
2. Creează un branch pentru feature
3. Commit schimbările
4. Push la branch
5. Creează Pull Request

## 📄 Licență

Acest proiect este proprietatea MAO Agency.

## 📞 Contact

- **Email**: hello@mao.agency
- **Website**: https://mao.agency

---

Construit cu ❤️ de echipa MAO


