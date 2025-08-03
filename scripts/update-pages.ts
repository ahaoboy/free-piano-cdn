import path from 'path';
import { PAGES_DIR, sleep, URLS_JSON_PATH, type Url } from './share'
import { existsSync, readFileSync, writeFileSync } from 'fs';

async function getPage(url: string) {
  const html = await fetch(url).then(i => i.text())
  const divContentMatch = html.match(/<div class="section-content">\s*([\s\S]*?)\s*<\/div>/);
  if (divContentMatch) {
    const content = divContentMatch[1];
    return content
  }
}

async function main() {
  const json: Url[] = JSON.parse(readFileSync(URLS_JSON_PATH, 'utf-8'))
  for (const i of json) {
    const page = await getPage(i.link)
    try {
      const p = path.join(PAGES_DIR, i.id + '.html')
      if (existsSync(p)) {
        continue
      }
      if (page) {
        writeFileSync(p, page)
      }
      console.log(i.title, i.link)
    } catch (e) {
      console.log("error", i, e)
    }
    await sleep()
  }

}


main()