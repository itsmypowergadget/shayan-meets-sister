# Baby Shower Website PRD

## Original Problem Statement
Build a modern, elegant baby shower website for a second child (a baby girl). This is Baby #2. The tone should be emotional, classy, warm, and meaningful — not overly childish or overloaded with bright pink. Think soft blush, cream, and subtle gold accents.

## User Persona
- **Primary Users**: Family members and friends invited to the baby shower
- **Secondary Users**: International relatives who cannot attend in person
- **Parents**: Managing RSVPs and viewing guest responses

## Core Requirements (Static)
- Color palette: blush pink (#f8d7da), cream (#fffaf5), muted gold (#d4af37)
- Typography: Playfair Display (headings), Lato (body), Montserrat (accents)
- Mobile-first responsive design
- Soft animations with Framer Motion
- MongoDB backend for data persistence

## Event Details
- **Date**: March 28th, 2026
- **Venue**: Mangere Memorial Hall, Auckland, New Zealand
- **Dress Code**: Authentic Wear (Traditional attire)

## What's Been Implemented (Feb 21, 2026)

### Frontend Components
1. **HeroSection** - "Our Family is Growing Again" with countdown timer
2. **Timeline** - "From Three to Four" with 4 milestones (Shayan's arrival, journey as three, surprise news, baby girl on the way)
3. **BigBrother** - "Her First Best Friend" section with message from Shayan
4. **EventDetails** - Date, time, venue, dress code with Google Maps embed
5. **RSVPForm** - Full form with confetti celebration on submit
6. **WishesWall** - Interactive wishes with birth date predictions and name suggestions
7. **GlobalBlessings** - For relatives who can't attend
8. **FutureVault** - Messages sealed until baby turns 18 (2044)
9. **AudioPlayer** - Background music toggle
10. **Footer** - "Made with love for our little princess"

### Backend APIs
- POST/GET `/api/rsvp` - RSVP management
- POST/GET `/api/wishes` - Baby wishes wall
- POST/GET `/api/blessings` - Global blessings
- POST/GET `/api/future-messages` - Future vault messages
- GET `/api/future-messages/count` - Message count
- GET `/api/stats` - Overall statistics

### Design Features
- Glassmorphism cards with backdrop blur
- Floating heart animations
- Fade-in scroll animations
- Custom gold scrollbar
- Grain texture overlay
- Responsive countdown boxes

## Prioritized Backlog

### P0 (Critical) - DONE
- [x] All sections implemented
- [x] Backend APIs working
- [x] MongoDB storage
- [x] Responsive design
- [x] Countdown timer

### P1 (High Priority) - Future
- [ ] Convert HEIC images to JPG/PNG for browser compatibility (user to provide)
- [ ] Add real piano lullaby audio file

### P2 (Medium Priority)
- [ ] Photo gallery section
- [ ] Video upload for blessings
- [ ] Email notifications for new RSVPs
- [ ] Admin dashboard to view all submissions

### P3 (Nice to Have)
- [ ] Social sharing buttons
- [ ] QR code for easy mobile access
- [ ] Print-friendly RSVP confirmation

## Technical Architecture
- **Frontend**: React 19, Tailwind CSS, Framer Motion, Shadcn UI
- **Backend**: FastAPI, Motor (async MongoDB driver)
- **Database**: MongoDB
- **Styling**: Custom Tailwind config with cream/blush/gold theme

## Next Tasks
1. User to upload JPG/PNG versions of family photos
2. Source authentic piano lullaby audio
3. Add photo gallery section (deferred)
