import type { GuideLanguage } from '../types/guide.ts'

/** User-confirmed 2026-12-06: bedside vertical controls, top to bottom. */
export const VENTILATION_BUTTONS = ['OPEN','STOP','CLOSE'] as const
type VentilationCopy = { title:string; summary:string; controls:string; help:string; labels:readonly string[]; caption:string }
export const VENTILATION_COPY: Record<GuideLanguage,VentilationCopy> = {
  "ko": {
    "title": "배연창 사용법",
    "summary": "객실이 덥게 느껴지시면 침대 옆 배연창 버튼(OPEN / STOP / CLOSE)으로 창을 열어 환기하실 수 있습니다.",
    "controls": "OPEN: 열기 / STOP: 정지 / CLOSE: 닫기",
    "help": "정상적으로 작동하지 않으면 프론트(내선 0번)로 문의해 주세요.",
    "labels": [
      "열기",
      "정지",
      "닫기"
    ],
    "caption": "침대 옆 버튼 개념도"
  },
  "en": {
    "title": "Smoke ventilation window controls",
    "summary": "If your room feels too warm, use the bedside smoke ventilation window buttons (OPEN / STOP / CLOSE) to open the window for ventilation.",
    "controls": "OPEN: open / STOP: stop / CLOSE: close",
    "help": "If the window does not operate normally, please contact the front desk (extension 0).",
    "labels": [
      "Open",
      "Stop",
      "Close"
    ],
    "caption": "Illustration of the bedside controls"
  },
  "zh-CN": {
    "title": "排烟窗使用方法",
    "summary": "如感觉客房内过热，可使用床边排烟窗按钮（OPEN / STOP / CLOSE）打开窗户通风。",
    "controls": "OPEN：打开 / STOP：停止 / CLOSE：关闭",
    "help": "如无法正常操作，请联系前台（内线0）。",
    "labels": [
      "打开",
      "停止",
      "关闭"
    ],
    "caption": "床边按钮示意图"
  },
  "ja": {
    "title": "排煙窓の操作方法",
    "summary": "客室が暑いと感じる場合は、ベッド横の排煙窓ボタン（OPEN / STOP / CLOSE）で窓を開けて換気できます。",
    "controls": "OPEN：開く / STOP：停止 / CLOSE：閉じる",
    "help": "正常に作動しない場合は、フロント（内線0）へお問い合わせください。",
    "labels": [
      "開く",
      "停止",
      "閉じる"
    ],
    "caption": "ベッド横の操作ボタンのイメージ"
  },
  "ru": {
    "title": "Управление окном дымоудаления",
    "summary": "Если в номере слишком жарко, откройте окно дымоудаления для проветривания с помощью кнопок рядом с кроватью (OPEN / STOP / CLOSE).",
    "controls": "OPEN — открыть / STOP — остановить / CLOSE — закрыть",
    "help": "Если окно не работает нормально, обратитесь на стойку регистрации (внутренний номер 0).",
    "labels": [
      "Открыть",
      "Остановить",
      "Закрыть"
    ],
    "caption": "Схема кнопок рядом с кроватью"
  }
}
export function ventilationDetail(language: GuideLanguage): string {
  const copy=VENTILATION_COPY[language]
  return [copy.summary,copy.controls,copy.help].join('\n')
}
export const EXPRESS_CHECKOUT_NUMBER = '010-2083-9073'
export const EXPRESS_CHECKOUT_INDEX = 2
export const EXPRESS_CHECKOUT_ID = 'express-sms-checkout'
