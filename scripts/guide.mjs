// Build a readable companion for visitors who prefer plain text.
import { writeFileSync, readFileSync } from 'node:fs'
import { photos, licenses, images, isPhoto } from '../src/images.ts'
import { rooms } from '../src/rooms.ts'
import { works } from '../src/works.ts'
import { refs } from '../src/references.ts'
import { previews } from '../src/previews.ts'

const site = JSON.parse(readFileSync('package.json', 'utf8')).homepage
const num = (n) => String(n).padStart(2, '0')
const escapeURL = (url) => url.replaceAll('(', '%28').replaceAll(')', '%29')
const links = (keys) =>
  keys.map((k) => '[' + refs[k][0] + '](' + escapeURL(refs[k][1]) + ')').join(' · ')

export function reader() {
  const lines = [
    '# 金属有欲望吗？',
    '',
    '一份可以在 GitHub 上直接阅读的观展手册。含成人艺术题材。点作品名可在展内看图，点图版名可去原站核对。标为「对照」的图片用来比较构图、时间、材料或姿态。各篇末尾的图版索引还收录了其他版本与角度。',
    '',
    '[进入线上展览](' + site + ') · [策展人手记](' + site + '#note) · [摄影及素材说明](CREDITS.md)',
    '',
  ]
  rooms.forEach((r, i) => {
    lines.push(
      '## ' + num(i + 1) + '　[' + r.title + '](' + site + '#' + r.slug + ')',
      '',
      r.intro,
      '',
      ...r.story.flatMap((p) => [p, '']),
      '**展厅参考**　' + links(r.sources),
      '',
    )
    for (const w of works.filter((w) => w.room === i + 1)) {
      const id = works.indexOf(w) + 1
      lines.push(
        '### ' + num(id) + '　[' + w.title + '](' + site + '#work/' + w.id + ')　·　' + w.year,
        '',
        w.form,
        '',
      )
      if (w.prompt) lines.push('> ' + w.prompt, '')
      lines.push(...w.copy.split('\n').flatMap((p) => [p, '']))
      const inline = previews[w.id] ?? []
      for (const [j, image] of inline.entries()) {
        const kind = image.compare ? '原站对照' : '原站图'
        lines.push(
          '- ' +
            kind +
            ' ' +
            num(j + 1) +
            '　[' +
            image.caption +
            '](' +
            escapeURL(image.page) +
            ') · ' +
            image.by,
        )
      }
      for (const k of [...w.plates.filter(isPhoto), ...(w.compare || [])]) {
        const x = images[k]
        const label = w.compare ? '站内对照' : '站内摄影'
        lines.push('- ' + label + '　[' + x.caption + '](' + escapeURL(x.page) + ') · ' + x.by)
      }
      const references = w.plates.filter(
        (k) =>
          !isPhoto(k) &&
          !inline.some((img) => img.page === images[k].page && img.caption === images[k].caption),
      )
      if (references.length) lines.push('', '**图版索引**', '')
      for (const k of references) {
        const x = images[k]
        lines.push('- [' + x.caption + '](' + escapeURL(x.page) + ') · ' + x.by)
      }
      lines.push('', '**延伸阅读**　' + links(w.refs), '')
    }
  })
  lines.push(
    '## 继续观看',
    '',
    '带着「生命感，究竟从何而来？」这个问题，回到[策展人手记](' +
      site +
      '#note)。展末的[声音档案](' +
      site +
      '#colophon)列出了访问原片的时间索引。',
    '',
    links(['gqStudio', 'hype', 'vhs', 'dior', 'dezeen', 'tour']),
    '',
  )
  return lines.join('\n')
}

