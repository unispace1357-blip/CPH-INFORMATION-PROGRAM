import rawScripts from './frontdesk-scripts.json' with { type: 'json' }
import { parseFrontdeskScriptDataset } from './validateFrontdeskScriptDataset.ts'
import type { FrontdeskScript, FrontdeskScriptDataset } from '../types/frontdeskScript.ts'
import { coolingNotice, ROOM_CLIMATE_COPY, WINTER_COOLING_UNAVAILABLE } from './roomClimateNotices.ts'
import { HOTEL_OPERATIONAL_NOTICES } from './hotelOperationalNotices.ts'
import { EARLY_CHECK_IN_COPY } from './checkInAmenitiesCopy.ts'
import { PET_STAY_NOTICES } from './petStayNotices.ts'
import { VENTILATION_COPY, ventilationDetail } from './checkoutVentilationCopy.ts'
import { SMART_TV_LIVE_ID, SMART_TV_LIVE_KEYWORDS, SMART_TV_LIVE_PHONE_KO, SMART_TV_LIVE_PHONE_EN, SMART_TV_LIVE_WARNING } from './staffSmartTvCopy.ts'

/** Apply the current operational amendment without rewriting the historical script snapshot. */
export function applyRoomClimateScripts(dataset: FrontdeskScriptDataset, winter = WINTER_COOLING_UNAVAILABLE): FrontdeskScriptDataset {
  const ko = ROOM_CLIMATE_COPY.ko, en = ROOM_CLIMATE_COPY.en
  const koCooling = coolingNotice('ko', winter), enCooling = coolingNotice('en', winter)
  const heating: FrontdeskScript = {
    id: 'room-heating-controls', category: 'room-usage', title: '객실 난방 조절',
    keywords: ['난방', '히터', '온도', '전화기', 'heating', 'heater', 'temperature', 'telephone'],
    question: { en: 'How do I adjust the room heating?', ko: '객실 난방은 어떻게 조절하나요?' },
    quickAnswer: { en: en.heating, ko: ko.heating },
    staffChecks: ['난방과 냉방 조절 패널 위치 구분'],
    sourceType: 'user-provided', sourceSection: null, reviewStatus: 'draft', lastVerifiedAt: null,
  }
  const scripts = dataset.scripts.flatMap(script => {
    if (script.id === 'air-conditioning-controls') {
      const cooling: FrontdeskScript = {
        ...script, title: '에어컨·냉방 조절', keywords: [...script.keywords, '냉방 조절', 'cooling', '동절기', '겨울'],
        quickAnswer: { en: enCooling.primary, ko: koCooling.primary },
        details: { en: [enCooling.ventilation,enCooling.secondary ?? en.coolingControls].filter(Boolean).join('\n'), ko: [koCooling.ventilation,koCooling.secondary ?? ko.coolingControls].filter(Boolean).join('\n') },
        staffChecks: ['현재 안내 내용은 냉방 조절 기준', '난방 조절 패널은 객실 전화기 위에 위치'],
      }
      return [cooling, heating]
    }
    if (script.id === 'smoke-ventilation-window') return [{
      ...script, title: '배연창 및 환기 문의',
      keywords: [...new Set([...script.keywords,'배연창','더워요','방이 더워요','OPEN','STOP','CLOSE','too hot'])],
      quickAnswer: { ko: VENTILATION_COPY.ko.summary, en: VENTILATION_COPY.en.summary },
      details: { ko: ventilationDetail('ko'), en: ventilationDetail('en') },
      staffChecks: ['침대 옆 버튼은 위에서부터 OPEN → STOP → CLOSE','정상 작동하지 않으면 프론트에 문의 안내'],
    }]
    if (script.id === 'indoor-smoking-policy') return [{
      ...script, keywords: [...script.keywords, '흡연센서', '흡연 감지 센서', 'smoking detection sensor'],
      quickAnswer: { en: script.quickAnswer.en + ' ' + en.smokingSensor, ko: script.quickAnswer.ko + ' ' + ko.smokingSensor },
      details: { en: (script.details?.en ?? script.quickAnswer.en) + ' ' + en.smokingSensor, ko: (script.details?.ko ?? script.quickAnswer.ko) + ' ' + ko.smokingSensor },
    }]
    return [script]
  })
  return parseFrontdeskScriptDataset({ ...dataset, scripts })
}

/** Append user-provided scripts from the same copy shown on the guest page. */
export function applyOperationalScripts(dataset: FrontdeskScriptDataset): FrontdeskScriptDataset {
  const additions: FrontdeskScript[] = HOTEL_OPERATIONAL_NOTICES.map(item => ({
    id: item.id, category: item.staffCategory, title: item.copy.ko.title,
    keywords: [...item.keywords], question: item.question,
    quickAnswer: { en: item.copy.en.text, ko: item.copy.ko.text },
    staffChecks: [], sourceType: 'user-provided', sourceSection: null,
    reviewStatus: 'draft', lastVerifiedAt: null,
  }))
  additions.push({id:SMART_TV_LIVE_ID,category:'room-usage',title:'스마트 TV 일반 채널 시청 방법',keywords:[...SMART_TV_LIVE_KEYWORDS],question:{ko:'스마트 TV에서 일반 방송을 어떻게 보나요?',en:'How do I find regular TV channels?'},quickAnswer:{ko:SMART_TV_LIVE_PHONE_KO,en:SMART_TV_LIVE_PHONE_EN},staffChecks:[SMART_TV_LIVE_WARNING],sourceType:'user-provided',sourceSection:null,reviewStatus:'draft',lastVerifiedAt:null})
  const existing = dataset.scripts.map(script => {
    // 2026-12-05: team lead confirmed removal of H29 from current guidance.
    // Keep the original source JSON intact; declaration itself remains required.
    if (script.id === 'pet-declaration') {
      const { details: _historicalSurcharge, ...current } = script
      return {
        ...current,
        keywords: script.keywords.filter(keyword => !['반려동물 추가요금','pet fee'].includes(keyword)),
        staffChecks: script.staffChecks.filter(check => !check.includes('22,000')),
      }
    }
    const petNotices = script.id === 'pet-friendly-rooms' ? PET_STAY_NOTICES.filter(item => item.key !== 'fees') : script.id === 'pet-cleaning-damage' ? PET_STAY_NOTICES.filter(item => item.key === 'fees') : []
    if (petNotices.length) return { ...script, keywords: [...new Set([...script.keywords, ...petNotices.flatMap(item => item.keywords)])], details: { ko: [(script.details?.ko ?? script.quickAnswer.ko), ...petNotices.map(item => item.copy.ko[1])].join('\n'), en: [(script.details?.en ?? script.quickAnswer.en), ...petNotices.map(item => item.copy.en[1])].join('\n') } }
    return script.id !== 'check-in-time' ? script : {
    ...script,
    quickAnswer: { ko: script.quickAnswer.ko + ' ' + EARLY_CHECK_IN_COPY.ko, en: script.quickAnswer.en + ' ' + EARLY_CHECK_IN_COPY.en },
    details: { ko: (script.details?.ko ?? script.quickAnswer.ko) + ' ' + EARLY_CHECK_IN_COPY.ko, en: (script.details?.en ?? script.quickAnswer.en) + ' ' + EARLY_CHECK_IN_COPY.en },
  }
  })
  return parseFrontdeskScriptDataset({ ...dataset, scripts: [...existing, ...additions] })
}

/** Staff-only lazy dataset; validation still rejects unreviewed production scripts. */
export const frontdeskScriptDataset = applyOperationalScripts(applyRoomClimateScripts(parseFrontdeskScriptDataset(rawScripts)))
