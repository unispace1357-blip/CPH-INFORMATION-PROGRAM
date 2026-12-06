/** Staff-only workflow; never imported by guest hotel data or guest UI. */
export const SMART_TV_LIVE_ID='smart-tv-live-channel'
export const SMART_TV_LIVE_KEYWORDS=["스마트 TV","스마트티비","일반 채널","일반채널","일반 방송","방송","지상파","LIVE TV","라이브 TV","7번","채널 찾기","TV","티비","삼성TV플러스","TV Plus","live channel","ordinary channels","broadcast channels"] as const
export const SMART_TV_LIVE_STEPS=["리모컨 집 모양 HOME 버튼 누르기.","오른쪽 방향키 2번 → 하단 LIVE TV 타일에 커서 올리기.","LIVE TV에서 확인(OK) 버튼을 누르지 말고 위 방향키 1번 → 위쪽 채널 영역으로 이동.","오른쪽 방향키 2번 → 7번 등 일반 채널이 표시되는지 확인."] as const
export const SMART_TV_LIVE_PHONE_KO="리모컨 집 모양 버튼을 먼저 눌러 주세요. 동그란 링 오른쪽을 두 번 눌러 아래 LIVE TV에 맞춰 주세요. 여기서 가운데 확인 버튼은 누르지 마시고 링 위쪽을 한 번, 오른쪽을 두 번 눌러 주세요. 7번 등 일반 채널이 보이는지 확인 부탁드립니다."
export const SMART_TV_LIVE_PHONE_EN="Press the house-shaped Home button first. Press the right side of the circular ring twice to highlight LIVE TV in the bottom row. Do not press the center Select button. Press Up once, then Right twice. Please check whether the regular channels, such as channel 7, appear."
export const SMART_TV_LIVE_WARNING='LIVE TV는 커서만 올리고 확인(OK)을 누르지 않습니다.'
export const SMART_TV_REMOTE_PHONE_KO='리모컨 위쪽의 둥근 링 바깥쪽이 방향키이고 한가운데는 확인 버튼입니다. 집 모양은 홈 버튼입니다. 아래 왼쪽 볼륨 버튼은 위아래로 밀어 조절하고 가운데를 누르면 음소거됩니다. 오른쪽 채널 버튼도 위아래로 밀어 주세요.'

/** Staff scripts supplied by the user; no automatic TV operation. */
export const SMART_TV_PHONE_SCENARIOS=[
  {
    "key": "volume",
    "title": "음량 조절 방법",
    "button": 9,
    "mode": "volume",
    "text": "고객님, 리모컨 가운데 집 모양 버튼 아래쪽에 가로로 긴 버튼 두 개가 있습니다. 그중 왼쪽 버튼이 음량 조절 버튼입니다. 해당 버튼을 위쪽으로 밀어주시면 소리가 커지고, 아래쪽으로 밀어주시면 소리가 작아집니다."
  },
  {
    "key": "mute",
    "title": "TV 소리가 나오지 않는 경우",
    "button": 9,
    "mode": "mute",
    "text": "고객님, 리모컨의 음량 조절 버튼 가운데를 한 번 눌러주시겠습니까? 해당 버튼은 가운데를 누르면 음소거가 설정되거나 해제됩니다. 이후 버튼을 위쪽으로 밀어서 음량을 조절해 주세요."
  },
  {
    "key": "channel",
    "title": "채널 변경 방법",
    "button": 10,
    "mode": "channel",
    "text": "고객님, 리모컨 가운데 집 모양 버튼 아래쪽에 가로로 긴 버튼 두 개가 있습니다. 그중 오른쪽 버튼을 위 또는 아래 방향으로 밀어주시면 방송 채널을 변경하실 수 있습니다."
  },
  {
    "key": "home",
    "title": "홈 화면으로 이동",
    "button": 7,
    "mode": "press",
    "text": "고객님, 리모컨 중앙의 원형 버튼 아래쪽에 집 모양 버튼이 있습니다. 해당 버튼을 한 번 눌러주시면 스마트 TV 메인 화면으로 이동합니다."
  },
  {
    "key": "select",
    "title": "메뉴 선택 방법",
    "button": 4,
    "mode": "direction",
    "text": "고객님, 리모컨 위쪽에 큰 원형 버튼이 있습니다. 원형 버튼의 바깥쪽 테두리를 이용하여 상하좌우로 이동하실 수 있습니다. 원하시는 메뉴에 이동하신 뒤 가운데 동그란 버튼을 눌러주시면 됩니다."
  },
  {
    "key": "back",
    "title": "이전 화면으로 돌아가기",
    "button": 6,
    "mode": "press",
    "text": "고객님, 집 모양 버튼 왼쪽에 돌아가는 화살표 모양의 버튼이 있습니다. 해당 버튼을 눌러주시면 이전 화면으로 돌아가실 수 있습니다."
  }
] as const
export const SMART_TV_UNVERIFIED_SHORTCUTS=['음량 버튼 가운데 길게 누르기: 접근성 설정 바로가기','채널 버튼 가운데 길게 누르기: 채널 목록 표시','뒤로 가기 버튼 길게 누르기: 실행 중인 앱 종료'] as const
