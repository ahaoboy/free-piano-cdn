import fs from 'fs'
import { UrlRaw, Url, URLS_JSON_PATH, sleep } from './share'

const PER_PAGE = 100;

async function getUrls(page: number): Promise<UrlRaw[]> {
  const data = await fetch(`https://cms.autopiano.cn/wp-json/wp/v2/posts?page=${page}&per_page=${PER_PAGE}&context=embed&status=publish&order_by=date&category=%E6%AD%8C%E8%B0%B1&disableCache=true`, {
    "headers": {
      "accept": "application/json, text/plain, */*",
      "accept-language": "zh-CN,zh;q=0.9,en;q=0.8,en-GB;q=0.7,en-US;q=0.6",
      "priority": "u=1, i",
      "sec-ch-ua": "\"Not)A;Brand\";v=\"8\", \"Chromium\";v=\"138\", \"Microsoft Edge\";v=\"138\"",
      "sec-ch-ua-mobile": "?0",
      "sec-ch-ua-platform": "\"Windows\"",
      "sec-fetch-dest": "empty",
      "sec-fetch-mode": "cors",
      "sec-fetch-site": "same-site",
      "Referer": "https://www.autopiano.cn/"
    },
    "body": null,
    "method": "GET"
  }).then(resp => resp.json());
  return data
}


async function main() {
  let page = 1;
  const v: Url[] = []
  while (true) {
    const data = await getUrls(page)
    console.log(page, data.length)
    if (data.length < PER_PAGE) {
      break;
    }
    for (const i of data) {
      v.push({
        link: i.link,
        title: i.title.rendered,
        id: i.id
      })
    }
    page++
    await sleep()
    fs.writeFileSync(URLS_JSON_PATH, JSON.stringify(v))
  }
}

main()

