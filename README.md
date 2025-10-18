# Portfolio Website

A futuristic, cyberpunk-inspired one-page portfolio website built with React and Vite. This portfolio features a Blade Runner aesthetic with glowing teal/cyan accents, pixelated fonts, and smooth animations.

## 🎨 Design Features

- **Blade Runner Aesthetic**: Dark theme with glowing teal/cyan text and digital interface elements
- **Responsive Design**: Fully responsive across all devices (desktop, tablet, mobile)
- **Smooth Animations**: Framer Motion animations for engaging user experience
- **Modern Tech Stack**: React 18, Vite, and modern CSS with custom properties
- **Professional UI**: Clean, professional design without emojis in content

## 🚀 Tech Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Styling**: CSS3 with CSS Variables
- **Animations**: Framer Motion
- **Font**: Courier New (monospace/pixelated aesthetic)

## 📦 Sections

1. **Hero Section**: Blade Runner inspired ID card with authorization text
2. **About Section**: Personal information and statistics
3. **Skills Section**: Technical skills with animated progress bars
4. **Projects Section**: Interactive project cards with hover effects
5. **Experience Section**: Timeline of work experience
6. **Contact Section**: Contact form and social media links

## 🛠️ Installation & Setup

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation Steps

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

4. **Preview production build:**
   ```bash
   npm run preview
   ```

## 📝 Customization Guide

### Update Personal Information

1. **Hero Section** (`src/components/Hero.jsx`):
   - Change "YOUR NAME" to your actual name
   - Update "SEC CODE" to your preferred identifier
   - Modify the authorization text if desired

2. **About Section** (`src/components/About.jsx`):
   - Update the description paragraph
   - Modify statistics (projects, years, clients)

3. **Skills Section** (`src/components/Skills.jsx`):
   - Update skill categories and proficiency levels
   - Add or remove skills as needed

4. **Projects Section** (`src/components/Projects.jsx`):
   - Replace project data with your own projects
   - Update project links (liveUrl, githubUrl)
   - Change project icons/emojis

5. **Experience Section** (`src/components/Experience.jsx`):
   - Update work experience timeline
   - Modify achievements and descriptions

6. **Contact Section** (`src/components/Contact.jsx`):
   - Update email, phone, and location
   - Add your social media links
   - Configure form submission handler

### Color Customization

Edit CSS variables in `src/index.css`:

```css
:root {
  --bg-primary: #0a0a0a;        /* Main background */
  --bg-secondary: #1a1a1a;      /* Secondary background */
  --accent-teal: #00ffff;       /* Primary accent color */
  --accent-cyan: #00e5ff;       /* Secondary accent color */
  --text-primary: #ffffff;      /* Primary text */
  --text-secondary: #b0b0b0;    /* Secondary text */
  --border-color: #00ffff33;    /* Border color */
  --glow-color: #00ffff88;      /* Glow effect color */
}
```

### Adding a Profile Image

1. Add your image to `public/` folder
2. Update `src/components/Hero.jsx`:
   ```jsx
   <div className="portrait-placeholder">
     <img src="/your-image.jpg" alt="Profile" />
   </div>
   ```

## 🎯 Features Explained

### Signal Indicator
The top-right "SIGNAL HIGH/LOW" indicator simulates a digital interface, alternating between states every 5 seconds.

### Scan Line Effect
A subtle animated scan line moves across the screen, adding to the retro-futuristic aesthetic.

### Animated Progress Bars
Skill progress bars animate on scroll using Framer Motion.

### Project Cards
Interactive project cards with:
- Hover effects
- Overlay with action buttons
- Tech stack tags
- Category badges

### Timeline
Work experience displayed in an alternating timeline layout that adapts to mobile devices.

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: Below 768px
- **Small Mobile**: Below 480px

## 🔧 Form Submission

The contact form currently uses a placeholder submission handler. To implement actual form submission:

1. Set up a backend service (e.g., EmailJS, Formspree, or your own API)
2. Update the `handleSubmit` function in `src/components/Contact.jsx`

Example with EmailJS:
```javascript
import emailjs from 'emailjs-com'

const handleSubmit = async (e) => {
  e.preventDefault()
  try {
    await emailjs.sendForm('service_id', 'template_id', e.target, 'user_id')
    alert('Message sent successfully!')
  } catch (error) {
    alert('Failed to send message')
  }
}
```

## 🌐 Deployment

### Deploy to Vercel

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

### Deploy to Netlify

1. Build the project:
   ```bash
   npm run build
   ```

2. Drag and drop the `dist` folder to Netlify

### Deploy to GitHub Pages

1. Install gh-pages:
   ```bash
   npm install --save-dev gh-pages
   ```

2. Add to `package.json`:
   ```json
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```

3. Deploy:
   ```bash
   npm run deploy
   ```

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📧 Contact

For any questions or inquiries, please reach out through the contact form on the website.

---

**Built with ❤️ using React and Vite**

