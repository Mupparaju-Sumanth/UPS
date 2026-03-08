# Uday Precision Solutions — Corporate Website

Premium industrial corporate website for **Uday Precision Solutions (UPS)**, a precision mould base manufacturing company in Hyderabad, India.

## Tech stack

- **React 18** + **TypeScript**
- **Vite** (build tool)
- **React Router v6**
- **Tailwind CSS**
- **Framer Motion**
- **Lucide React** (icons)
- **react-helmet-async** (SEO)

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Add logo and machine images

- **Logo**: Copy your company logo to `public/logo.png` (e.g. from `ups-logo.png` in the project root or your Downloads folder).
- **Machine photos**: Copy the 9 machine images into `public/machines/` with these exact filenames (so the Facilities and Home sections display correctly):
  - `bmv60.png` — BMV 60+
  - `bmv50.png` — BMV 50
  - `yamange-vmc.png` — Yamange VMC (can reuse bmv50.png if you don’t have a separate image)
  - `sip-hydroptic-6a.png` — SIP Hydroptic 6A
  - `hauser-5.png` — Hauser 5 Jig Boring
  - `batliboi-radial-drilling.png` — Batliboi & Mas Radial Drilling
  - `voghera-h-boring.png` — Voghera H-Boring 100MM
  - `hmt-pegard-af7.png` — HMT Pegard AF7 70MM
  - `maho-mh600e.png` — Maho MH 600E

### 3. Contact form (optional)

The contact form posts to **Google Forms**. Responses are collected in your Google Form’s Responses tab. To connect it:

1. Create a Google Form (e.g. “Request a Quote – UPS”) with questions: Name, Company, Email, Phone, Message.
2. Get the form ID and entry IDs: in Google Forms click **⋮** → **Get pre-filled link**, fill one value per question, then copy the link. The URL contains the form ID (between `/d/e/` and `/viewform`) and each `entry.XXXXXXXX` for the questions.
3. In `src/pages/ContactPage.tsx`, at the top, replace `YOUR_GOOGLE_FORM_ID` in `GOOGLE_FORM.action` with your form ID, and replace each `entry.REPLACE_NAME`, `entry.REPLACE_COMPANY`, etc., with the real entry IDs from your pre-filled link.

### 4. Run locally

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

### 5. Build for production (static export)

```bash
npm run build
```

Output is in `dist/`. This is a static export suitable for **Azure Static Web Apps** or any static host.

## Deploy to Azure Static Web Apps

1. Build: `npm run build`
2. Set the build output path to `dist` in your Azure Static Web Apps configuration.
3. The repo includes `staticwebapp.config.json` so client-side routes (e.g. `/about`, `/facilities`) fall back to `index.html`.

## Optional: Extract images from PowerPoint

If you have `UPS.pptx` with gallery images:

- Run the extract script (if added) or manually copy images from the PPTX into `public/gallery/` for use in Hero, Products, and About sections.
- Machine grid uses the 9 images in `public/machines/` (see step 2 above).

## Project structure

- `src/pages/` — Home, About, Facilities, Products, Contact
- `src/components/` — Navbar, Footer, Hero, Stats, Features, Industries, Machines, Products, Timeline, CTA, etc.
- `src/lib/` — Machine and product data
- `public/` — Static assets (logo, machines, gallery, etc.)

## SEO

Default title and meta description are set in `index.html` and per-page via `react-helmet-async` in each page component.
