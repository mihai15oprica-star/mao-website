# Ghid de Instalare - MAO Website

## 📋 Cerințe Preliminare

### 1. Instalare Node.js

**Pentru Windows:**
1. Descarcă Node.js de la [nodejs.org](https://nodejs.org/)
2. Alege versiunea LTS (Long Term Support)
3. Rulează installer-ul și urmează pașii
4. Verifică instalarea:
   ```bash
   node --version
   npm --version
   ```

**Pentru macOS:**
```bash
# Cu Homebrew
brew install node

# Sau descarcă de la nodejs.org
```

**Pentru Linux (Ubuntu/Debian):**
```bash
curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash -
sudo apt-get install -y nodejs
```

### 2. Editor de Cod (Recomandat)
- **VS Code**: [code.visualstudio.com](https://code.visualstudio.com/)
- **WebStorm**: [jetbrains.com/webstorm](https://www.jetbrains.com/webstorm/)

## 🚀 Instalare Proiect

### 1. Clonează Repository-ul
```bash
git clone <repository-url>
cd mao-website
```

### 2. Instalează Dependențele
```bash
npm install
```

### 3. Rulează în Development
```bash
npm run dev
```

### 4. Deschide în Browser
```
http://localhost:3000
```

## 🔧 Comenzi Disponibile

```bash
npm run dev      # Development server (http://localhost:3000)
npm run build    # Build pentru producție
npm run start    # Server de producție
npm run lint     # Verificare cod
```

## 📁 Structura Fișierelor

```
mao-website/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx           # Homepage
│   ├── servicii/          # Pagina servicii
│   ├── contact/           # Pagina contact
│   └── globals.css        # Stiluri globale
├── components/            # Componente React
│   ├── ui/               # Componente UI de bază
│   ├── layout/           # Header, Footer
│   ├── sections/         # Secțiuni de pagină
│   └── hero/             # Componente Hero
├── package.json          # Dependențe și scripturi
├── tailwind.config.js    # Configurare Tailwind
├── tsconfig.json         # Configurare TypeScript
└── README.md             # Documentație
```

## 🎨 Personalizare

### Modificare Culori
Editează `tailwind.config.js`:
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

### Modificare Conținut
- **Text**: Editează fișierele din `app/` și `components/`
- **Imagini**: Adaugă în `public/` și referențiază cu `/image.jpg`
- **SEO**: Modifică metadata în `app/layout.tsx`

## 🚀 Deployment

### Vercel (Recomandat)
1. Creează cont la [vercel.com](https://vercel.com)
2. Conectează repository-ul GitHub
3. Deploy automat la push

### Netlify
1. Creează cont la [netlify.com](https://netlify.com)
2. Conectează repository-ul
3. Build command: `npm run build`
4. Publish directory: `.next`

## 🔍 Debugging

### Probleme Comune

**Eroare "npm not found"**
- Verifică că Node.js este instalat: `node --version`
- Reinstalează Node.js dacă e necesar

**Eroare "Port 3000 already in use"**
```bash
# Găsește procesul
netstat -ano | findstr :3000
# Oprește procesul
taskkill /PID <PID> /F
```

**Eroare de dependențe**
```bash
# Șterge node_modules și reinstalează
rm -rf node_modules package-lock.json
npm install
```

## 📞 Suport

Pentru probleme tehnice:
- **Email**: hello@mao.agency
- **Documentație**: Vezi README.md

---

**Notă**: Asigură-te că ai Node.js 18+ instalat pentru compatibilitate optimă.