export function credits() {
  const lines = [
    '# 署名与使用范围',
    '',
    '本展是独立的中文学习项目，与空山基、艺术家工作室、品牌和展出机构无隶属关系。',
    '',
    '## 代码与展览内容',
    '',
    '- [MIT 许可](LICENSE)适用于本项目编写的程序代码、交互逻辑、样式与构建脚本。',
    '- 策展人手记、展览文字和原创配乐随展览提供，权利由各自创作者保留。分享时欢迎链接到本展。若要单独转载、改编或用于其他项目，请另行取得相应授权。',
    '- 原作、商标、产品设计、摄影和外部网站各有权利人。下表中的开放许可只涉及摄影者提供的照片，不能代表被摄艺术品或其他权利的许可。展览引用照片用于作品评论与对照研究，其他用途请自行核对。',
    '',
    '## 站内摄影',
    '',
    '上海的雕塑为日本艺术家空山基（Hajime Sorayama）的《Sexy Robot Walking in the Space》。深圳的作品名称按[现场展签](' +
      escapeURL(refs.szLabel[1]) +
      ')记录为《时空旅行者走姿》Untitled (Sexy Robot walking)，作品标年 2018/2025。两地照片的年份均指拍摄时间。',
    '',
    '每行的文件名也涵盖同名缩略图。点标题可查看摄影原页和完整署名，点许可可阅读具体条款。',
    '',
    '| 站内文件 | 画面与来源 | 摄影 | 摄影许可 |',
    '| --- | --- | --- | --- |',
  ]
  for (const [id, photo] of Object.entries(photos)) {
    lines.push(
      '| ' +
        id +
        ' | [' +
        photo.caption +
        '](' +
        escapeURL(photo.page) +
        ') | ' +
        photo.by +
        ' | [' +
        photo.license +
        '](' +
        licenses[photo.license] +
        ') |',
    )
  }
  lines.push(
    '',
    '照片取自 Wikimedia Commons。WebP 文件经等比例缩放与转码，JPEG 采用 Commons 提供的显示尺寸。索引有局部取景。封面与分享预览使用 hand 的灰阶局部，摄影为 GAFLWING 218 lNANGM。以 CC BY-SA 4.0 提供的照片及其相应改动沿用相同许可。缩略图保留原许可。',
    '',
    'Morgan 的 ERS-111 照片原题为 [186.365 - July 5, 2010](https://www.flickr.com/photos/meddygarnet/4768670377/)。ERS-110 图取自 Marco Wydmuch 为 Red Dot 拍摄的产品照片裁切版。客机图亦见 [Steven Byles 的 Flickr 原页](https://flickr.com/photos/37748462@N07/55375093633)。',
    '',
    '## 原站图版',
    '',
    '下列图片为配合具体作品的介绍和评论而引用。打开该篇细读时，浏览器从原站或其图片服务加载，原站可见请求所用的 IP 地址。本展不发送浏览页地址，不代理或随仓库分发这些图片。原站的访问条件、内容和链接可能变化。',
    '',
    '图下注明资料来源。除单独列出的摄影许可外，署名与链接不表示已获得转载授权。原作、照片和书影的权利归相应权利人。复用代码时请另行核实所需权利。若有错标或希望移除链接，请在[仓库](https://github.com/isalicema/sorayama-exhibition/issues)指出对应作品与图号。',
    '',
    '标为「对照」的图版补充作品背景。例如 [M+ 的馆藏图片需单独申请使用](https://www.mplus.org.hk/sc/about-the-collection/)，本展保留馆藏页链接，配以其他作品、概念图或展厅照片。完整图录见[文字导览](GUIDE.md)。',
    '',
    '| 细读 | 图版与原页 | 署名与来源 |',
    '| --- | --- | --- |',
  )
  for (const [i, w] of works.entries()) {
    for (const [j, p] of (previews[w.id] ?? []).entries()) {
      const label = (p.compare ? '对照 · ' : '') + p.caption
      const source =
        p.by + (p.license ? ' · [摄影 ' + p.license + '](' + licenses[p.license] + ')' : '')
      lines.push(
        '| [' +
          num(i + 1) +
          ' / ' +
          num(j + 1) +
          '](' +
          site +
          '#work/' +
          w.id +
          ') | [' +
          label +
          '](' +
          escapeURL(p.page) +
          ') | ' +
          source +
          ' |',
      )
    }
  }
  lines.push(
    '',
    '## 声音',
    '',
    '《铬色之梦》（Chrome Dreams，2026）是为展览创作的八分钟器乐曲。电吉他使用 [FreePats FSBS Clean Electric Guitar](https://freepats.zenvoid.org/ElectricGuitar/clean-electric-guitar.html) 的 [CC0 采样](https://creativecommons.org/publicdomain/zero/1.0/)，其余乐器与音效通过合成、编曲和混响完成。',
    '',
    '声音档案为 GQ、Christian Dior、Dezeen 等原片提供观看入口。工作室访谈的时间提示为策展导读，配乐中没有使用访谈原声或其他乐队的录音。',
    '',
    '## 字体与软件',
    '',
    'Anton、Barlow Condensed、IBM Plex Mono 与 Noto Serif SC 通过 Fontsource 提供。中文标题字做了字符子集化。[字体目录](public/fonts/)附 SIL Open Font License 1.1 及各字体的版权说明。React、React DOM、Scheduler 和 Three.js 采用各自的[软件许可](public/software-licenses.txt)。',
    '',
  )
  return lines.join('\n')
}
if (import.meta.main) {
  writeFileSync('GUIDE.md', reader())
  writeFileSync('CREDITS.md', credits())
}
