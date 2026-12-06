import type { GuideLanguage } from '../types/guide.ts'

/** User-supplied actual hotel remote photos and function list, 2026-12-06. */
export const SMART_TV_REMOTE_ID='smart-tv-remote-controls'
type RemoteCopy={title:string;caption:string;intro:string;zoom:string;shrink:string;detail:string;overview:string;notice:string;limit:string;help:string;items:readonly (readonly [string,string])[];actions:readonly string[];groups:readonly string[]}
export const SMART_TV_REMOTE_COPY:Record<GuideLanguage,RemoteCopy>={
  "ko": {
    "title": "삼성 스마트 TV 리모컨 사용법",
    "caption": "실제 객실 리모컨 사진 · 번호를 선택하세요",
    "intro": "번호를 선택하면 해당 버튼의 확대 사진과 기능을 확인할 수 있습니다.",
    "zoom": "사진 확대",
    "shrink": "사진 축소",
    "detail": "주요 버튼 상세 조작",
    "overview": "전체 버튼 기능",
    "notice": "음량 조절은 위·아래로 밀어주세요. 가운데를 누르면 음소거됩니다.",
    "limit": "편성표·앱·인터넷 및 일부 기능은 호텔 모드와 TV 설정, 서비스 지원 여부에 따라 제한될 수 있습니다.",
    "help": "이용이 어려우시면 객실 전화기에서 0번을 눌러 프론트로 문의해 주세요.",
    "items": [
      [
        "전원",
        "TV를 켜거나 끕니다."
      ],
      [
        "123",
        "화면에 숫자 입력창을 표시하여 채널 번호를 입력합니다."
      ],
      [
        "컬러 버튼",
        "방송과 앱에서 제공되는 추가 기능을 이용합니다."
      ],
      [
        "원형 방향키",
        "원형 테두리의 상·하·좌·우를 눌러 메뉴를 이동합니다."
      ],
      [
        "중앙 확인 (OK)",
        "원형 중앙 버튼을 눌러 선택한 메뉴를 실행합니다."
      ],
      [
        "뒤로 가기",
        "이전 메뉴 또는 화면으로 돌아갑니다."
      ],
      [
        "홈 (HOME)",
        "집 모양 버튼을 눌러 스마트 TV 메인 화면으로 이동합니다."
      ],
      [
        "재생/일시정지",
        "영상을 재생하거나 일시정지합니다."
      ],
      [
        "음량 (+ / −)",
        "왼쪽 버튼을 위로 밀면 소리가 커지고 아래로 밀면 작아집니다. 가운데를 한 번 누르면 음소거, 다시 누르면 해제됩니다."
      ],
      [
        "채널 (CH)",
        "오른쪽 버튼을 위·아래로 밀어 다음·이전 채널로 이동합니다. 가운데 누르기는 편성표, 밀고 유지하기는 연속 채널 변경 기능이며 TV 설정에 따라 제한될 수 있습니다."
      ],
      [
        "NETFLIX",
        "넷플릭스 바로가기입니다."
      ],
      [
        "prime video",
        "프라임 비디오 바로가기입니다."
      ],
      [
        "WWW",
        "인터넷 브라우저 바로가기입니다."
      ]
    ],
    "actions": [
      "위로 이동",
      "아래로 이동",
      "왼쪽 이동",
      "오른쪽 이동",
      "가운데 누르기",
      "위로 밀기: 음량 증가",
      "아래로 밀기: 음량 감소",
      "가운데 누르기: 음소거 / 해제",
      "위로 밀기: 다음 채널",
      "아래로 밀기: 이전 채널",
      "가운데 누르기: 편성표 (설정에 따라 제한)",
      "밀고 유지: 연속 변경 (설정에 따라 제한)"
    ],
    "groups": [
      "TV 켜기 및 끄기",
      "홈 화면으로 이동",
      "방향키 및 확인",
      "이전 화면으로 돌아가기",
      "음량 높이기 및 낮추기",
      "음소거 설정 및 해제",
      "방송 채널 변경",
      "앱 및 인터넷 바로가기"
    ]
  },
  "en": {
    "title": "Samsung Smart TV remote controls",
    "caption": "Actual in-room remote photo · select a number",
    "intro": "Select a number to view a close-up and the function of that button.",
    "zoom": "Enlarge photo",
    "shrink": "Reduce photo",
    "detail": "Detailed controls",
    "overview": "All button functions",
    "notice": "Push the volume rocker up or down to adjust volume. Pressing its center mutes the TV.",
    "limit": "The programme guide, apps, internet and some functions may be restricted by hotel mode, TV settings or service availability.",
    "help": "If you need assistance, dial 0 on your room telephone to contact the front desk.",
    "items": [
      [
        "Power",
        "Turn the TV on or off."
      ],
      [
        "123",
        "Display the numeric keypad to enter a channel number."
      ],
      [
        "Colour button",
        "Use additional functions offered by broadcasts and apps."
      ],
      [
        "Directional ring",
        "Press the top, bottom, left or right edge to navigate menus."
      ],
      [
        "Select (OK)",
        "Press the centre of the ring to select and open an item."
      ],
      [
        "Back",
        "Return to the previous menu or screen."
      ],
      [
        "Home (HOME)",
        "Press the house-shaped button to open the Smart TV home screen."
      ],
      [
        "Play / pause",
        "Play or pause video."
      ],
      [
        "Volume (+ / −)",
        "Push the left rocker up to increase volume or down to decrease it. Press the centre to mute; press again to unmute."
      ],
      [
        "Channel (CH)",
        "Push the right rocker up or down for the next or previous channel. Press the centre for the programme guide or hold the rocker to change channels continuously, if supported by TV settings."
      ],
      [
        "NETFLIX",
        "Shortcut to Netflix."
      ],
      [
        "prime video",
        "Shortcut to Prime Video."
      ],
      [
        "WWW",
        "Shortcut to the internet browser."
      ]
    ],
    "actions": [
      "Move up",
      "Move down",
      "Move left",
      "Move right",
      "Press centre",
      "Push up: volume up",
      "Push down: volume down",
      "Press centre: mute / unmute",
      "Push up: next channel",
      "Push down: previous channel",
      "Press centre: guide (if supported)",
      "Hold up/down: continuous change (if supported)"
    ],
    "groups": [
      "Turn TV on / off",
      "Open Home",
      "Direction and select",
      "Return to previous screen",
      "Adjust volume",
      "Mute / unmute",
      "Change channels",
      "Apps and internet shortcuts"
    ]
  },
  "zh-CN": {
    "title": "三星智能电视遥控器使用方法",
    "caption": "客房实际遥控器照片 · 请选择编号",
    "intro": "选择编号可查看对应按键的放大照片和功能。",
    "zoom": "放大照片",
    "shrink": "缩小照片",
    "detail": "主要按键详细操作",
    "overview": "全部按键功能",
    "notice": "调节音量时请向上或向下拨动音量键，按下中间会静音。",
    "limit": "节目指南、应用、互联网及部分功能可能受酒店模式、电视设置或服务支持情况限制。",
    "help": "如需帮助，请使用客房电话拨打0联系前台。",
    "items": [
      [
        "电源",
        "开启或关闭电视。"
      ],
      [
        "123",
        "显示数字输入键盘，以输入频道号码。"
      ],
      [
        "彩色按键",
        "使用电视节目和应用提供的附加功能。"
      ],
      [
        "圆形方向键",
        "按圆环上下左右边缘移动菜单。"
      ],
      [
        "确认 (OK)",
        "按圆环中央执行所选菜单。"
      ],
      [
        "返回",
        "返回上一菜单或画面。"
      ],
      [
        "主页 (HOME)",
        "按房屋图标进入智能电视主页。"
      ],
      [
        "播放 / 暂停",
        "播放或暂停视频。"
      ],
      [
        "音量 (+ / −)",
        "向上拨动左侧音量键增大音量，向下拨动减小音量；按下中间静音，再按一次解除静音。"
      ],
      [
        "频道 (CH)",
        "向上或向下拨动右侧频道键切换频道；按下中间显示节目指南，持续拨动可连续换台（视电视设置而定）。"
      ],
      [
        "NETFLIX",
        "Netflix快捷键。"
      ],
      [
        "prime video",
        "Prime Video快捷键。"
      ],
      [
        "WWW",
        "互联网浏览器快捷键。"
      ]
    ],
    "actions": [
      "向上移动",
      "向下移动",
      "向左移动",
      "向右移动",
      "按下中央",
      "向上拨：增大音量",
      "向下拨：减小音量",
      "按下中间：静音／解除静音",
      "向上拨：下一频道",
      "向下拨：上一频道",
      "按下中间：节目指南（视设置而定）",
      "持续拨动：连续换台（视设置而定）"
    ],
    "groups": [
      "电视开关",
      "进入主页",
      "方向与确认",
      "返回上一画面",
      "调节音量",
      "静音及解除",
      "切换频道",
      "应用及互联网快捷键"
    ]
  },
  "ja": {
    "title": "SamsungスマートTVリモコンの使い方",
    "caption": "客室の実際のリモコン写真 · 番号を選択",
    "intro": "番号を選ぶと、ボタンの拡大写真と機能を確認できます。",
    "zoom": "写真を拡大",
    "shrink": "写真を縮小",
    "detail": "主なボタンの詳しい操作",
    "overview": "全ボタンの機能",
    "notice": "音量を調節するときはボタンを上下に動かしてください。中央を押すと消音になります。",
    "limit": "番組表・アプリ・インターネットなどの機能はホテルモード、テレビの設定やサービスの対応状況により制限される場合があります。",
    "help": "お困りの場合は客室電話で0番を押し、フロントへお問い合わせください。",
    "items": [
      [
        "電源",
        "テレビの電源を入れる／切る。"
      ],
      [
        "123",
        "数字入力画面を表示してチャンネル番号を入力します。"
      ],
      [
        "カラーボタン",
        "放送やアプリの追加機能を利用します。"
      ],
      [
        "円形方向キー",
        "円形リングの上下左右を押してメニューを移動します。"
      ],
      [
        "決定 (OK)",
        "リング中央を押して選んだ項目を実行します。"
      ],
      [
        "戻る",
        "前のメニューや画面に戻ります。"
      ],
      [
        "ホーム (HOME)",
        "家のマークを押してスマートTVのホーム画面を開きます。"
      ],
      [
        "再生／一時停止",
        "動画を再生または一時停止します。"
      ],
      [
        "音量 (+ / −)",
        "左側の音量ボタンを上に動かすと音量が上がり、下に動かすと下がります。中央を押すと消音、再度押すと解除されます。"
      ],
      [
        "チャンネル (CH)",
        "右側を上下に動かして次／前のチャンネルに切り替えます。中央を押すと番組表、上下に動かしたまま保持すると連続切替（設定により制限あり）。"
      ],
      [
        "NETFLIX",
        "Netflixのショートカットです。"
      ],
      [
        "prime video",
        "Prime Videoのショートカットです。"
      ],
      [
        "WWW",
        "インターネットブラウザのショートカットです。"
      ]
    ],
    "actions": [
      "上へ移動",
      "下へ移動",
      "左へ移動",
      "右へ移動",
      "中央を押す",
      "上に動かす：音量アップ",
      "下に動かす：音量ダウン",
      "中央を押す：消音／解除",
      "上に動かす：次のチャンネル",
      "下に動かす：前のチャンネル",
      "中央を押す：番組表（設定による）",
      "保持する：連続切替（設定による）"
    ],
    "groups": [
      "テレビの電源",
      "ホーム画面",
      "方向キーと決定",
      "前の画面に戻る",
      "音量調節",
      "消音／解除",
      "チャンネル切替",
      "アプリとインターネット"
    ]
  },
  "ru": {
    "title": "Пульт Samsung Smart TV",
    "caption": "Фото пульта из номера · выберите номер кнопки",
    "intro": "Выберите номер, чтобы увидеть крупный план и назначение кнопки.",
    "zoom": "Увеличить фото",
    "shrink": "Уменьшить фото",
    "detail": "Подробное управление",
    "overview": "Функции всех кнопок",
    "notice": "Для регулировки громкости отклоняйте клавишу вверх или вниз. Нажатие посередине отключает звук.",
    "limit": "Телепрограмма, приложения, интернет и некоторые функции могут быть ограничены гостиничным режимом, настройками ТВ или доступностью сервиса.",
    "help": "Если нужна помощь, наберите 0 на телефоне в номере для связи со стойкой регистрации.",
    "items": [
      [
        "Питание",
        "Включить или выключить телевизор."
      ],
      [
        "123",
        "Открыть экранную цифровую клавиатуру для ввода номера канала."
      ],
      [
        "Цветная кнопка",
        "Дополнительные функции телеканалов и приложений."
      ],
      [
        "Кольцо направлений",
        "Нажимайте верхнюю, нижнюю, левую или правую часть кольца для навигации."
      ],
      [
        "Подтверждение (OK)",
        "Нажмите центр кольца, чтобы выбрать и открыть пункт."
      ],
      [
        "Назад",
        "Вернуться в предыдущее меню или на предыдущий экран."
      ],
      [
        "Главная (HOME)",
        "Нажмите кнопку с домиком для перехода на главный экран Smart TV."
      ],
      [
        "Воспроизведение / пауза",
        "Запустить или приостановить видео."
      ],
      [
        "Громкость (+ / −)",
        "Отклоните левую клавишу вверх для увеличения громкости или вниз для уменьшения. Нажмите посередине для отключения звука; нажмите снова для включения."
      ],
      [
        "Канал (CH)",
        "Отклоните правую клавишу вверх или вниз для смены канала. Нажатие посередине открывает телепрограмму, удержание вверх или вниз переключает каналы непрерывно (если позволяют настройки)."
      ],
      [
        "NETFLIX",
        "Быстрый доступ к Netflix."
      ],
      [
        "prime video",
        "Быстрый доступ к Prime Video."
      ],
      [
        "WWW",
        "Быстрый доступ к интернет-браузеру."
      ]
    ],
    "actions": [
      "Вверх",
      "Вниз",
      "Влево",
      "Вправо",
      "Нажать центр",
      "Вверх: громче",
      "Вниз: тише",
      "Нажать центр: выключить / включить звук",
      "Вверх: следующий канал",
      "Вниз: предыдущий канал",
      "Нажать центр: телепрограмма (при поддержке)",
      "Удерживать: непрерывная смена (при поддержке)"
    ],
    "groups": [
      "Включение / выключение ТВ",
      "Главный экран",
      "Направления и выбор",
      "Назад",
      "Громкость",
      "Выключить / включить звук",
      "Смена каналов",
      "Приложения и интернет"
    ]
  }
}
export const SMART_TV_REMOTE_KEYWORDS=["삼성 스마트TV","스마트 TV","스마트티비","TV","티비","텔레비전","리모컨","리모콘","리모컨 사용법","홈버튼","집 모양","방향키","확인 버튼","OK","볼륨","음량","소리","음소거","채널 변경","채널 조절","Samsung Smart TV","remote control","volume","mute","channel","directional ring","home button","遥控器","音量","静音","频道","リモコン","消音","チャンネル","пульт","громкость","канал","без звука","삼성 TV","삼성TV","소리가 안 나와요","소리 안 나옴","소리안나와요","채널","전원","123 버튼","컬러 버튼","뒤로 가기","재생 일시정지","편성표","넷플릭스","Netflix","프라임 비디오","Prime Video","WWW","인터넷 브라우저","음소거 해제","TV power","no sound","program guide","programme guide","数字键","电视电源","没声音","节目指南","遥控","電源","音が出ない","番組表","ネットフリックス","プライムビデオ","телевизор","нет звука","телепрограмма","питание","пульт телевизора"] as const
export function smartTvRemoteText(language:GuideLanguage):string {
  const c=SMART_TV_REMOTE_COPY[language]
  return [...c.items.map(([title,text],i)=>(i+1)+'. '+title+': '+text),c.notice,c.limit,c.help].join('\n')
}
