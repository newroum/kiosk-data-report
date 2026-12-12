import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages는 https://<계정>.github.io/kiosk-data-report/ 아래에 올라가므로 base를 맞춥니다.
// 다른 곳(Vercel 등)에 올릴 때는 BASE_PATH=/ 로 빌드합니다.
export default defineConfig({
  base: process.env.BASE_PATH ?? '/kiosk-data-report/',
  plugins: [react()],
})
