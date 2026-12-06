import type { HotelDataset } from '../types/hotel.ts'
import type { GuideLanguage } from '../types/guide.ts'
import type { HotelCategory } from '../i18n/types.ts'
import { MESSAGES } from '../i18n/messages.ts'
import { hotelParagraphs, hotelDisplayParagraphs, petStayParagraphs, generalHotelNotes, hasPetStayPolicy, hasExpressCheckout } from './guestHotelPresentation.ts'
import { operationalNoticesFor } from '../data/hotelOperationalNotices.ts'
import { ROOM_CLIMATE_COPY } from '../data/roomClimateNotices.ts'
import { EXPRESS_CHECKOUT_ID, EXPRESS_CHECKOUT_INDEX } from '../data/checkoutVentilationCopy.ts'
import { GUEST_PARAGRAPH_ALIAS_IDS, HOTEL_SEARCH_ALIASES } from '../data/searchKeywordDictionary.ts'
import { PET_STAY_NOTICES, PET_NOTE_LABELS, PET_NOTE_ALIAS_IDS, PET_SOURCE_NOTE_INDEXES } from '../data/petStayNotices.ts'
import { keywordScore } from './keywordRanking.ts'

export const HOTEL_TOPICS = ['checkIn', 'checkOut', 'breakfast', 'parking', 'roomUsage', 'petStay'] as const satisfies readonly HotelCategory[]

/** Order follows the existing, four-language hotel roomUsage paragraphs. Data wording is not rewritten. */
export const ROOM_USAGE_LABELS: Record<GuideLanguage, readonly string[]> = {
  ko: ['Wi-Fi', '전자레인지·공용 식기', '가까운 편의점', '냉방 조절', '일회용 어메니티', '음식 배달 수령', '배달 시 유의사항', '소방시설 점검', '실내 금연', '객실 소음', '슬리퍼·객실 비품', '침대 옆 조명'],
  en: ['Wi-Fi', 'Microwaves & utensils', 'Nearby convenience store', 'Air conditioning', 'Disposable amenities', 'Food delivery pickup', 'Delivery policy', 'Fire safety checks', 'No smoking', 'Room noise', 'Slippers & room items', 'Bedside light switch'],
  'zh-CN': ['Wi-Fi 无线网络', '微波炉及餐具', '附近便利店', '空调控制', '一次性用品', '外卖领取', '外卖注意事项', '消防设施检查', '室内禁烟', '客房噪音', '拖鞋及客房用品', '床边灯光开关'],
  ru: ['Wi-Fi','Микроволновая печь и посуда','Ближайший магазин','Кондиционер','Одноразовые принадлежности','Получение доставки еды','Правила доставки','Пожарная безопасность','Запрет курения','Шум в номере','Тапочки и принадлежности','Выключатель у кровати'],
  ja: ['Wi-Fi', '電子レンジ・食器類', '近くのコンビニ', 'エアコン操作', '使い捨てアメニティ', 'デリバリー受け取り', '配達時の注意', '消防設備点検', '館内禁煙', '客室の騒音', 'スリッパ・客室備品', 'ベッド横の照明'],
}

export function roomUsageDisplayLabels(language: GuideLanguage): readonly string[] {
  return [...ROOM_USAGE_LABELS[language], ROOM_CLIMATE_COPY[language].heatingTitle, ...operationalNoticesFor('roomUsage').map(item => item.copy[language].title)]
}

export function parkingDisplayLabels(language: GuideLanguage): readonly string[] {
  return [MESSAGES[language].hotelCategories.parking, ...operationalNoticesFor('parking').map(item => item.copy[language].title)]
}

export function petStayDisplayLabels(language: GuideLanguage): readonly string[] {
  return [...PET_STAY_NOTICES.map(item => item.copy[language][0]), ...PET_NOTE_LABELS[language]]
}

export interface HotelSearchHit {
  category: HotelCategory
  source: 'topic' | 'notes'
  index: number
  text: string
  title: string
}

const languages = ['ko', 'en', 'zh-CN', 'ja', 'ru'] as const
const aliasGroups = [
  ['wifi', '와이파이', '무선인터넷', '无线网络', '無線lan'],
  ['조식', '아침식사', 'breakfast', '早餐', '朝食'],
  ['전자레인지', 'microwave', '微波炉', '電子レンジ'],
  ['금연', '흡연', 'smoking', 'nosmoking', '禁烟', '禁煙'],
  ['수저', '젓가락', '식기', 'spoon', 'chopstick', 'cutlery', '餐具', '食器'],
  ['불', '조명', '전등', 'light', 'lighting', '灯光', '照明'],
  ['체크인', 'checkin', '入住', 'チェックイン'],
  ['체크아웃', 'checkout', '退房', 'チェックアウト'],
  ['주차', 'parking', '停车', '駐車'],
  ['보증금', 'deposit', '押金', 'デポジット'],
  ['난방', '히터', 'heating', 'heater', '暖气', '暖房'],
  ['냉방', '에어컨', 'cooling', 'airconditioning', '制冷', '冷房'],
  ['온도', 'temperature', '난방', '냉방', '温度'],
  ['전화기', '전화', 'telephone', 'phone', '电话', '電話'],
  ['흡연센서', '흡연감지센서', 'smokingdetectionsensor', '吸烟检测传感器', '喫煙検知センサー'],
]

export const normalizeHotelKeyword = (value: string): string =>
  value.normalize('NFKC').toLocaleLowerCase().replace(/[^\p{L}\p{N}]/gu, '')

