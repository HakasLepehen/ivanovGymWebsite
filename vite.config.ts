import { defineConfig } from 'vite'

// GitHub Pages (project page) отдаёт сайт из подпапки /ivanovGymWebsite/,
// поэтому base задаётся переменной окружения и по умолчанию равен '/'
const base = process.env.VITE_BASE_URL ?? '/'

export default defineConfig({
  base,
})