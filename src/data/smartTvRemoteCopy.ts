import type { GuideLanguage } from '../types/guide.ts'

/** Based on the hotel's supplied Samsung remote photo and confirmed controls, 2026-12-06. */
export const SMART_TV_REMOTE_ID='smart-tv-remote-controls'
type RemoteCopy={title:string;caption:string;items:readonly (readonly [string,string])[];help:string}
export const SMART_TV_REMOTE_COPY:Record<GuideLanguage,RemoteCopy>={
  "ko": {
    "title": "삼성 스마트 TV 리모컨 사용법",
    "caption": "리모컨 버튼 위치 개념도",
    "items": [
      [
        "홈 (HOME)",
        "집 모양 버튼을 누르면 홈 화면으로 이동합니다."
      ],
      [
        "방향키",
        "위쪽 둥근 링의 위·아래·왼쪽·오른쪽을 눌러 이동합니다."
      ],
      [
        "확인 (OK)",
        "둥근 링의 한가운데 버튼을 눌러 선택합니다."
      ],
      [
        "볼륨 (+ / −)",
        "왼쪽 볼륨 버튼을 위로 밀면 소리가 커지고 아래로 밀면 작아집니다. 가운데를 누르면 음소거됩니다."
      ],
      [
        "채널 (CH)",
        "오른쪽 채널 버튼을 위로 밀면 채널이 올라가고 아래로 밀면 내려갑니다."
      ]
    ],
    "help": "이용이 어려우시면 프론트(내선 0번)로 문의해 주세요."
  },
  "en": {
    "title": "Samsung Smart TV remote controls",
    "caption": "Illustration of remote button positions",
    "items": [
      [
        "Home (HOME)",
        "Press the house-shaped button to open the home screen."
      ],
      [
        "Directional ring",
        "Press the top, bottom, left or right edge of the circular ring to move."
      ],
      [
        "Select (OK)",
        "Press the center of the ring to select."
      ],
      [
        "Volume (+ / −)",
        "Push the left volume rocker up to increase volume or down to decrease it. Press the center to mute."
      ],
      [
        "Channel (CH)",
        "Push the right channel rocker up for the next channel or down for the previous channel."
      ]
    ],
    "help": "If you need assistance, please contact the front desk (extension 0)."
  },
  "zh-CN": {
    "title": "三星智能电视遥控器使用方法",
    "caption": "遥控器按键位置示意图",
    "items": [
      [
        "主页 (HOME)",
        "按下房屋图标按键进入主页。"
      ],
      [
        "方向键",
        "按圆环的上、下、左、右边缘移动。"
      ],
      [
        "确认 (OK)",
        "按圆环中央按键确认选择。"
      ],
      [
        "音量 (+ / −)",
        "向上拨动左侧音量键增大音量，向下拨动减小音量，按下中间可静音。"
      ],
      [
        "频道 (CH)",
        "向上拨动右侧频道键切换至下一频道，向下拨动切换至上一频道。"
      ]
    ],
    "help": "如需帮助，请联系前台（内线0）。"
  },
  "ja": {
    "title": "SamsungスマートTVリモコンの使い方",
    "caption": "リモコンのボタン配置イメージ",
    "items": [
      [
        "ホーム (HOME)",
        "家のマークのボタンを押すとホーム画面が表示されます。"
      ],
      [
        "方向キー",
        "円形リングの上下左右を押して移動します。"
      ],
      [
        "決定 (OK)",
        "リング中央のボタンを押して選択します。"
      ],
      [
        "音量 (+ / −)",
        "左側の音量ボタンを上に動かすと音量が上がり、下に動かすと下がります。中央を押すと消音になります。"
      ],
      [
        "チャンネル (CH)",
        "右側のチャンネルボタンを上に動かすとチャンネルが上がり、下に動かすと下がります。"
      ]
    ],
    "help": "お困りの場合はフロント（内線0）へお問い合わせください。"
  },
  "ru": {
    "title": "Пульт Samsung Smart TV",
    "caption": "Схема расположения кнопок пульта",
    "items": [
      [
        "Главная (HOME)",
        "Нажмите кнопку с изображением домика для перехода на главный экран."
      ],
      [
        "Кнопки направления",
        "Нажимайте верхнюю, нижнюю, левую или правую часть круглого кольца для перемещения."
      ],
      [
        "Подтверждение (OK)",
        "Нажмите кнопку в центре кольца для выбора."
      ],
      [
        "Громкость (+ / −)",
        "Отклоните левую клавишу вверх для увеличения громкости или вниз для уменьшения. Нажмите посередине для отключения звука."
      ],
      [
        "Канал (CH)",
        "Отклоните правую клавишу вверх для перехода к следующему каналу или вниз к предыдущему."
      ]
    ],
    "help": "Если нужна помощь, обратитесь на стойку регистрации (внутренний номер 0)."
  }
}
export const SMART_TV_REMOTE_KEYWORDS=["삼성 스마트TV","스마트 TV","스마트티비","TV","티비","텔레비전","리모컨","리모콘","리모컨 사용법","홈버튼","집 모양","방향키","확인 버튼","OK","볼륨","음량","소리","음소거","채널 변경","채널 조절","Samsung Smart TV","remote control","volume","mute","channel","directional ring","home button","遥控器","音量","静音","频道","リモコン","消音","チャンネル","пульт","громкость","канал","без звука"] as const
export function smartTvRemoteText(language:GuideLanguage):string {
  const c=SMART_TV_REMOTE_COPY[language]
  return [...c.items.map(([title,text])=>title+': '+text),c.help].join('\n')
}