function tokenMatches(index: string, token: string): boolean {
  if (index.includes(token)) return true
  return aliasGroups.some(group => group.some(alias => normalizeHotelKeyword(alias) === token) &&
    group.some(alias => index.includes(normalizeHotelKeyword(alias))))
}

export function searchHotelInformation(hotel: HotelDataset, language: GuideLanguage, query: string): HotelSearchHit[] {
  const tokens = query.trim().split(/\s+/u).map(normalizeHotelKeyword).filter(Boolean)
  if (!tokens.length) return []
  const results: { hit: HotelSearchHit; score: number }[] = []
  for (const category of HOTEL_TOPICS) {
    const categoryNames = normalizeHotelKeyword(languages.map(lang => MESSAGES[lang].hotelCategories[category]).join(' '))
    const categoryMatch = tokens.every(token => tokenMatches(categoryNames, token))
    if (category === 'petStay') {
      const paragraphs = petStayParagraphs(hotel, language)
      for (let index = 0; index < paragraphs.length; index++) {
        const title = petStayDisplayLabels(language)[index] ?? ''
        const notice = PET_STAY_NOTICES[index]
        const aliasId = PET_NOTE_ALIAS_IDS[index - PET_STAY_NOTICES.length]
        const aliases = aliasId ? HOTEL_SEARCH_ALIASES[aliasId] ?? [] : []
        const allLanguages = languages.filter(lang => hotel.translations[lang]).map(lang => [petStayParagraphs(hotel, lang)[index] ?? '', petStayDisplayLabels(lang)[index] ?? ''].join(' ')).join(' ')
        const rank = keywordScore(query, [title], notice?.keywords ?? [], aliases, [allLanguages])
        const searchable = normalizeHotelKeyword([allLanguages, ...(notice?.keywords ?? []), ...aliases].join(' '))
        if (rank >= 0 || tokens.every(token => tokenMatches(searchable, token)) || (categoryMatch && index === 0)) results.push({ hit: { category, source: 'topic', index, title, text: paragraphs[index]! }, score: Math.max(rank, 0) })
      }
      continue
    }
    const sources = category === 'roomUsage' ? (['roomUsage', 'notes'] as const) : ([category] as const)
    for (const field of sources) {
      const expressEnabled=field==='checkOut' && hasExpressCheckout(hotel,language)
      const express=expressEnabled ? operationalNoticesFor('checkOut').find(item=>item.id===EXPRESS_CHECKOUT_ID) : undefined
      const paragraphs = field === 'notes' ? generalHotelNotes(hotel, language) : field === 'roomUsage' || field === 'parking' || field === 'checkIn' || field === 'checkOut' ? hotelDisplayParagraphs(hotel, field, language) : hotelParagraphs(hotel.translations[language][field])
      for (let index = 0; index < paragraphs.length; index++) {
        const isExpress=!!express && index===EXPRESS_CHECKOUT_INDEX
        const title = isExpress ? express!.copy[language].title : field === 'roomUsage' ? roomUsageDisplayLabels(language)[index] ?? '' : field === 'parking' ? parkingDisplayLabels(language)[index] ?? '' : MESSAGES[language].hotelCategories[category]
        const allLanguages = languages.filter(lang => hotel.translations[lang]).map(lang =>
          [(field === 'notes' ? generalHotelNotes(hotel, lang) : field === 'roomUsage' || field === 'parking' || field === 'checkIn' || field === 'checkOut' ? hotelDisplayParagraphs(hotel, field, lang) : hotelParagraphs(hotel.translations[lang][field]))[index] ?? '',
            field === 'roomUsage' ? roomUsageDisplayLabels(lang)[index] ?? '' : field === 'parking' ? parkingDisplayLabels(lang)[index] ?? '' : ''].join(' ')).join(' ')
        const adjustedIndex=expressEnabled && index>EXPRESS_CHECKOUT_INDEX ? index-1 : index
        const operational = isExpress ? express : field === 'roomUsage' ? operationalNoticesFor(field)[index - 13] : field === 'parking' ? operationalNoticesFor(field)[index - 1] : field === 'checkIn' || field === 'checkOut' ? operationalNoticesFor(field).filter(item=>item.id!==EXPRESS_CHECKOUT_ID)[adjustedIndex - hotelParagraphs(hotel.translations[language][field]).length] : undefined
        const sourceIndex = field === 'notes' && hasPetStayPolicy(hotel, language) && index >= 3 ? index + PET_SOURCE_NOTE_INDEXES.length : adjustedIndex
        const aliases = (isExpress ? [] : GUEST_PARAGRAPH_ALIAS_IDS[field]?.[sourceIndex] ?? []).flatMap(id => HOTEL_SEARCH_ALIASES[id] ?? [])
        const searchable = normalizeHotelKeyword([allLanguages, ...(operational?.keywords ?? []), ...aliases].join(' '))
        const rank = keywordScore(query, [title], operational?.keywords ?? [], aliases, [allLanguages])
        const fallback = tokens.every(token => tokenMatches(searchable, token)) || (categoryMatch && index === 0 && field !== 'notes')
        if (rank >= 0 || fallback) {
          results.push({ hit: { category, source: field === 'notes' ? 'notes' : 'topic', index, title, text: paragraphs[index]! }, score: Math.max(rank, 0) })
        }
      }
    }
  }
  return results.sort((a,b) => b.score - a.score).map(item => item.hit)
}
