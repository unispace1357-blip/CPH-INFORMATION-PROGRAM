import type { EmailDataset } from '../services/emailDraft'

export const emailDataset: EmailDataset = {
  "schemaVersion": "1.0",
  "status": "hotel_sample_aligned_review_pending",
  "languages": [
    "ko",
    "en",
    "zh-CN"
  ],
  "hotelNames": {
    "ko": "송도 센트럴파크 호텔",
    "en": "THE CENTRAL PARK HOTEL SONGDO",
    "zh-CN": "松岛中央公园酒店"
  },
  "notesKo": [
    "실제 호텔 응대 예시 반영: 21종 × 3개 언어, 기존 19개 ID 유지.",
    "한국어·영어 호텔명과 프론트 직원 서명은 전달된 호텔 이메일 예시 기준. 중국어 호텔명은 기존 작업용 표기 유지.",
    "얼리 체크인 기준은 기존 업무 정보(15시, 시간당 11,000원, 09시 이전 1박 요금). 최신 정책 및 분 단위 요금 산정은 호텔 확인 필요.",
    "중국어 Invoice는 账单（Invoice）으로 표기하여 중국 세무 发票와 구분. 실제 발급 문서의 성격에 맞춰 변경 필요.",
    "입력값은 자동 번역되지 않는다. 일반 고객/담당자 모드는 고객명 없이 작성 가능하며, 이름 직접 입력 모드에만 고객명 필수.",
    "체크리스트는 내부 데이터 참고용이며 화면에 표시하거나 복사를 제한하지 않는다. 고객 정보는 저장하지 않는다.",
    "예약 변경 확정, 승인 상태, 분실물 소유권 및 후속 연락은 실제 처리 상태에 맞게 사용한다. 배송 불가 또는 미확정 시 개인정보 요청 문단 삭제.",
    "중국어 및 영어는 언어 검토를 수행했으나 호텔 내부 승인이나 원어민 별도 감수는 수행하지 않았다.",
    "예약 문의의 전날 17시 취소·변경 규정은 해당 예약에 적용되는 경우에만 선택적으로 삽입한다. 기본값은 미포함."
  ],
  "templates": [
    {
      "id": "reservation_quote",
      "categoryKo": "예약",
      "titleKo": "예약 문의 및 객실 요금 안내",
      "fields": [
        {
          "key": "guest_name",
          "labelKo": "고객 이름",
          "required": true,
          "type": "text"
        },
        {
          "key": "check_in",
          "labelKo": "체크인 날짜",
          "required": true,
          "type": "text"
        },
        {
          "key": "check_out",
          "labelKo": "체크아웃 날짜",
          "required": true,
          "type": "text"
        },
        {
          "key": "guest_count",
          "labelKo": "투숙 인원",
          "required": true,
          "type": "text"
        },
        {
          "key": "room_type",
          "labelKo": "객실 타입",
          "required": true,
          "type": "text"
        },
        {
          "key": "room_rate",
          "labelKo": "객실 요금 (통화·1박/총액 포함)",
          "required": true,
          "type": "text"
        },
        {
          "key": "staff_name",
          "labelKo": "담당 직원 이름",
          "required": true,
          "type": "text"
        }
      ],
      "translations": {
        "ko": {
          "subject": "[송도 센트럴파크 호텔] 객실 예약 및 요금 안내",
          "body": "안녕하세요, {{guest_name}} 고객님. 송도 센트럴파크 호텔입니다.\n\n먼저 저희 호텔로 문의해 주셔서 감사합니다.\n\n문의하신 객실 예약 및 요금을 아래와 같이 안내드립니다.\n\n- 체크인: {{check_in}}\n- 체크아웃: {{check_out}}\n- 투숙 인원: {{guest_count}}\n- 객실 타입: {{room_type}}\n- 객실 요금: {{room_rate}}\n\n예약을 원하시는 경우 이메일로 회신하시거나 유선으로 연락해 주시면 신속히 도와드리겠습니다.\n\n저희 호텔에서 고객님을 만나 뵙기를 기대합니다.\n\n감사합니다.\n\n송도 센트럴파크 호텔 프론트 직원 {{staff_name}} 드림."
        },
        "en": {
          "subject": "[THE CENTRAL PARK HOTEL SONGDO] Reservation Inquiry and Room Rates",
          "body": "Dear {{guest_name}},\n\nWarm greetings from THE CENTRAL PARK HOTEL SONGDO!\n\nThank you for considering our hotel for your upcoming stay.\n\nPlease find the requested reservation details below.\n\n- Check-in: {{check_in}}\n- Check-out: {{check_out}}\n- Number of Guests: {{guest_count}}\n- Room Type: {{room_type}}\n- Room Rate: {{room_rate}}\n\nShould you wish to proceed with the reservation, please contact us by email or phone.\n\nWe look forward to welcoming you to our hotel.\n\nBest regards,\n\nTHE CENTRAL PARK HOTEL SONGDO\nFront Desk Staff {{staff_name}}"
        },
        "zh-CN": {
          "subject": "[松岛中央公园酒店] 客房预订及房价说明",
          "body": "尊敬的{{guest_name}}：\n\n您好！这里是松岛中央公园酒店。\n\n感谢您对本酒店的关注。\n\n现将您咨询的客房预订信息及房价说明如下：\n\n- 入住日期：{{check_in}}\n- 退房日期：{{check_out}}\n- 入住人数：{{guest_count}}\n- 房型：{{room_type}}\n- 房价：{{room_rate}}\n\n如需确认预订，请通过电子邮件或电话与我们联系，我们将尽快为您办理。\n\n期待您的光临。\n\n此致\n敬礼！\n\n松岛中央公园酒店\n前台工作人员 {{staff_name}}"
        }
      },
      "staffChecklistKo": "객실 가능 여부·요금·세금·취소 규정의 실제 적용 여부 확인; 아직 예약 확정 아님",
      "searchKeywords": [
        "예약 문의",
        "예약 견적",
        "객실 요금",
        "객실 가격",
        "예약 가능 여부",
        "숙박 요금",
        "여행사 예약",
        "reservation inquiry",
        "room rates",
        "room quote",
        "booking quotation",
        "客房预订",
        "房价",
        "预订咨询"
      ]
    },
    {
      "id": "reservation_confirmation",
      "categoryKo": "예약",
      "titleKo": "예약 확정 안내",
      "fields": [
        {
          "key": "guest_name",
          "labelKo": "고객 이름",
          "required": true,
          "type": "text"
        },
        {
          "key": "reservation_no",
          "labelKo": "예약번호",
          "required": true,
          "type": "text"
        },
        {
          "key": "check_in",
          "labelKo": "체크인 날짜",
          "required": true,
          "type": "text"
        },
        {
          "key": "check_out",
          "labelKo": "체크아웃 날짜",
          "required": true,
          "type": "text"
        },
        {
          "key": "room_type",
          "labelKo": "객실 타입",
          "required": true,
          "type": "text"
        },
        {
          "key": "staff_name",
          "labelKo": "담당 직원 이름",
          "required": true,
          "type": "text"
        }
      ],
      "translations": {
        "ko": {
          "subject": "[송도 센트럴파크 호텔] 예약 확정 안내",
          "body": "안녕하세요, {{guest_name}} 고객님. 송도 센트럴파크 호텔입니다.\n\n고객님의 예약이 아래와 같이 확정되었습니다.\n\n예약번호: {{reservation_no}}\n체크인: {{check_in}}\n체크아웃: {{check_out}}\n객실 타입: {{room_type}}\n\n정규 체크인 시간은 오후 3시입니다. 고객님을 모실 날을 기대하겠습니다.\n\n감사합니다.\n\n송도 센트럴파크 호텔 프론트 직원 {{staff_name}} 드림."
        },
        "en": {
          "subject": "[THE CENTRAL PARK HOTEL SONGDO] Reservation Confirmation",
          "body": "Dear {{guest_name}},\n\nWarm greetings from THE CENTRAL PARK HOTEL SONGDO!\n\nWe are pleased to confirm your reservation as follows:\n\nReservation number: {{reservation_no}}\nCheck-in date: {{check_in}}\nCheck-out date: {{check_out}}\nRoom type: {{room_type}}\n\nOur standard check-in time is 3:00 PM. We look forward to welcoming you.\n\nBest regards,\n\nTHE CENTRAL PARK HOTEL SONGDO\nFront Desk Staff {{staff_name}}"
        },
        "zh-CN": {
          "subject": "[松岛中央公园酒店] 预订确认",
          "body": "尊敬的{{guest_name}}：\n\n您好！这里是松岛中央公园酒店。\n\n很高兴为您确认以下预订信息：\n\n预订编号：{{reservation_no}}\n入住日期：{{check_in}}\n退房日期：{{check_out}}\n房型：{{room_type}}\n\n酒店标准入住时间为下午3点。期待您的光临。\n\n此致\n敬礼！\n\n松岛中央公园酒店\n前台工作人员 {{staff_name}}"
        }
      },
      "staffChecklistKo": "예약 확정 상태, 예약번호, 투숙일 및 객실 타입 대조",
      "searchKeywords": [
        "예약확정",
        "예약확인",
        "booking",
        "confirmation",
        "预订确认"
      ]
    },
    {
      "id": "reservation_details",
      "categoryKo": "예약",
      "titleKo": "예약 정보 확인 요청",
      "fields": [
        {
          "key": "guest_name",
          "labelKo": "고객 이름",
          "required": true,
          "type": "text"
        },
        {
          "key": "requested_details",
          "labelKo": "요청할 예약 정보",
          "required": true,
          "type": "textarea"
        },
        {
          "key": "staff_name",
          "labelKo": "담당 직원 이름",
          "required": true,
          "type": "text"
        }
      ],
      "translations": {
        "ko": {
          "subject": "[송도 센트럴파크 호텔] 예약 정보 확인 요청",
          "body": "안녕하세요, {{guest_name}} 고객님. 송도 센트럴파크 호텔입니다.\n\n문의해 주셔서 감사합니다. 예약 확인을 위해 아래 정보를 회신해 주시기 바랍니다.\n\n{{requested_details}}\n\n고객님의 정보 보호를 위해 카드번호 전체 및 카드 보안코드는 이메일로 보내지 말아 주십시오.\n\n감사합니다.\n\n송도 센트럴파크 호텔 프론트 직원 {{staff_name}} 드림."
        },
        "en": {
          "subject": "[THE CENTRAL PARK HOTEL SONGDO] Request for Reservation Details",
          "body": "Dear {{guest_name}},\n\nWarm greetings from THE CENTRAL PARK HOTEL SONGDO!\n\nThank you for contacting us. To help us locate your reservation, could you please provide the following details?\n\n{{requested_details}}\n\nFor your security, please do not send full card numbers or card security codes by email.\n\nBest regards,\n\nTHE CENTRAL PARK HOTEL SONGDO\nFront Desk Staff {{staff_name}}"
        },
        "zh-CN": {
          "subject": "[松岛中央公园酒店] 请提供预订信息",
          "body": "尊敬的{{guest_name}}：\n\n您好！这里是松岛中央公园酒店。\n\n感谢您的咨询。为便于查询您的预订，烦请回复以下信息：\n\n{{requested_details}}\n\n为保障您的信息安全，请勿通过电子邮件发送完整的银行卡号或银行卡安全码。\n\n此致\n敬礼！\n\n松岛中央公园酒店\n前台工作人员 {{staff_name}}"
        }
      },
      "staffChecklistKo": "요청 정보 최소화; 예약자명·예약번호·투숙일·예약 채널 등 필요한 항목만 요청",
      "searchKeywords": [
        "예약조회",
        "예약정보",
        "booking",
        "details",
        "预订信息"
      ]
    },
    {
      "id": "reservation_change",
      "categoryKo": "예약",
      "titleKo": "예약 변경 안내",
      "fields": [
        {
          "key": "guest_name",
          "labelKo": "고객 이름",
          "required": true,
          "type": "text"
        },
        {
          "key": "reservation_no",
          "labelKo": "예약번호",
          "required": true,
          "type": "text"
        },
        {
          "key": "check_in",
          "labelKo": "체크인 날짜",
          "required": true,
          "type": "text"
        },
        {
          "key": "check_out",
          "labelKo": "체크아웃 날짜",
          "required": true,
          "type": "text"
        },
        {
          "key": "room_type",
          "labelKo": "객실 타입",
          "required": true,
          "type": "text"
        },
        {
          "key": "change_details",
          "labelKo": "요금 및 기타 변경 사항",
          "required": true,
          "type": "textarea"
        },
        {
          "key": "staff_name",
          "labelKo": "담당 직원 이름",
          "required": true,
          "type": "text"
        }
      ],
      "translations": {
        "ko": {
          "subject": "[송도 센트럴파크 호텔] 예약 변경 완료 안내",
          "body": "안녕하세요, {{guest_name}} 고객님. 송도 센트럴파크 호텔입니다.\n\n요청하신 예약 변경이 완료되었습니다.\n\n예약번호: {{reservation_no}}\n체크인: {{check_in}}\n체크아웃: {{check_out}}\n객실 타입: {{room_type}}\n요금 및 기타 변경 사항: {{change_details}}\n\n변경된 내용을 확인해 주시기 바랍니다.\n\n감사합니다.\n\n송도 센트럴파크 호텔 프론트 직원 {{staff_name}} 드림."
        },
        "en": {
          "subject": "[THE CENTRAL PARK HOTEL SONGDO] Reservation Change Confirmation",
          "body": "Dear {{guest_name}},\n\nWarm greetings from THE CENTRAL PARK HOTEL SONGDO!\n\nWe are pleased to confirm that your reservation has been updated as requested.\n\nReservation number: {{reservation_no}}\nCheck-in date: {{check_in}}\nCheck-out date: {{check_out}}\nRoom type: {{room_type}}\nRate and other changes: {{change_details}}\n\nPlease review the updated details.\n\nBest regards,\n\nTHE CENTRAL PARK HOTEL SONGDO\nFront Desk Staff {{staff_name}}"
        },
        "zh-CN": {
          "subject": "[松岛中央公园酒店] 预订变更确认",
          "body": "尊敬的{{guest_name}}：\n\n您好！这里是松岛中央公园酒店。\n\n您申请的预订变更已完成，更新后的信息如下：\n\n预订编号：{{reservation_no}}\n入住日期：{{check_in}}\n退房日期：{{check_out}}\n房型：{{room_type}}\n房价及其他变更：{{change_details}}\n\n烦请核对更新后的信息。\n\n此致\n敬礼！\n\n松岛中央公园酒店\n前台工作人员 {{staff_name}}"
        }
      },
      "staffChecklistKo": "실제 변경 완료 건에만 사용; OTA 변경 권한 및 차액 확인",
      "searchKeywords": [
        "예약변경",
        "amendment",
        "预订变更"
      ]
    },
    {
      "id": "cancellation_refund",
      "categoryKo": "예약",
      "titleKo": "예약 취소 및 환불 안내",
      "fields": [
        {
          "key": "guest_name",
          "labelKo": "고객 이름",
          "required": true,
          "type": "text"
        },
        {
          "key": "reservation_no",
          "labelKo": "예약번호",
          "required": true,
          "type": "text"
        },
        {
          "key": "cancellation_status",
          "labelKo": "취소 처리 상태",
          "required": true,
          "type": "text"
        },
        {
          "key": "refund_details",
          "labelKo": "환불 금액 및 처리 상태",
          "required": true,
          "type": "textarea"
        },
        {
          "key": "staff_name",
          "labelKo": "담당 직원 이름",
          "required": true,
          "type": "text"
        }
      ],
      "translations": {
        "ko": {
          "subject": "[송도 센트럴파크 호텔] 예약 취소 및 환불 안내",
          "body": "안녕하세요, {{guest_name}} 고객님. 송도 센트럴파크 호텔입니다.\n\n예약 취소 및 환불 요청에 대해 아래와 같이 안내드립니다.\n\n예약번호: {{reservation_no}}\n취소 처리 상태: {{cancellation_status}}\n환불 금액 및 처리 상태: {{refund_details}}\n\n취소·환불 규정은 예약 조건 및 예약 채널에 따라 다르며, 환불 승인 후 실제 환불 소요 기간은 결제수단 및 결제기관에 따라 달라질 수 있습니다.\n\n감사합니다.\n\n송도 센트럴파크 호텔 프론트 직원 {{staff_name}} 드림."
        },
        "en": {
          "subject": "[THE CENTRAL PARK HOTEL SONGDO] Reservation Cancellation and Refund",
          "body": "Dear {{guest_name}},\n\nWarm greetings from THE CENTRAL PARK HOTEL SONGDO!\n\nPlease find an update on your cancellation and refund request below.\n\nReservation number: {{reservation_no}}\nCancellation status: {{cancellation_status}}\nRefund amount and status: {{refund_details}}\n\nCancellation and refund terms depend on your booking conditions and channel. If approved, refund processing times may vary by payment method and provider.\n\nBest regards,\n\nTHE CENTRAL PARK HOTEL SONGDO\nFront Desk Staff {{staff_name}}"
        },
        "zh-CN": {
          "subject": "[松岛中央公园酒店] 预订取消及退款说明",
          "body": "尊敬的{{guest_name}}：\n\n您好！这里是松岛中央公园酒店。\n\n您的预订取消及退款申请进度如下：\n\n预订编号：{{reservation_no}}\n取消处理状态：{{cancellation_status}}\n退款金额及处理状态：{{refund_details}}\n\n取消及退款规则因预订条件和渠道而异。退款获批后，实际到账时间可能因支付方式及支付机构而有所不同。\n\n此致\n敬礼！\n\n松岛中央公园酒店\n前台工作人员 {{staff_name}}"
        }
      },
      "staffChecklistKo": "취소 승인 여부, 환불 금액, OTA 처리 주체 및 규정 확인; 환불일 임의 확약 금지",
      "searchKeywords": [
        "예약취소",
        "환불",
        "cancellation",
        "refund",
        "取消",
        "退款"
      ]
    },
    {
      "id": "early_check_in",
      "categoryKo": "객실",
      "titleKo": "얼리 체크인 안내",
      "fields": [
        {
          "key": "guest_name",
          "labelKo": "고객 이름",
          "required": true,
          "type": "text"
        },
        {
          "key": "requested_time",
          "labelKo": "희망 시간",
          "required": true,
          "type": "text"
        },
        {
          "key": "estimated_fee",
          "labelKo": "예상 추가 요금",
          "required": true,
          "type": "text"
        },
        {
          "key": "staff_name",
          "labelKo": "담당 직원 이름",
          "required": true,
          "type": "text"
        }
      ],
      "translations": {
        "ko": {
          "subject": "[송도 센트럴파크 호텔] 얼리 체크인 안내",
          "body": "안녕하세요, {{guest_name}} 고객님. 송도 센트럴파크 호텔입니다.\n\n정규 체크인 시간은 오후 3시입니다. 얼리 체크인은 당일 객실 상황에 따라 가능하며, 다음과 같이 추가 요금이 부과됩니다.\n\n오전 9시부터 오후 3시 이전: 시간당 11,000원\n오전 9시 이전: 1박 요금\n\n희망 체크인 시간: {{requested_time}}\n예상 추가 요금: {{estimated_fee}}\n\n가능 여부와 최종 요금은 객실 상황 및 적용 기준 확인 후 안내드립니다.\n\n감사합니다.\n\n송도 센트럴파크 호텔 프론트 직원 {{staff_name}} 드림."
        },
        "en": {
          "subject": "[THE CENTRAL PARK HOTEL SONGDO] Early Check-in",
          "body": "Dear {{guest_name}},\n\nWarm greetings from THE CENTRAL PARK HOTEL SONGDO!\n\nOur standard check-in time is 3:00 PM. Early check-in is subject to room availability on the day of arrival, with the following charges:\n\nFrom 9:00 AM until 3:00 PM: KRW 11,000 per hour\nBefore 9:00 AM: a charge equivalent to one night’s stay\n\nRequested check-in time: {{requested_time}}\nEstimated additional charge: {{estimated_fee}}\n\nAvailability and the final charge are subject to confirmation.\n\nBest regards,\n\nTHE CENTRAL PARK HOTEL SONGDO\nFront Desk Staff {{staff_name}}"
        },
        "zh-CN": {
          "subject": "[松岛中央公园酒店] 提前入住说明",
          "body": "尊敬的{{guest_name}}：\n\n您好！这里是松岛中央公园酒店。\n\n酒店标准入住时间为下午3点。提前入住视抵达当天的客房情况而定，额外收费如下：\n\n上午9点至下午3点前：每小时11,000韩元\n上午9点前：相当于一晚住宿的费用\n\n希望入住时间：{{requested_time}}\n预计额外费用：{{estimated_fee}}\n\n能否提前入住及最终费用以确认为准。\n\n此致\n敬礼！\n\n松岛中央公园酒店\n前台工作人员 {{staff_name}}"
        }
      },
      "staffChecklistKo": "정책 최신 여부·객실 상황·희망시간·요금 확인; 09시 이전은 시간당 요금 계산 금지; 분 단위 과금 규칙은 별도 확인; 15시 이후에는 일반 체크인 안내 사용",
      "searchKeywords": [
        "얼리체크인",
        "조기입실",
        "early",
        "check-in",
        "提前入住"
      ]
    },
    {
      "id": "late_check_out",
      "categoryKo": "객실",
      "titleKo": "레이트 체크아웃 안내",
      "fields": [
        {
          "key": "guest_name",
          "labelKo": "고객 이름",
          "required": true,
          "type": "text"
        },
        {
          "key": "standard_time",
          "labelKo": "정규 시간",
          "required": true,
          "type": "text"
        },
        {
          "key": "requested_time",
          "labelKo": "희망 시간",
          "required": true,
          "type": "text"
        },
        {
          "key": "availability",
          "labelKo": "가능 여부 및 처리 상태",
          "required": true,
          "type": "text"
        },
        {
          "key": "fee",
          "labelKo": "추가 요금",
          "required": true,
          "type": "text"
        },
        {
          "key": "staff_name",
          "labelKo": "담당 직원 이름",
          "required": true,
          "type": "text"
        }
      ],
      "translations": {
        "ko": {
          "subject": "[송도 센트럴파크 호텔] 레이트 체크아웃 안내",
          "body": "안녕하세요, {{guest_name}} 고객님. 송도 센트럴파크 호텔입니다.\n\n요청하신 레이트 체크아웃에 대해 안내드립니다.\n\n정규 체크아웃 시간: {{standard_time}}\n희망 체크아웃 시간: {{requested_time}}\n승인 상태: {{availability}}\n추가 요금: {{fee}}\n\n레이트 체크아웃은 객실 상황에 따라 제한될 수 있습니다. 위 승인 상태를 확인해 주시기 바랍니다.\n\n감사합니다.\n\n송도 센트럴파크 호텔 프론트 직원 {{staff_name}} 드림."
        },
        "en": {
          "subject": "[THE CENTRAL PARK HOTEL SONGDO] Late Check-out",
          "body": "Dear {{guest_name}},\n\nWarm greetings from THE CENTRAL PARK HOTEL SONGDO!\n\nPlease find the details of your late check-out request below.\n\nStandard check-out time: {{standard_time}}\nRequested check-out time: {{requested_time}}\nRequest status: {{availability}}\nAdditional charge: {{fee}}\n\nLate check-out is subject to room availability. Please refer to the request status above.\n\nBest regards,\n\nTHE CENTRAL PARK HOTEL SONGDO\nFront Desk Staff {{staff_name}}"
        },
        "zh-CN": {
          "subject": "[松岛中央公园酒店] 延迟退房说明",
          "body": "尊敬的{{guest_name}}：\n\n您好！这里是松岛中央公园酒店。\n\n您的延迟退房申请情况如下：\n\n标准退房时间：{{standard_time}}\n希望退房时间：{{requested_time}}\n申请处理状态：{{availability}}\n额外费用：{{fee}}\n\n延迟退房视客房情况而定，请以上述申请处理状态为准。\n\n此致\n敬礼！\n\n松岛中央公园酒店\n前台工作人员 {{staff_name}}"
        }
      },
      "staffChecklistKo": "정규 체크아웃 시간, 객실 상황, 승인 상태 및 실제 요금 확인; 승인·미승인·확인 중을 명확히 입력, 확정되지 않은 금액은 예상/확인 중으로 표기",
      "searchKeywords": [
        "레이트체크아웃",
        "늦은퇴실",
        "late",
        "check-out",
        "延迟退房"
      ]
    },
    {
      "id": "room_change",
      "categoryKo": "객실",
      "titleKo": "객실 타입 변경 및 업그레이드",
      "fields": [
        {
          "key": "guest_name",
          "labelKo": "고객 이름",
          "required": true,
          "type": "text"
        },
        {
          "key": "original_room",
          "labelKo": "기존 객실 타입",
          "required": true,
          "type": "text"
        },
        {
          "key": "new_room",
          "labelKo": "변경 희망 객실 타입",
          "required": true,
          "type": "text"
        },
        {
          "key": "availability",
          "labelKo": "가능 여부 및 처리 상태",
          "required": true,
          "type": "text"
        },
        {
          "key": "fee",
          "labelKo": "추가 요금",
          "required": true,
          "type": "text"
        },
        {
          "key": "staff_name",
          "labelKo": "담당 직원 이름",
          "required": true,
          "type": "text"
        }
      ],
      "translations": {
        "ko": {
          "subject": "[송도 센트럴파크 호텔] 객실 타입 변경 및 업그레이드 안내",
          "body": "안녕하세요, {{guest_name}} 고객님. 송도 센트럴파크 호텔입니다.\n\n요청하신 객실 변경 또는 업그레이드에 대해 안내드립니다.\n\n기존 객실 타입: {{original_room}}\n희망 객실 타입: {{new_room}}\n승인 상태: {{availability}}\n추가 요금: {{fee}}\n\n객실 변경은 공실 및 예약 조건에 따라 제한될 수 있습니다. 위 승인 상태를 확인해 주시기 바랍니다.\n\n감사합니다.\n\n송도 센트럴파크 호텔 프론트 직원 {{staff_name}} 드림."
        },
        "en": {
          "subject": "[THE CENTRAL PARK HOTEL SONGDO] Room Change or Upgrade Request",
          "body": "Dear {{guest_name}},\n\nWarm greetings from THE CENTRAL PARK HOTEL SONGDO!\n\nPlease find the details of your room change or upgrade request below.\n\nOriginal room type: {{original_room}}\nRequested room type: {{new_room}}\nRequest status: {{availability}}\nAdditional charge: {{fee}}\n\nRoom changes are subject to availability and booking conditions. Please refer to the request status above.\n\nBest regards,\n\nTHE CENTRAL PARK HOTEL SONGDO\nFront Desk Staff {{staff_name}}"
        },
        "zh-CN": {
          "subject": "[松岛中央公园酒店] 房型变更或升级说明",
          "body": "尊敬的{{guest_name}}：\n\n您好！这里是松岛中央公园酒店。\n\n您的房型变更或升级申请情况如下：\n\n原房型：{{original_room}}\n希望变更的房型：{{new_room}}\n申请处理状态：{{availability}}\n额外费用：{{fee}}\n\n房型变更视空房情况及预订条件而定，请以上述申请处理状态为准。\n\n此致\n敬礼！\n\n松岛中央公园酒店\n前台工作人员 {{staff_name}}"
        }
      },
      "staffChecklistKo": "객실 타입·공실·차액·변경 승인 확인; 업그레이드 무료 제공 임의 약속 금지; 승인·미승인·확인 중을 명확히 입력, 확정되지 않은 금액은 예상/확인 중으로 표기",
      "searchKeywords": [
        "객실변경",
        "업그레이드",
        "upgrade",
        "房型变更",
        "升级"
      ]
    },
    {
      "id": "request_received",
      "categoryKo": "객실",
      "titleKo": "고객 요청사항 접수",
      "fields": [
        {
          "key": "guest_name",
          "labelKo": "고객 이름",
          "required": true,
          "type": "text"
        },
        {
          "key": "request_details",
          "labelKo": "고객 요청사항",
          "required": true,
          "type": "textarea"
        },
        {
          "key": "staff_name",
          "labelKo": "담당 직원 이름",
          "required": true,
          "type": "text"
        }
      ],
      "translations": {
        "ko": {
          "subject": "[송도 센트럴파크 호텔] 요청사항 접수 안내",
          "body": "안녕하세요, {{guest_name}} 고객님. 송도 센트럴파크 호텔입니다.\n\n고객님의 요청사항을 접수하였습니다.\n\n요청사항: {{request_details}}\n\n객실 및 운영 상황에 따라 가능한 범위에서 최대한 도와드리겠습니다. 다만, 요청사항은 확정되지 않은 점 양해 부탁드립니다.\n\n감사합니다.\n\n송도 센트럴파크 호텔 프론트 직원 {{staff_name}} 드림."
        },
        "en": {
          "subject": "[THE CENTRAL PARK HOTEL SONGDO] Your Request Has Been Noted",
          "body": "Dear {{guest_name}},\n\nWarm greetings from THE CENTRAL PARK HOTEL SONGDO!\n\nThank you for your request. We have noted the following:\n\nRequest: {{request_details}}\n\nWe will do our best to accommodate your request, subject to availability and operational conditions. Please note that it is not yet confirmed.\n\nBest regards,\n\nTHE CENTRAL PARK HOTEL SONGDO\nFront Desk Staff {{staff_name}}"
        },
        "zh-CN": {
          "subject": "[松岛中央公园酒店] 您的需求已记录",
          "body": "尊敬的{{guest_name}}：\n\n您好！这里是松岛中央公园酒店。\n\n感谢您告知我们您的需求。我们已记录以下事项：\n\n需求内容：{{request_details}}\n\n我们将根据客房及酒店运营情况尽力为您安排，但目前尚未确认，敬请谅解。\n\n此致\n敬礼！\n\n松岛中央公园酒店\n前台工作人员 {{staff_name}}"
        }
      },
      "staffChecklistKo": "실제 요청사항 기록 여부 확인; 보장 표현 금지",
      "searchKeywords": [
        "요청",
        "접수",
        "request",
        "acknowledgment",
        "需求受理"
      ]
    },
    {
      "id": "request_unavailable",
      "categoryKo": "객실",
      "titleKo": "고객 요청사항 수용 불가",
      "fields": [
        {
          "key": "guest_name",
          "labelKo": "고객 이름",
          "required": true,
          "type": "text"
        },
        {
          "key": "request_details",
          "labelKo": "고객 요청사항",
          "required": true,
          "type": "textarea"
        },
        {
          "key": "reason",
          "labelKo": "수용 불가 사유",
          "required": true,
          "type": "textarea"
        },
        {
          "key": "alternative",
          "labelKo": "대체 안내",
          "required": true,
          "type": "textarea"
        },
        {
          "key": "staff_name",
          "labelKo": "담당 직원 이름",
          "required": true,
          "type": "text"
        }
      ],
      "translations": {
        "ko": {
          "subject": "[송도 센트럴파크 호텔] 요청사항 관련 안내",
          "body": "안녕하세요, {{guest_name}} 고객님. 송도 센트럴파크 호텔입니다.\n\n죄송합니다만, 아래와 같은 사유로 요청사항을 제공해 드리기 어렵습니다.\n\n요청사항: {{request_details}}\n사유: {{reason}}\n대체 안내: {{alternative}}\n\n고객님의 양해를 부탁드립니다.\n\n감사합니다.\n\n송도 센트럴파크 호텔 프론트 직원 {{staff_name}} 드림."
        },
        "en": {
          "subject": "[THE CENTRAL PARK HOTEL SONGDO] Regarding Your Request",
          "body": "Dear {{guest_name}},\n\nWarm greetings from THE CENTRAL PARK HOTEL SONGDO!\n\nWe are sorry that we are unable to accommodate your request for the reason below.\n\nRequest: {{request_details}}\nReason: {{reason}}\nAlternative option: {{alternative}}\n\nThank you for your understanding.\n\nBest regards,\n\nTHE CENTRAL PARK HOTEL SONGDO\nFront Desk Staff {{staff_name}}"
        },
        "zh-CN": {
          "subject": "[松岛中央公园酒店] 关于您所提需求的说明",
          "body": "尊敬的{{guest_name}}：\n\n您好！这里是松岛中央公园酒店。\n\n很抱歉，因以下原因，我们无法满足您的需求。\n\n需求内容：{{request_details}}\n原因：{{reason}}\n替代方案：{{alternative}}\n\n敬请谅解。\n\n此致\n敬礼！\n\n松岛中央公园酒店\n前台工作人员 {{staff_name}}"
        }
      },
      "staffChecklistKo": "사유 및 대안 확인; 대안이 없다면 그 사실을 명시",
      "searchKeywords": [
        "요청",
        "불가",
        "거절",
        "unable",
        "to",
        "accommodate",
        "无法安排"
      ]
    },
    {
      "id": "invoice",
      "categoryKo": "결제 및 서류",
      "titleKo": "인보이스 발송",
      "fields": [
        {
          "key": "guest_name",
          "labelKo": "고객 이름",
          "required": true,
          "type": "text"
        },
        {
          "key": "staff_name",
          "labelKo": "담당 직원 이름",
          "required": true,
          "type": "text"
        }
      ],
      "translations": {
        "ko": {
          "subject": "[송도 센트럴파크 호텔] 인보이스 발송 안내",
          "body": "안녕하세요, {{guest_name}} 고객님. 송도 센트럴파크 호텔입니다.\n\n보내주신 메일에 감사드립니다.\n\n요청하신 인보이스를 첨부하여 보내드리오니 확인 부탁드립니다.\n\n추가 문의 사항이나 도움이 필요하신 경우 언제든지 연락해 주시기 바랍니다.\n\n감사합니다.\n\n송도 센트럴파크 호텔 프론트 직원 {{staff_name}} 드림."
        },
        "en": {
          "subject": "[THE CENTRAL PARK HOTEL SONGDO] Your Requested Invoice",
          "body": "Dear {{guest_name}},\n\nWarm greetings from THE CENTRAL PARK HOTEL SONGDO!\n\nThank you for your email.\n\nAs requested, please find attached the invoice for your reference.\n\nShould you have any questions or require further assistance, please feel free to contact us.\n\nBest regards,\n\nTHE CENTRAL PARK HOTEL SONGDO\nFront Desk Staff {{staff_name}}"
        },
        "zh-CN": {
          "subject": "[松岛中央公园酒店] 酒店账单发送通知",
          "body": "尊敬的{{guest_name}}：\n\n您好！这里是松岛中央公园酒店。\n\n感谢您的来信。\n\n根据您的要求，随信附上酒店账单（Invoice），请查收。\n\n如有任何疑问或需要进一步协助，请随时与我们联系。\n\n此致\n敬礼！\n\n松岛中央公园酒店\n前台工作人员 {{staff_name}}"
        }
      },
      "staffChecklistKo": "수신자·첨부파일·고객명·투숙일·금액 확인; 세금계산서/중국식 세무发票로 오인되지 않도록 실제 문서 성격 확인; 청구서/거래명세서 등 실제 첨부 문서와 일치 여부 확인",
      "searchKeywords": [
        "인보이스",
        "invoice",
        "숙박내역서",
        "账单"
      ]
    },
    {
      "id": "receipt",
      "categoryKo": "결제 및 서류",
      "titleKo": "영수증 발송",
      "fields": [
        {
          "key": "guest_name",
          "labelKo": "고객 이름",
          "required": true,
          "type": "text"
        },
        {
          "key": "staff_name",
          "labelKo": "담당 직원 이름",
          "required": true,
          "type": "text"
        }
      ],
      "translations": {
        "ko": {
          "subject": "[송도 센트럴파크 호텔] 영수증 발송 안내",
          "body": "안녕하세요, {{guest_name}} 고객님. 송도 센트럴파크 호텔입니다.\n\n요청하신 결제 영수증을 첨부하여 보내드립니다.\n\n추가 문의사항이 있으시면 언제든지 연락해 주시기 바랍니다.\n\n감사합니다.\n\n송도 센트럴파크 호텔 프론트 직원 {{staff_name}} 드림."
        },
        "en": {
          "subject": "[THE CENTRAL PARK HOTEL SONGDO] Your Requested Receipt",
          "body": "Dear {{guest_name}},\n\nWarm greetings from THE CENTRAL PARK HOTEL SONGDO!\n\nAs requested, please find your payment receipt attached.\n\nShould you have any questions, please feel free to contact us.\n\nBest regards,\n\nTHE CENTRAL PARK HOTEL SONGDO\nFront Desk Staff {{staff_name}}"
        },
        "zh-CN": {
          "subject": "[松岛中央公园酒店] 付款收据",
          "body": "尊敬的{{guest_name}}：\n\n您好！这里是松岛中央公园酒店。\n\n随信附上您所需的付款收据，请查收。\n\n如有任何疑问，请随时与我们联系。\n\n此致\n敬礼！\n\n松岛中央公园酒店\n前台工作人员 {{staff_name}}"
        }
      },
      "staffChecklistKo": "호텔 발급 가능 여부, 실제 결제 영수증, 수신자 및 카드정보 마스킹 확인",
      "searchKeywords": [
        "영수증",
        "receipt",
        "收据"
      ]
    },
    {
      "id": "payment_charge",
      "categoryKo": "결제 및 서류",
      "titleKo": "결제 및 추가 요금 안내",
      "fields": [
        {
          "key": "guest_name",
          "labelKo": "고객 이름",
          "required": true,
          "type": "text"
        },
        {
          "key": "charge_item",
          "labelKo": "요금 항목",
          "required": true,
          "type": "text"
        },
        {
          "key": "amount",
          "labelKo": "금액 및 통화",
          "required": true,
          "type": "text"
        },
        {
          "key": "payment_status",
          "labelKo": "결제 상태",
          "required": true,
          "type": "text"
        },
        {
          "key": "payment_instruction",
          "labelKo": "결제 관련 안내",
          "required": true,
          "type": "textarea"
        },
        {
          "key": "staff_name",
          "labelKo": "담당 직원 이름",
          "required": true,
          "type": "text"
        }
      ],
      "translations": {
        "ko": {
          "subject": "[송도 센트럴파크 호텔] 결제 및 추가 요금 안내",
          "body": "안녕하세요, {{guest_name}} 고객님. 송도 센트럴파크 호텔입니다.\n\n예약 또는 투숙과 관련된 요금을 아래와 같이 안내드립니다.\n\n요금 항목: {{charge_item}}\n금액: {{amount}}\n결제 상태: {{payment_status}}\n결제 안내: {{payment_instruction}}\n\n고객님의 정보 보호를 위해 카드번호 전체 및 카드 보안코드 등 민감한 결제정보는 이메일로 보내지 말아 주십시오.\n\n감사합니다.\n\n송도 센트럴파크 호텔 프론트 직원 {{staff_name}} 드림."
        },
        "en": {
          "subject": "[THE CENTRAL PARK HOTEL SONGDO] Payment and Additional Charges",
          "body": "Dear {{guest_name}},\n\nWarm greetings from THE CENTRAL PARK HOTEL SONGDO!\n\nPlease find the payment details for your reservation or stay below.\n\nCharge description: {{charge_item}}\nAmount: {{amount}}\nPayment status: {{payment_status}}\nPayment instructions: {{payment_instruction}}\n\nFor your security, please do not send full card numbers, card security codes or other sensitive payment information by email.\n\nBest regards,\n\nTHE CENTRAL PARK HOTEL SONGDO\nFront Desk Staff {{staff_name}}"
        },
        "zh-CN": {
          "subject": "[松岛中央公园酒店] 付款及额外费用说明",
          "body": "尊敬的{{guest_name}}：\n\n您好！这里是松岛中央公园酒店。\n\n与您的预订或入住相关的费用信息如下：\n\n费用项目：{{charge_item}}\n金额：{{amount}}\n付款状态：{{payment_status}}\n付款说明：{{payment_instruction}}\n\n为保障您的信息安全，请勿通过电子邮件发送完整的银行卡号、银行卡安全码或其他敏感支付信息。\n\n此致\n敬礼！\n\n松岛中央公园酒店\n前台工作人员 {{staff_name}}"
        }
      },
      "staffChecklistKo": "통화와 금액·결제상태·공식 결제 경로 확인; 이메일로 카드 정보 요청 금지",
      "searchKeywords": [
        "결제",
        "추가요금",
        "payment",
        "charge",
        "付款",
        "费用"
      ]
    },
    {
      "id": "lost_found",
      "categoryKo": "분실물",
      "titleKo": "분실물 발견 안내",
      "fields": [
        {
          "key": "guest_name",
          "labelKo": "고객 이름",
          "required": true,
          "type": "text"
        },
        {
          "key": "item",
          "labelKo": "물품",
          "required": true,
          "type": "text"
        },
        {
          "key": "verification_details",
          "labelKo": "소유 확인에 필요한 정보",
          "required": true,
          "type": "textarea"
        },
        {
          "key": "staff_name",
          "labelKo": "담당 직원 이름",
          "required": true,
          "type": "text"
        }
      ],
      "translations": {
        "ko": {
          "subject": "[송도 센트럴파크 호텔] 분실물 발견 관련 안내",
          "body": "안녕하세요, {{guest_name}} 고객님. 송도 센트럴파크 호텔입니다.\n\n문의하신 물품과 일치할 가능성이 있는 물품을 발견하였습니다.\n\n물품: {{item}}\n\n소유 여부 확인을 위해 아래 정보를 회신해 주시기 바랍니다. 확인 후 수령 방법을 안내드리겠습니다.\n\n{{verification_details}}\n\n감사합니다.\n\n송도 센트럴파크 호텔 프론트 직원 {{staff_name}} 드림."
        },
        "en": {
          "subject": "[THE CENTRAL PARK HOTEL SONGDO] Lost Item Update – Possible Match",
          "body": "Dear {{guest_name}},\n\nWarm greetings from THE CENTRAL PARK HOTEL SONGDO!\n\nWe are pleased to let you know that we have found an item that may match your description.\n\nItem: {{item}}\n\nTo verify ownership, could you please provide the following details? Once we have verified ownership, we will let you know how to collect the item.\n\n{{verification_details}}\n\nBest regards,\n\nTHE CENTRAL PARK HOTEL SONGDO\nFront Desk Staff {{staff_name}}"
        },
        "zh-CN": {
          "subject": "[松岛中央公园酒店] 疑似遗失物品通知",
          "body": "尊敬的{{guest_name}}：\n\n您好！这里是松岛中央公园酒店。\n\n我们找到了一件可能与您描述相符的物品。\n\n物品：{{item}}\n\n为核实物品归属，烦请提供以下信息。核实后，我们将告知您领取方式。\n\n{{verification_details}}\n\n此致\n敬礼！\n\n松岛中央公园酒店\n前台工作人员 {{staff_name}}"
        }
      },
      "staffChecklistKo": "소유권 확인 전 고유 특징·사진 과도 공개 금지; 실제 발견 기록 확인; 고객이 알려준 일반 물품명만 기재, 발견 물품의 고유 특징은 공개하지 않음",
      "searchKeywords": [
        "분실물",
        "발견",
        "lost",
        "item",
        "found",
        "遗失物品"
      ]
    },
    {
      "id": "lost_not_found",
      "categoryKo": "분실물",
      "titleKo": "분실물 미발견 안내",
      "fields": [
        {
          "key": "guest_name",
          "labelKo": "고객 이름",
          "required": true,
          "type": "text"
        },
        {
          "key": "item",
          "labelKo": "물품",
          "required": true,
          "type": "text"
        },
        {
          "key": "staff_name",
          "labelKo": "담당 직원 이름",
          "required": true,
          "type": "text"
        }
      ],
      "translations": {
        "ko": {
          "subject": "[송도 센트럴파크 호텔] 분실물 확인 결과 안내",
          "body": "안녕하세요, {{guest_name}} 고객님. 송도 센트럴파크 호텔입니다.\n\n문의하신 물품을 확인하였으나, 안타깝게도 현재까지 찾지 못했습니다.\n\n문의 물품: {{item}}\n\n물품의 특징이나 마지막으로 확인하신 장소 등 추가 정보를 알려 주시면 확인에 도움이 되겠습니다.\n\n감사합니다.\n\n송도 센트럴파크 호텔 프론트 직원 {{staff_name}} 드림."
        },
        "en": {
          "subject": "[THE CENTRAL PARK HOTEL SONGDO] Lost Item Search Update",
          "body": "Dear {{guest_name}},\n\nWarm greetings from THE CENTRAL PARK HOTEL SONGDO!\n\nWe are sorry that we have not been able to locate the item you reported missing.\n\nReported item: {{item}}\n\nIf you have any further details, such as distinguishing features or the last known location, please let us know.\n\nBest regards,\n\nTHE CENTRAL PARK HOTEL SONGDO\nFront Desk Staff {{staff_name}}"
        },
        "zh-CN": {
          "subject": "[松岛中央公园酒店] 遗失物品查询结果",
          "body": "尊敬的{{guest_name}}：\n\n您好！这里是松岛中央公园酒店。\n\n很抱歉，经查找，目前尚未找到您所描述的遗失物品。\n\n查询物品：{{item}}\n\n如您能提供物品特征或最后见到该物品的地点等信息，烦请告知，以便我们进一步查找。\n\n此致\n敬礼！\n\n松岛中央公园酒店\n前台工作人员 {{staff_name}}"
        }
      },
      "staffChecklistKo": "관련 부서 및 분실물 기록 확인; 추후 연락 약속은 실제 후속 연락 담당자 및 절차가 확보된 경우에만 별도 추가",
      "searchKeywords": [
        "분실물",
        "미발견",
        "lost",
        "item",
        "not",
        "found",
        "尚未找到"
      ]
    },
    {
      "id": "lost_shipping",
      "categoryKo": "분실물",
      "titleKo": "분실물 배송 안내",
      "fields": [
        {
          "key": "guest_name",
          "labelKo": "고객 이름",
          "required": true,
          "type": "text"
        },
        {
          "key": "item",
          "labelKo": "물품",
          "required": true,
          "type": "text"
        },
        {
          "key": "shipping_method",
          "labelKo": "배송 가능 여부 및 방법",
          "required": true,
          "type": "textarea"
        },
        {
          "key": "shipping_fee",
          "labelKo": "배송비 및 부담 주체",
          "required": true,
          "type": "textarea"
        },
        {
          "key": "staff_name",
          "labelKo": "담당 직원 이름",
          "required": true,
          "type": "text"
        }
      ],
      "translations": {
        "ko": {
          "subject": "[송도 센트럴파크 호텔] 분실물 배송 안내",
          "body": "안녕하세요, {{guest_name}} 고객님. 송도 센트럴파크 호텔입니다.\n\n요청하신 분실물 배송에 대해 안내드립니다.\n\n물품: {{item}}\n배송 가능 여부 및 방법: {{shipping_method}}\n예상 배송비 및 부담 주체: {{shipping_fee}}\n\n배송이 가능한 경우에만 수령인 성함, 연락처, 배송지 주소 및 우편번호를 회신해 주시기 바랍니다. 비용과 발송 절차는 확인 후 안내드립니다.\n\n감사합니다.\n\n송도 센트럴파크 호텔 프론트 직원 {{staff_name}} 드림."
        },
        "en": {
          "subject": "[THE CENTRAL PARK HOTEL SONGDO] Lost Item Shipping",
          "body": "Dear {{guest_name}},\n\nWarm greetings from THE CENTRAL PARK HOTEL SONGDO!\n\nPlease find the shipping details for your lost item below.\n\nItem: {{item}}\nShipping availability and method: {{shipping_method}}\nEstimated shipping cost and who will cover it: {{shipping_fee}}\n\nIf shipping is available, please provide the recipient’s name, phone number, delivery address and postal code. We will confirm the charges and arrangements before shipping.\n\nBest regards,\n\nTHE CENTRAL PARK HOTEL SONGDO\nFront Desk Staff {{staff_name}}"
        },
        "zh-CN": {
          "subject": "[松岛中央公园酒店] 遗失物品寄送说明",
          "body": "尊敬的{{guest_name}}：\n\n您好！这里是松岛中央公园酒店。\n\n您的遗失物品寄送安排如下：\n\n物品：{{item}}\n是否可寄送及寄送方式：{{shipping_method}}\n预计运费及承担方：{{shipping_fee}}\n\n如确认可以寄送，烦请提供收件人姓名、联系电话、收件地址及邮政编码。寄送前将与您确认费用及相关安排。\n\n此致\n敬礼！\n\n松岛中央公园酒店\n前台工作人员 {{staff_name}}"
        }
      },
      "staffChecklistKo": "소유권·국내/국제 배송 가능 여부·금지 품목·비용 부담·수령정보 확인; 배송 불가 시 개인정보 요청 부분 삭제; 발송 전에 배송 불가 또는 미확정이면 주소 등 개인정보 요청 문단을 삭제하고 상태에 맞게 수정",
      "searchKeywords": [
        "분실물",
        "배송",
        "택배",
        "shipping",
        "寄送"
      ]
    },
    {
      "id": "complaint_apology",
      "categoryKo": "컴플레인",
      "titleKo": "고객 불편에 대한 사과",
      "fields": [
        {
          "key": "guest_name",
          "labelKo": "고객 이름",
          "required": true,
          "type": "text"
        },
        {
          "key": "issue",
          "labelKo": "문의 또는 불편 사항",
          "required": true,
          "type": "text"
        },
        {
          "key": "action_details",
          "labelKo": "확인 사항 및 조치 내용",
          "required": true,
          "type": "textarea"
        },
        {
          "key": "staff_name",
          "labelKo": "담당 직원 이름",
          "required": true,
          "type": "text"
        }
      ],
      "translations": {
        "ko": {
          "subject": "[송도 센트럴파크 호텔] 이용 중 불편에 대한 사과",
          "body": "안녕하세요, {{guest_name}} 고객님. 송도 센트럴파크 호텔입니다.\n\n저희 호텔 이용 중 겪으신 불편에 대해 진심으로 사과드립니다.\n\n문의하신 사항: {{issue}}\n확인 및 조치 내용: {{action_details}}\n\n소중한 의견에 감사드리며, 보다 나은 서비스를 제공할 수 있도록 노력하겠습니다.\n\n감사합니다.\n\n송도 센트럴파크 호텔 프론트 직원 {{staff_name}} 드림."
        },
        "en": {
          "subject": "[THE CENTRAL PARK HOTEL SONGDO] Our Sincere Apologies",
          "body": "Dear {{guest_name}},\n\nWarm greetings from THE CENTRAL PARK HOTEL SONGDO!\n\nWe sincerely apologize for the inconvenience you experienced at our hotel.\n\nConcern raised: {{issue}}\nFindings and actions: {{action_details}}\n\nThank you for sharing your feedback. We will work to improve our service.\n\nBest regards,\n\nTHE CENTRAL PARK HOTEL SONGDO\nFront Desk Staff {{staff_name}}"
        },
        "zh-CN": {
          "subject": "[松岛中央公园酒店] 关于您入住体验的致歉",
          "body": "尊敬的{{guest_name}}：\n\n您好！这里是松岛中央公园酒店。\n\n对于您在本酒店入住期间遇到的不便，我们深表歉意。\n\n您反映的问题：{{issue}}\n核实情况及处理措施：{{action_details}}\n\n感谢您的宝贵意见，我们将努力提升服务质量。\n\n此致\n敬礼！\n\n松岛中央公园酒店\n前台工作人员 {{staff_name}}"
        }
      },
      "staffChecklistKo": "확인된 사실과 승인된 조치만 기재; 보상 또는 책임에 대한 임의 확약 금지",
      "searchKeywords": [
        "컴플레인",
        "불편",
        "사과",
        "complaint",
        "apology",
        "投诉",
        "道歉"
      ]
    },
    {
      "id": "follow_up",
      "categoryKo": "컴플레인",
      "titleKo": "확인 후 재답변 안내",
      "fields": [
        {
          "key": "guest_name",
          "labelKo": "고객 이름",
          "required": true,
          "type": "text"
        },
        {
          "key": "issue",
          "labelKo": "문의 또는 불편 사항",
          "required": true,
          "type": "text"
        },
        {
          "key": "staff_name",
          "labelKo": "담당 직원 이름",
          "required": true,
          "type": "text"
        }
      ],
      "translations": {
        "ko": {
          "subject": "[송도 센트럴파크 호텔] 문의사항 확인 및 후속 안내",
          "body": "안녕하세요, {{guest_name}} 고객님. 송도 센트럴파크 호텔입니다.\n\n고객님께서 전달해 주신 사항을 관련 부서와 확인 중입니다.\n\n확인 내용: {{issue}}\n\n확인이 완료되는 대로 다시 안내드리겠습니다. 기다려 주셔서 감사합니다.\n\n감사합니다.\n\n송도 센트럴파크 호텔 프론트 직원 {{staff_name}} 드림."
        },
        "en": {
          "subject": "[THE CENTRAL PARK HOTEL SONGDO] Update on Your Inquiry",
          "body": "Dear {{guest_name}},\n\nWarm greetings from THE CENTRAL PARK HOTEL SONGDO!\n\nWe are reviewing your inquiry with the relevant team.\n\nMatter under review: {{issue}}\n\nWe will get back to you once our review is complete. Thank you for your patience.\n\nBest regards,\n\nTHE CENTRAL PARK HOTEL SONGDO\nFront Desk Staff {{staff_name}}"
        },
        "zh-CN": {
          "subject": "[松岛中央公园酒店] 关于您咨询事项的进展",
          "body": "尊敬的{{guest_name}}：\n\n您好！这里是松岛中央公园酒店。\n\n我们正在与相关部门核实您反映的事项。\n\n待核实事项：{{issue}}\n\n核实后将再次与您联系。感谢您的耐心等待。\n\n此致\n敬礼！\n\n松岛中央公园酒店\n前台工作人员 {{staff_name}}"
        }
      },
      "staffChecklistKo": "실제로 담당 부서에 전달하고 후속 응대 담당자 지정; 확정된 회신 시각만 안내",
      "searchKeywords": [
        "재답변",
        "확인중",
        "follow-up",
        "核实"
      ]
    },
    {
      "id": "facility_inquiry",
      "categoryKo": "일반",
      "titleKo": "호텔 시설 및 이용 문의",
      "fields": [
        {
          "key": "guest_name",
          "labelKo": "고객 이름",
          "required": true,
          "type": "text"
        },
        {
          "key": "facility",
          "labelKo": "시설 또는 서비스",
          "required": true,
          "type": "text"
        },
        {
          "key": "facility_details",
          "labelKo": "시설 상세 안내",
          "required": true,
          "type": "textarea"
        },
        {
          "key": "staff_name",
          "labelKo": "담당 직원 이름",
          "required": true,
          "type": "text"
        }
      ],
      "translations": {
        "ko": {
          "subject": "[송도 센트럴파크 호텔] 호텔 시설 및 이용 안내",
          "body": "안녕하세요, {{guest_name}} 고객님. 송도 센트럴파크 호텔입니다.\n\n문의하신 호텔 시설 및 이용 정보를 안내드립니다.\n\n시설 또는 서비스: {{facility}}\n이용 안내: {{facility_details}}\n\n운영시간 및 이용 조건은 호텔 사정에 따라 변경될 수 있습니다. 추가 문의사항이 있으시면 연락해 주시기 바랍니다.\n\n감사합니다.\n\n송도 센트럴파크 호텔 프론트 직원 {{staff_name}} 드림."
        },
        "en": {
          "subject": "[THE CENTRAL PARK HOTEL SONGDO] Hotel Facilities and Services",
          "body": "Dear {{guest_name}},\n\nWarm greetings from THE CENTRAL PARK HOTEL SONGDO!\n\nThank you for your inquiry. Please find the requested information below.\n\nFacility or service: {{facility}}\nDetails: {{facility_details}}\n\nOperating hours and service conditions are subject to change. Please feel free to contact us if you have any further questions.\n\nBest regards,\n\nTHE CENTRAL PARK HOTEL SONGDO\nFront Desk Staff {{staff_name}}"
        },
        "zh-CN": {
          "subject": "[松岛中央公园酒店] 酒店设施及服务说明",
          "body": "尊敬的{{guest_name}}：\n\n您好！这里是松岛中央公园酒店。\n\n感谢您的咨询。相关设施及服务信息如下：\n\n设施或服务：{{facility}}\n使用说明：{{facility_details}}\n\n开放时间及使用条件可能有所调整。如有其他疑问，请随时与我们联系。\n\n此致\n敬礼！\n\n松岛中央公园酒店\n前台工作人员 {{staff_name}}"
        }
      },
      "staffChecklistKo": "시설 운영시간·요금·위치·이용 제한 최신 정책 확인",
      "searchKeywords": [
        "시설",
        "이용",
        "안내",
        "facilities",
        "services",
        "设施"
      ]
    },
    {
      "id": "inquiry_acknowledgment",
      "categoryKo": "일반",
      "titleKo": "이메일 수신 및 확인 중 안내",
      "fields": [
        {
          "key": "guest_name",
          "labelKo": "고객 이름",
          "required": true,
          "type": "text"
        },
        {
          "key": "staff_name",
          "labelKo": "담당 직원 이름",
          "required": true,
          "type": "text"
        }
      ],
      "translations": {
        "ko": {
          "subject": "[송도 센트럴파크 호텔] 문의사항 접수 안내",
          "body": "안녕하세요, {{guest_name}} 고객님. 송도 센트럴파크 호텔입니다.\n\n먼저 저희 호텔로 문의해 주셔서 감사합니다.\n\n보내주신 메일을 잘 받았으며, 요청하신 내용을 확인하고 있습니다.\n\n확인 후 빠른 시일 내에 회신드리겠습니다.\n\n감사합니다.\n\n송도 센트럴파크 호텔 프론트 직원 {{staff_name}} 드림."
        },
        "en": {
          "subject": "[THE CENTRAL PARK HOTEL SONGDO] Acknowledgment of Your Inquiry",
          "body": "Dear {{guest_name}},\n\nWarm greetings from THE CENTRAL PARK HOTEL SONGDO!\n\nThank you for your email. We have received your inquiry and are currently reviewing your request.\n\nWe will get back to you as soon as possible.\n\nThank you for your patience.\n\nBest regards,\n\nTHE CENTRAL PARK HOTEL SONGDO\nFront Desk Staff {{staff_name}}"
        },
        "zh-CN": {
          "subject": "[松岛中央公园酒店] 咨询受理通知",
          "body": "尊敬的{{guest_name}}：\n\n您好！这里是松岛中央公园酒店。\n\n感谢您的来信。\n\n我们已收到您的咨询，目前正在核实相关内容，并将尽快回复您。\n\n感谢您的耐心等待。\n\n此致\n敬礼！\n\n松岛中央公园酒店\n前台工作人员 {{staff_name}}"
        }
      },
      "staffChecklistKo": "문의 접수 및 후속 회신 담당 확인",
      "searchKeywords": [
        "메일 수신",
        "이메일 수신",
        "문의 접수",
        "확인 중",
        "수신 확인",
        "메일 확인",
        "회신 예정",
        "inquiry acknowledgment",
        "email received",
        "under review",
        "咨询受理",
        "已收到邮件",
        "正在核实"
      ]
    },
    {
      "id": "general",
      "categoryKo": "일반",
      "titleKo": "기본 이메일 자유 양식",
      "fields": [
        {
          "key": "guest_name",
          "labelKo": "고객 이름",
          "required": true,
          "type": "text"
        },
        {
          "key": "main_message",
          "labelKo": "자유 작성 본문",
          "required": true,
          "type": "textarea"
        },
        {
          "key": "staff_name",
          "labelKo": "담당 직원 이름",
          "required": true,
          "type": "text"
        }
      ],
      "translations": {
        "ko": {
          "subject": "[송도 센트럴파크 호텔] 문의사항 안내",
          "body": "안녕하세요, {{guest_name}} 고객님. 송도 센트럴파크 호텔입니다.\n\n{{main_message}}\n\n추가 문의사항이 있으시면 언제든지 연락해 주시기 바랍니다.\n\n감사합니다.\n\n송도 센트럴파크 호텔 프론트 직원 {{staff_name}} 드림."
        },
        "en": {
          "subject": "[THE CENTRAL PARK HOTEL SONGDO] Regarding Your Inquiry",
          "body": "Dear {{guest_name}},\n\nWarm greetings from THE CENTRAL PARK HOTEL SONGDO!\n\n{{main_message}}\n\nShould you have any further questions, please feel free to contact us.\n\nBest regards,\n\nTHE CENTRAL PARK HOTEL SONGDO\nFront Desk Staff {{staff_name}}"
        },
        "zh-CN": {
          "subject": "[松岛中央公园酒店] 关于您的咨询",
          "body": "尊敬的{{guest_name}}：\n\n您好！这里是松岛中央公园酒店。\n\n{{main_message}}\n\n如有其他疑问，请随时与我们联系。\n\n此致\n敬礼！\n\n松岛中央公园酒店\n前台工作人员 {{staff_name}}"
        }
      },
      "staffChecklistKo": "제목·본문·수신자·특이사항·첨부파일 여부 최종 확인; 자유 양식 본문에 인사 및 맺음말 중복 여부 확인",
      "searchKeywords": [
        "기본",
        "이메일",
        "자유",
        "양식",
        "email",
        "邮件"
      ]
    }
  ]
}
