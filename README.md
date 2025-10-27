# Wedding Website - Sarah & Alex

A beautiful, elegant wedding website with a pastel green and black color palette, featuring smooth animations, an interactive envelope section with polaroid photos, and a complete RSVP system.

## Features

- 🎨 **Elegant Design**: Pastel green and black color scheme with romantic, modern aesthetics
- 💌 **Envelope Animation**: Interactive scroll-triggered envelope that opens to reveal polaroid-style invitation cards
- 📸 **Polaroid Gallery**: Beautiful photo gallery with polaroid-style frames
- 📝 **RSVP Form**: Complete form with validation for guest responses and menu preferences
- 🌸 **Floral Accents**: Delicate flower decorations and floating petals throughout
- 📱 **Fully Responsive**: Optimized for all devices from mobile to desktop
- ✨ **Smooth Animations**: Framer Motion powered animations for a cinematic experience
- 🎭 **Sections Include**:
  - Hero section with names and date
  - Envelope animation with polaroid invitations
  - Our Story timeline
  - Wedding Details (date, time, venue, accommodations)
  - Photo Gallery
  - RSVP Form with menu selection
  - Contact information

## Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **TailwindCSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Lucide React** - Beautiful icon set

## Getting Started

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

The site will be available at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Customization

### Update Wedding Details

Edit the following files to customize for your wedding:

- **Names & Date**: `src/components/Hero.jsx`
- **Story Timeline**: `src/components/OurStory.jsx`
- **Venue & Details**: `src/components/WeddingDetails.jsx`
- **Contact Info**: `src/components/Contact.jsx`
- **Polaroid Content**: `src/components/EnvelopeSection.jsx`

### Color Scheme

The pastel green color palette is defined in `tailwind.config.js`. You can customize the colors by modifying the `pastel-green` color scale.

### Fonts

The site uses:
- **Playfair Display** for headings (serif)
- **Lato** for body text (sans-serif)

These are loaded from Google Fonts in `index.html`.

## Project Structure

```
wedding-site/
├── src/
│   ├── components/
│   │   ├── Navigation.jsx       # Top navigation bar
│   │   ├── Hero.jsx             # Hero section with names
│   │   ├── EnvelopeSection.jsx  # Animated envelope with polaroids
│   │   ├── OurStory.jsx         # Love story timeline
│   │   ├── WeddingDetails.jsx   # Wedding information
│   │   ├── Gallery.jsx          # Photo gallery
│   │   ├── RSVP.jsx             # RSVP form
│   │   ├── Contact.jsx          # Contact information
│   │   └── FloralDecoration.jsx # Decorative elements
│   ├── App.jsx                  # Main app component
│   ├── main.jsx                 # Entry point
│   └── index.css                # Global styles
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## Features in Detail

### Envelope Animation
The envelope section uses scroll-triggered animations to:
- Open the envelope flap as you scroll
- Pop out polaroid photos with different rotations
- Display wedding details in an interactive way
- Include floral decorations around the envelope

### RSVP Form
The form includes:
- Name and email validation
- Attendance confirmation (Accept/Decline)
- Number of guests selector
- Menu preference options (Chicken, Beef, Vegetarian, Vegan)
- Dietary restrictions field
- Personal message area
- Success confirmation animation

### Responsive Design
- Mobile-first approach
- Hamburger menu for mobile navigation
- Optimized layouts for tablet and desktop
- Touch-friendly interactive elements

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is created for personal use. Feel free to customize it for your own wedding!

---

Made with ❤️ for Sarah & Alex's special day
