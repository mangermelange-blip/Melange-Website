# Melange Interiors — 3D Homepage Starter

A responsive, minimalist-premium homepage with a procedural Three.js designer-kitchen scene.

## Run locally
1. Install Node.js 20 or newer.
2. Unzip this project.
3. In the project directory run:
   ```bash
   npm install
   npm run dev
   ```
4. Open the local URL printed by Vite.

## Production build
```bash
npm run build
npm run preview
```
The production site is generated in `dist/`.

## Deploy to Vercel
1. Push this folder to a private or public GitHub repository.
2. Import the repository in Vercel.
3. Framework preset: Vite.
4. Build command: `npm run build`
5. Output directory: `dist`
6. Add your purchased domain under Vercel Project Settings → Domains.
7. Update DNS at your domain registrar using the exact records Vercel provides.

## Replace the temporary brand mark
The current header uses a text-based `M.` placeholder. Replace the `.brand` contents in `index.html` with your supplied logo SVG or image, and place the file in `public/`.

## Before going live
- Replace sample project imagery with approved Melange Interiors photography.
- Replace the sample email address in `index.html` with the company's real enquiry address.
- Add a real enquiry form endpoint / CRM integration.
- Add the final logo, business address, phone number and social links.
- Test on real iOS and Android devices and optimize the 3D scene for lower-end phones.

## Notes
The kitchen is a procedural 3D prototype built from Three.js geometry. It demonstrates real camera orbit, zoom, hotspots and responsive rendering. It is not a photogrammetric or architect-authored finished kitchen model. Replace or upgrade the scene with a custom Blender GLB/GLTF asset for a higher-fidelity production experience.
