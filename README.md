# Modern Portfolio Website

A professional, fully responsive personal portfolio website built with React.js and Tailwind CSS.

## Features

- **Modern Dark Theme** - Premium dark aesthetic with soft glowing gradients
- **Smooth Animations** - Framer Motion powered animations throughout
- **Fully Responsive** - Works perfectly on all devices
- **Glassmorphism Design** - Modern glass-like card effects
- **Custom Cursor** - Interactive cursor effect (desktop only)
- **Scroll Progress Indicator** - Visual progress bar at the top
- **Loading Animation** - Elegant loading screen
- **Typing Animation** - Dynamic skill display in hero section
- **Sticky Navigation** - Smooth scrolling with active section highlighting
- **Mobile Menu** - Hamburger menu for mobile devices

## Sections

1. **Hero** - Full-screen landing with typing animation and social links
2. **About Me** - Professional introduction with stats cards
3. **Skills** - Animated skill bars organized by category
4. **Education** - Timeline-style education history
5. **Projects** - Modern project showcase with hover effects
6. **Resume** - CV preview with download option
7. **Contact** - Functional contact form with validation
8. **Footer** - Social links and back-to-top button

## Tech Stack

- React.js (Functional Components + Hooks)
- Tailwind CSS
- Framer Motion
- React Icons
- Vite

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The application will be available at `http://localhost:5173/`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Customization

### Personal Information

Edit `src/data/portfolioData.js` to update:
- Your name and title
- Social media links
- Skills and proficiency levels
- Education history
- Project details
- Contact information

### Styling

- **Colors**: Modify `tailwind.config.js` to change the color scheme
- **Animations**: Adjust animation settings in `tailwind.config.js`
- **Custom CSS**: Add custom styles in `src/index.css`

### Images

Replace placeholder images in:
- Profile photo in `About.jsx`
- Project images in `portfolioData.js`
- CV preview in `portfolioData.js`

## Project Structure

```
src/
├── components/
│   ├── About.jsx
│   ├── Contact.jsx
│   ├── CustomCursor.jsx
│   ├── Education.jsx
│   ├── Footer.jsx
│   ├── Hero.jsx
│   ├── Loading.jsx
│   ├── Navbar.jsx
│   ├── Projects.jsx
│   ├── Resume.jsx
│   ├── ScrollProgress.jsx
│   └── Skills.jsx
├── data/
│   └── portfolioData.js
├── App.jsx
├── index.css
└── main.jsx
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available for personal use.

## Credits

Built with modern web technologies and best practices.
