# DaisyUI notes

Este projeto já está pronto para usar DaisyUI via Tailwind:

1) Instale dependências
   ```bash
   npm i -D tailwindcss postcss autoprefixer daisyui
   npx tailwindcss init -p
   ```
   (já incluí `tailwind.config.js` com `daisyui` e tema `minmal`)
2) Build do CSS
   ```bash
   npx tailwindcss -i ./public/tailwind/tailwind.css -o ./public/css/tailwind.build.css --minify
   ```
3) Referencie `css/tailwind.build.css` no seu HTML (opcional; a landing funciona sem Tailwind).
