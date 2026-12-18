# 🎆 New Year — Fireworks Wish (with shareable links)

Ek single-page project: apna **Happy New Year wish** banao, WhatsApp ya link se doston ko bhejo — jab wo link kholenge, unke liye fireworks ke saath personalized wish page khulega.

## Kaise chalao

`index.html` ko browser mein kholo. Koi install / build nahi chahiye.

Local server se:

```powershell
cd D:\A\Garden\New-year
node "C:\Users\gauta\AppData\Local\Temp\opencode\serve.js" "D:\A\Garden\New-year" 8123
# ya: npx serve .
# phir kholo: http://localhost:8123
```

> **Doston ke saath share karne ke liye host karna zaroori hai.** Link current page ke URL se banta hai, isliye `localhost` / `file://` wala link sirf aapke computer par khulega. Folder ko **GitHub Pages, Netlify, Vercel** ya kisi bhi static host par daal do — phir wahi link sabke phone/laptop par khulega.

## Kaise use karo

1. Page khulte hi **wish form** khulta hai (bottom-right panel).
2. Vibe chuno: **Friends / Girlfriend / Crush / Apna**.
3. Naam, apna naam (optional) aur message likho → **“Wish ready karo ✨”**.
4. Share sheet khulega:
   - **WhatsApp par bhejo** → WhatsApp khul jayega, message + link ready hoga.
   - **Copy** → link clipboard mein.
   - **Share…** → mobile ka native share sheet (jahan available ho).
   - **Preview dekho ↗** → dekh lo recipient ko kya dikhega.
   - **Wish edit karo** → wapas form mein.
5. Jo bhi link kholega, use pehle ek **envelope (“Aapke liye ek wish hai”)** dikhega. “Wish kholo ✨” dabate hi fireworks + personalized message + countdown shuru.
6. Recipient bhi “✎ Apna wish likho” se apni wish bana kar aage share kar sakta hai.

Sound top-right speaker button se on/off hota hai (recipient ke “Wish kholo” par sound on ho jata hai).

## Messages badalna

`script.js` ke top par `PRESETS` object hai:

```js
friends: {
  name: "Doston",
  message: "Aapka message yahan...",
  shape: "ring",            // ring | heart | star | mixed
  palette: [45, 190, 275, 120], // hue values
},
```

- `girlfriend` → heart-shaped fireworks
- `crush` → star-shaped fireworks
- `friends` → ring-shaped fireworks
- `custom` → mixed shapes

## Share link ka format

Link mein wish encode hoti hai — koi server/database nahi chahiye:

```
index.html?to=Ananya&msg=Tumhare%20saath%20har%20din%20naya%20saal%20hai&vibe=girlfriend&from=Aman
```

| Param | Matlab |
| --- | --- |
| `to` | jisko wish bheji ja rahi hai |
| `msg` | wish ka message |
| `vibe` | `friends` \| `girlfriend` \| `crush` \| `custom` |
| `from` | bhejne wale ka naam (optional) |

## Files

| File | Kya hai |
| --- | --- |
| `index.html` | Wish page, wish form, share modal, recipient envelope gate |
| `style.css` | Design, glassmorphism, animations, responsive layout |
| `script.js` | Fireworks engine, wish/share logic, gate, countdown, sound |

## Features

- 🎇 Canvas fireworks: peony, chrysanthemum, ring, double ring, heart, star, willow, palm, spiral, saturn, multi-burst, crackling glitter
- 🚀 Rockets with exhaust embers + glowing trails; click/tap anywhere to launch
- 🌌 Animated night sky: aurora glow, twinkling stars, shooting stars, moon, two-layer city skyline with twinkling windows, floating gold dust
- ✨ Glass wish card with gradient border, shimmering gradient title, Playfair Display typography
- 💌 Recipient reveal gate with animated envelope (seal changes with vibe)
- 🔗 Share sheet: WhatsApp, copy link, native share, live preview
- 📝 Form with presets + custom message + sender name, draft saved locally
- ⏳ Live countdown to the next New Year
- 🔊 Optional firework sounds (Web Audio, no audio files)
- 📱 Responsive + reduced-motion support

Enjoy, aur Happy New Year! ✨
