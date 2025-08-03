import fs from 'fs'
import path from 'path'

export const ASSETS_DIR = "./assets"
export const URLS_JSON_PATH = path.join(ASSETS_DIR, 'urls.json')
export const PAGES_DIR = path.join(ASSETS_DIR, 'pages')

if (!fs.existsSync(PAGES_DIR)) {
  fs.mkdirSync(PAGES_DIR, { recursive: true })
}

export type UrlRaw = {
  "link": string,
  "title": {
    "rendered": string
  },
  id: number
}

export type Url = {
  "link": string,
  "title": string
  id: number
}

export function sleep(ms = 10) {
  return new Promise(r => setTimeout(r, ms))
}