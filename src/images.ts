import { atlas } from './atlas.ts'
import { media } from './media.ts'

export const licenses = {
  'CC BY-SA 4.0': 'https://creativecommons.org/licenses/by-sa/4.0/',
  'CC BY 2.0': 'https://creativecommons.org/licenses/by/2.0/',
  CC0: 'https://creativecommons.org/publicdomain/zero/1.0/',
} as const

// Photographs installed with the site. Other entries only link to their source pages.
export const photos = {
  tower: {
    caption: '《Sexy Robot Walking in the Space》，上海，2025',
    by: '纳瓦拉的亨利',
    license: 'CC BY-SA 4.0',
    page: 'https://commons.wikimedia.org/wiki/File:12-meter_Sexy_Robot_Walking_in_the_Space,_Hajime_Sorayama,_Shanghai_(2025)_-_11.jpg',
  },
  city: {
    caption: '《Sexy Robot Walking in the Space》· 广场远景，上海，2025',
    by: '纳瓦拉的亨利',
    license: 'CC BY-SA 4.0',
    page: 'https://commons.wikimedia.org/wiki/File:12-meter_Sexy_Robot_Walking_in_the_Space,_Hajime_Sorayama,_Shanghai_(2025)_-_04.jpg',
  },
  walk: {
    caption: '《Sexy Robot Walking in the Space》· 城市夜景，上海，2025',
    by: '纳瓦拉的亨利',
    license: 'CC BY-SA 4.0',
    page: 'https://commons.wikimedia.org/wiki/File:12-meter_Sexy_Robot_Walking_in_the_Space,_Hajime_Sorayama,_Shanghai_(2025)_-_09.jpg',
  },
  aibo: {
    caption: 'Sony AIBO · ERS-110 产品，1999 年推出',
    by: 'Marco Wydmuch',
    license: 'CC BY-SA 4.0',
    page: 'https://commons.wikimedia.org/wiki/File:Red_Dot_Award_Product_Design_2000-2018_Aibos_(cropped).jpg',
  },
  plane: {
    caption: 'AIRSORAYAMA SILVER，桃园机场，2026',
    by: 'Steven Byles',
    license: 'CC BY-SA 4.0',
    page: 'https://commons.wikimedia.org/wiki/File:Starlux_Airlines_A350-1041_B-58553_-_TPE_RCTP_-_05-JUL-2026.jpg',
  },
  companion: {
    caption: '索尼 AIBO ERS-111 · 特别版，摄于 2010 年',
    by: 'Morgan',
    license: 'CC BY 2.0',
    page: 'https://commons.wikimedia.org/wiki/File:AIBO_ERS-111_-_July_2010.jpg',
  },
  hand: {
    caption: '空山基《时空旅行者走姿》· 手指与倒影，深圳，2026',
    by: 'GAFLWING 218 lNANGM',
    license: 'CC0',
    page: 'https://commons.wikimedia.org/wiki/File:SZ_Shenzhen_Futian_%E6%B7%B1%E5%9C%B3%E5%B8%82%E7%95%B6%E4%BB%A3%E8%97%9D%E8%A1%93%E8%88%87%E5%9F%8E%E5%B8%82%E8%A6%8F%E5%8A%83%E9%A4%A8_MOCAPE_Museum_%E6%88%B6%E5%A4%96%E8%97%9D%E8%A1%93%E5%93%81_outdoor_silver_statue_%E7%A9%BA%E5%B1%B1%E5%9F%BA_Hajime_Sorayama_%E6%99%82%E7%A9%BA%E6%97%85%E8%A1%8C%E8%80%85_Sexy_Robot_Walking_female_model_body_January_2026_N13P_17.jpg',
  },
  heel: {
    caption: '空山基《时空旅行者走姿》· 迈步时脚跟的高光，深圳，2026',
    by: 'GAFLWING 218 lNANGM',
    license: 'CC0',
    page: 'https://commons.wikimedia.org/wiki/File:SZ_Shenzhen_Futian_%E6%B7%B1%E5%9C%B3%E5%B8%82%E7%95%B6%E4%BB%A3%E8%97%9D%E8%A1%93%E8%88%87%E5%9F%8E%E5%B8%82%E8%A6%8F%E5%8A%83%E9%A4%A8_MOCAPE_Museum_%E6%88%B6%E5%A4%96%E8%97%9D%E8%A1%93%E5%93%81_outdoor_silver_statue_%E7%A9%BA%E5%B1%B1%E5%9F%BA_Hajime_Sorayama_%E6%99%82%E7%A9%BA%E6%97%85%E8%A1%8C%E8%80%85_Sexy_Robot_Walking_female_model_body_January_2026_N13P_09.jpg',
  },
  stride: {
    caption: '空山基《时空旅行者走姿》· 背影与展馆的弧面，深圳，2026',
    by: 'GAFLWING 218 lNANGM',
    license: 'CC0',
    page: 'https://commons.wikimedia.org/wiki/File:SZ_Shenzhen_Futian_%E6%B7%B1%E5%9C%B3%E5%B8%82%E7%95%B6%E4%BB%A3%E8%97%9D%E8%A1%93%E8%88%87%E5%9F%8E%E5%B8%82%E8%A6%8F%E5%8A%83%E9%A4%A8_MOCAPE_Museum_%E6%88%B6%E5%A4%96%E8%97%9D%E8%A1%93%E5%93%81_outdoor_silver_statue_%E7%A9%BA%E5%B1%B1%E5%9F%BA_Hajime_Sorayama_%E6%99%82%E7%A9%BA%E6%97%85%E8%A1%8C%E8%80%85_Sexy_Robot_Walking_female_model_body_January_2026_N13P_06.jpg',
  },
  tree: {
    caption: '空山基《时空旅行者走姿》· 树影之间的身体，深圳，2026',
    by: 'GAFLWING 218 lNANGM',
    license: 'CC0',
    page: 'https://commons.wikimedia.org/wiki/File:SZ_Shenzhen_Futian_%E6%B7%B1%E5%9C%B3%E5%B8%82%E7%95%B6%E4%BB%A3%E8%97%9D%E8%A1%93%E8%88%87%E5%9F%8E%E5%B8%82%E8%A6%8F%E5%8A%83%E9%A4%A8_MOCAPE_Museum_%E6%88%B6%E5%A4%96%E8%97%9D%E8%A1%93%E5%93%81_outdoor_silver_statue_%E7%A9%BA%E5%B1%B1%E5%9F%BA_Hajime_Sorayama_%E6%99%82%E7%A9%BA%E6%97%85%E8%A1%8C%E8%80%85_Sexy_Robot_Walking_female_model_body_January_2026_N13P_08.jpg',
  },
  camera: {
    caption: '空山基《时空旅行者走姿》· 雕塑与镜头，深圳，2026',
    by: 'GAFLWING 218 lNANGM',
    license: 'CC0',
    page: 'https://commons.wikimedia.org/wiki/File:SZ_Shenzhen_Futian_%E6%B7%B1%E5%9C%B3%E5%B8%82%E7%95%B6%E4%BB%A3%E8%97%9D%E8%A1%93%E8%88%87%E5%9F%8E%E5%B8%82%E8%A6%8F%E5%8A%83%E9%A4%A8_MOCAPE_Museum_%E6%88%B6%E5%A4%96%E8%97%9D%E8%A1%93%E5%93%81_outdoor_silver_statue_%E7%A9%BA%E5%B1%B1%E5%9F%BA_Hajime_Sorayama_%E6%99%82%E7%A9%BA%E6%97%85%E8%A1%8C%E8%80%85_Sexy_Robot_Walking_female_model_body_January_2026_N13P_12.jpg',
  },
  sun: {
    caption: '空山基《时空旅行者走姿》· 日光下的金属面罩，深圳，2026',
    by: 'GAFLWING 218 lNANGM',
    license: 'CC0',
    page: 'https://commons.wikimedia.org/wiki/File:SZ_Shenzhen_Futian_%E6%B7%B1%E5%9C%B3%E5%B8%82%E7%95%B6%E4%BB%A3%E8%97%9D%E8%A1%93%E8%88%87%E5%9F%8E%E5%B8%82%E8%A6%8F%E5%8A%83%E9%A4%A8_MOCAPE_Museum_%E6%88%B6%E5%A4%96%E8%97%9D%E8%A1%93%E5%93%81_outdoor_silver_statue_%E7%A9%BA%E5%B1%B1%E5%9F%BA_Hajime_Sorayama_%E6%99%82%E7%A9%BA%E6%97%85%E8%A1%8C%E8%80%85_Sexy_Robot_Walking_female_model_body_January_2026_N13P_10.jpg',
  },
} as const
export const images = { ...photos, ...atlas } as const
export type Photo = keyof typeof photos
export type Plate = keyof typeof images
export function isPhoto(id: Plate): id is Photo {
  return Object.hasOwn(photos, id)
}

export function plateSrc(id: Photo, small = false) {
  const ext = ['tower', 'city', 'walk', 'aibo', 'plane'].includes(id) ? '.webp' : '.jpg'
  return media('/art/' + id + (small ? '-sm' : '') + ext)
}
