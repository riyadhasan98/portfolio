# Mehedi Hasan Riyad — Portfolio

React + Vite + Tailwind CSS v4 + Framer Motion + Lenis (smooth scroll) দিয়ে বানানো portfolio।

## লেখা বা তথ্য বদলাবেন কিভাবে
- সব লেখা, লিংক, ফোন, ইমেইল → `src/data.js`
- ছবি → `src/assets/` (একই নামে নতুন ছবি রাখলেই বদলে যাবে)
- রং → `src/index.css` এর `@theme` অংশে `--color-lime` ইত্যাদি

## লোকালি চালানো
```bash
npm install
npm run dev
```
তারপর ব্রাউজারে http://localhost:5173 খুলুন।

## Production build
```bash
npm run build
npm run preview
```

## Deploy
GitHub এ push করে Vercel এ import করুন — Framework: **Vite**, Build command: `npm run build`, Output: `dist`।
