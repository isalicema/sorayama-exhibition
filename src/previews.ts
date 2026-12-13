// Public source pages and their own display images. No image files are bundled here.
import { atlas } from './atlas.ts'
import { refs } from './references.ts'
import { licenses, photos, plateSrc, type Photo } from './images.ts'
import { photographs, type Work } from './works.ts'

export type Preview = {
  src: string
  page: string
  by: string
  caption: string
  compare?: boolean
  license?: keyof typeof licenses
  local?: Photo
}

// The external reading list remains independent: not all publications allow in-page images.
export const previews: Partial<Record<string, readonly Preview[]>> = {
  suntory: [
    {
      caption: '《无题》· 三得利威士忌广告原画，1978',
      by: '© Hajime Sorayama · NANZUKA',
      page: atlas.suntory.page,
      src: 'https://storage.googleapis.com/nanzuka-bucket/images/a8ab4eee-2976-4336-8ece-64abb90064b1/large',
    },
  ],
  untitled80: [
    {
      caption: '《无题》，1982 · 与约 1980 年的馆藏画作对照',
      by: '© Hajime Sorayama · NANZUKA',
      page: atlas.suntory.page,
      src: 'https://storage.googleapis.com/nanzuka-bucket/images/5afdbed2-ee73-4718-846d-a495af07e41d/large',
      compare: true,
    },
  ],
  'sexy-robot': [
    {
      caption: '《Sexy Robot》封面，玄光社，1983',
      by: '空山基 · 小宮山書店',
      page: atlas.sexyBook.page,
      src: 'https://book-komiyama.co.jp/i_item/2025/10/231141.jpg',
    },
    {
      caption: '《Sexy Robot》内页 · 蓝光穿过书脊',
      by: '空山基 · MADE IN WONDER',
      page: atlas.sexySpread.page,
      src: 'https://made-in-wonder.com/images/item/4419/pic2.jpg',
    },
  ],
  untitled90: [
    {
      caption: '上海展厅，2025 · 左侧绿底上的腾跃，与 1990 年馆藏画作对照',
      by: '© Hajime Sorayama · NANZUKA / Gen de Art',
      page: atlas.pool.page,
      src: 'https://static.wixstatic.com/media/cd0976_38c9db5832ed4330a5d5771fbba38728~mv2.jpg/v1/fill/w_740,h_493,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/cd0976_38c9db5832ed4330a5d5771fbba38728~mv2.jpg',
      compare: true,
    },
    {
      caption: '空山基在同一构图前竖起拇指，东京，2026',
      by: '小松陽祐 · SCULPTORS LABO / © Hajime Sorayama · NANZUKA',
      page: atlas.screen.page,
      src: 'https://sculptors.jp/system/wp-content/uploads/2026/03/13B0192-768x512.jpg',
      compare: true,
    },
  ],
  'model-a': [
    {
      caption: '《Sexy Robot》Model A，香港预展，2025',
      by: 'BAMAA Nai Kamiao',
      page: atlas.pose.page,
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/HK_Kln_West_Austin_Road_West_West_Kowloon_Cultural_District_M%2B_Administration_Building_Phillips_Auction_preview_exhibition_Hajime_Sorayama_Sexy_Robot_model_A_silver_female_body_March_2025_R12S_07.jpg/500px-thumbnail.jpg',
      license: 'CC0',
    },
  ],
  gynoids: [
    {
      caption: '《The Gynoids》精装本封面，1993',
      by: '空山基 · MADE IN WONDER',
      page: atlas.gynoids.page,
      src: 'https://made-in-wonder.com/images/item/12206/pic1.jpg',
    },
    {
      caption: '《The Gynoids》平装本内页，1993 · 仰头的侧脸',
      by: '空山基 · MADE IN WONDER',
      page: atlas.gynoidsCopy.page,
      src: 'https://made-in-wonder.com/images/item/11132/pic8.jpg',
    },
  ],
  seating: [
    {
      caption: '坐姿的 Model B，香港预展，2021',
      by: 'ESIG HIPWOUAo',
      page: atlas.seat.page,
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/HK_WCN_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_%E9%A6%99%E6%B8%AF%E6%9C%83%E5%B1%95_HKCEC_%E4%BD%B3%E5%A3%AB%E5%BE%97_Christie%27s_%E6%8B%8D%E8%B3%A3%E5%89%8D_Auction_%E9%A0%90%E5%B1%95_preview_exhibition_November_2021_SS2_685.jpg/500px-HK_WCN_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_%E9%A6%99%E6%B8%AF%E6%9C%83%E5%B1%95_HKCEC_%E4%BD%B3%E5%A3%AB%E5%BE%97_Christie%27s_%E6%8B%8D%E8%B3%A3%E5%89%8D_Auction_%E9%A0%90%E5%B1%95_preview_exhibition_November_2021_SS2_685.jpg',
      license: 'CC BY-SA 4.0',
    },
  ],
  cyber: [
    {
      caption: '红色背景上的交叠手臂 · 巴黎展览选图，2022',
      by: '© Hajime Sorayama · Almine Rech / Para Ti · ShowOnLine',
      page: 'https://showonline.com.ar/contenido/1796/asi-es-cyber-ladies-world-la-exhibicion-de-arte-que-conquista-paris',
      src: 'https://www.parati.com.ar/wp-content/uploads/2022/05/CYBER-GIRLS-3-740x1000.jpeg.webp',
    },
    {
      caption: '《Cyber Ladies’ World》中的银色雕塑，巴黎，2022',
      by: 'Nicolas Brasseur · Almine Rech / Para Ti · ShowOnLine',
      page: 'https://showonline.com.ar/contenido/1796/asi-es-cyber-ladies-world-la-exhibicion-de-arte-que-conquista-paris',
      src: 'https://www.parati.com.ar/wp-content/uploads/2022/05/CYBER-GIRLS-DECO-1.jpeg.webp',
    },
  ],
  draft: [
    {
      caption: '《无题》· AIBO 彩色概念图，1999，另见 1997 年草绘',
      by: '© Hajime Sorayama · NANZUKA',
      page: atlas.suntory.page,
      src: 'https://storage.googleapis.com/nanzuka-bucket/images/26a65959-e76a-411a-a8db-aac5e7e767cd/large',
      compare: true,
    },
  ],
  'just-push-play': [
    {
      caption: 'Aerosmith《Just Push Play》唱片封面，2001',
      by: '空山基 · Aerosmith / Cover Art Archive · MusicBrainz',
      page: atlas.album.page,
      src: 'https://coverartarchive.org/release/2f0c438f-ea75-494e-b463-56b21c49ee4e/39829881122-500.jpg',
    },
    {
      caption: '《无题》，1982 · 还没有乐队标志的画面',
      by: '© Hajime Sorayama · NANZUKA',
      page: atlas.suntory.page,
      src: 'https://storage.googleapis.com/nanzuka-bucket/images/4d6f9cab-4c38-4f6e-8f1e-b9c3136c20e4/large',
    },
  ],
  dior: [
    {
      caption: 'Dior Men 早秋秀 · 圆形秀场中央的巨像，东京，2018.11',
      by: 'Alessandro Garofalo · Christian Dior / PR TIMES',
      page: 'https://prtimes.jp/main/html/rd/p/000000090.000008795.html',
      src: 'https://prtimes.jp/i/8795/90/resize/d8795-90-370887-21.jpg',
    },
    {
      caption: '樱花枝穿过 DIOR 字样 · 早秋胶囊系列，2019',
      by: 'Dior × 空山基 · Christian Dior / PR TIMES',
      page: 'https://prtimes.jp/main/html/rd/p/000000134.000008795.html',
      src: 'https://prtimes.jp/i/8795/134/resize/d8795-134-963970-6.jpg',
    },
    {
      caption: '背包上的机械恐龙与樱花，2019',
      by: 'Dior × 空山基 · Christian Dior / PR TIMES',
      page: 'https://prtimes.jp/main/html/rd/p/000000134.000008795.html',
      src: 'https://prtimes.jp/i/8795/134/resize/d8795-134-978665-5.jpg',
    },
    {
      caption: '空山基图案覆盖的 House of Dior Ginza 外墙，东京，2019',
      by: '© Yasuhiro Takagi · Christian Dior / PR TIMES',
      page: 'https://prtimes.jp/main/html/rd/p/000000136.000008795.html',
      src: 'https://prtimes.jp/i/8795/136/resize/d8795-136-618177-19.jpg',
    },
  ],
  dinosaur: [
    {
      caption: '《无题》，2018 · 剑龙的金色背板',
      by: '© Hajime Sorayama · NANZUKA',
      page: atlas.suntory.page,
      src: 'https://storage.googleapis.com/nanzuka-bucket/images/21d01bbe-b2e7-4a54-b788-e95a62622b08/large',
    },
    {
      caption: '《无题》，2018 · 穿过绿色圆环的恐龙',
      by: '© Hajime Sorayama · NANZUKA',
      page: atlas.suntory.page,
      src: 'https://storage.googleapis.com/nanzuka-bucket/images/df95ad9b-1b99-4ae6-a4f1-020156ca4a59/large',
    },
  ],
  space: [
    {
      caption: '《Space Traveler》· 镜箱里的失重，东京，2023',
      by: 'NANZUKA UNDERGROUND · TOKION',
      page: atlas.space.page,
      src: 'https://image.tokion.jp/wp-content/uploads/2023/05/HS.nz1F07-768x512.jpg',
    },
    {
      caption: '空山基站在自己的镜像旁，东京，2023',
      by: 'Hironori Sakunaga · TOKION',
      page: atlas.space.page,
      src: 'https://image.tokion.jp/wp-content/uploads/2023/05/A-0125_data-768x513.jpg',
    },
  ],
  weeknd: [
    {
      caption: '《After Hours Til Dawn》巡演 · 月亮与光束，2023',
      by: 'The Weeknd × 空山基 · KiKi Inc.',
      page: atlas.moon.page,
      src: 'https://www.kiki-inc.com/wp-kiki/wp-content/uploads/2024/01/832A8172.jpg',
    },
    {
      caption: '从舞台侧面看歌手、雕塑与观众席，2023',
      by: 'The Weeknd × 空山基 · KiKi Inc.',
      page: atlas.moon.page,
      src: 'https://www.kiki-inc.com/wp-kiki/wp-content/uploads/2024/01/832A0232.jpg',
    },
    {
      caption: '同一尊雕塑，火光里的金色反射，2023',
      by: 'The Weeknd × 空山基 · KiKi Inc.',
      page: atlas.moon.page,
      src: 'https://www.kiki-inc.com/wp-kiki/wp-content/uploads/2024/01/832A2033.jpg',
    },
  ],
  aquarium: [
    {
      caption: '《Aquarium》· 悬挂的机械鲨鱼与展墙，上海，2025',
      by: '© Hajime Sorayama · NANZUKA / Gen de Art',
      page: atlas.pool.page,
      src: 'https://static.wixstatic.com/media/cd0976_aa4433fe25924cce872b16427dabde56~mv2.jpg/v1/fill/w_740,h_493,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/cd0976_aa4433fe25924cce872b16427dabde56~mv2.jpg',
    },
  ],
  mirror: [
    {
      caption: '金色镜像 · 《Sexy Robot type II floating_gold》，东京，2026',
      by: '小松陽祐 · SCULPTORS LABO / © Hajime Sorayama · NANZUKA',
      page: atlas.screen.page,
      src: 'https://sculptors.jp/system/wp-content/uploads/2026/03/13B0216-768x1152.jpg',
    },
    {
      caption: '《TREX》影像装置 · 弧形银幕上的街景，东京，2026',
      by: '小松陽祐 · SCULPTORS LABO / © Hajime Sorayama · NANZUKA',
      page: atlas.screen.page,
      src: 'https://sculptors.jp/system/wp-content/uploads/2026/03/13B0619-768x512.jpg',
    },
  ],
  unorthodox: [
    {
      caption: '《Unorthodox》群展现场，纽约，2015',
      by: 'David Heald · The Jewish Museum, New York',
      page: atlas.unorthodox.page,
      src: 'https://thejewishmuseum.org/wp-content/uploads/2025/06/1245x830.20151102_tjm_659Unorthodox_003-768x512.jpg',
    },
    {
      caption: '《无题》，1990 · 板上丙烯，51.4 × 36.2 厘米',
      by: '© Hajime Sorayama · NANZUKA / Arts Summary',
      page: atlas.duracell.page,
      src: 'https://i0.wp.com/artssummary.com/wp-content/uploads/2015/11/tjm_659-unorthodox_f49-sorayama.jpg?resize=409%2C576&ssl=1',
    },
  ],
  underground: [
    {
      caption: '《Tokyo Pop Underground》· 左侧的金色身影，纽约，2019',
      by: 'Genevieve Hanson · Jeffrey Deitch',
      page: refs.underground[1],
      src: 'https://deitch.com/thumbs/new-york/exhibitions/tokyo-pop-underground/4-1000x728.jpg',
    },
    {
      caption: '走进黑色镜室，纽约，2019',
      by: 'Genevieve Hanson · Jeffrey Deitch',
      page: refs.underground[1],
      src: 'https://deitch.com/thumbs/new-york/exhibitions/tokyo-pop-underground/7-1000x765.jpg',
    },
  ],
  'i-robot': [
    {
      caption: '《Sexy Robot》Standing Model B · 香港苏富比预展，2024',
      by: 'YUEO YRUAIN LUKAM',
      page: atlas.gaze.page,
      src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/HK_%E7%81%A3%E4%BB%94%E5%8C%97_Wan_Chai_North_%E9%A6%99%E6%B8%AF%E6%9C%83%E5%B1%95_HKCEC_%E8%98%87%E5%AF%8C%E6%AF%94_Sotheby%27s_Auction_preview_Hajime_Sorayama_Sexy_Robot_standing_model_B_silver_female_body_April_2024_R12S_203.jpg/500px-thumbnail.jpg',
      license: 'CC0',
      compare: true,
    },
  ],
}

export const previewCount = Object.values(previews).flat().length

// An original work may have one or more comparisons, all with independent captions.
export function galleryFor(work: Work): Preview[] {
  const local = photographs(work).map((id) => ({
    ...photos[id],
    local: id,
    src: plateSrc(id),
    compare: Boolean(work.compare),
  }))
  return [...(previews[work.id] ?? []), ...local]
}
