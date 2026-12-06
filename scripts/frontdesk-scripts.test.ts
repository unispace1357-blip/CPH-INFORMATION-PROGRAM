import assert from 'node:assert/strict'
import test from 'node:test'
import raw from '../src/data/frontdesk-scripts.json' with { type: 'json' }
import schema from '../src/data/frontdesk-scripts.schema.json' with { type: 'json' }
import originalHotel from '../src/data/hotel.json' with { type: 'json' }
import amendments from '../docs/reference/step2-operational-amendments.json' with { type: 'json' }
import originalFacilities from '../src/data/facilities.json' with { type: 'json' }
import { parseFrontdeskScriptDataset } from '../src/data/validateFrontdeskScriptDataset.ts'
import { applyOperationalScripts, applyRoomClimateScripts, frontdeskScriptDataset } from '../src/data/frontdeskScriptDataset.ts'
import { FRONTDESK_SCRIPT_CATEGORIES, FRONTDESK_SOURCE_SECTIONS } from '../src/types/frontdeskScript.ts'
import { searchFrontdeskScripts } from '../src/services/frontdeskScriptSearch.ts'
import { loadFrontdeskScripts } from '../src/services/loadFrontdeskScripts.ts'

const fresh = () => structuredClone(raw)
const expectedCounts = [5, 5, 9, 8, 4, 2]

test('front desk V1.1 contains 33 ordered bilingual scripts and no unreviewed approvals', () => {
  const data = parseFrontdeskScriptDataset(fresh())
  assert.equal(data.schemaVersion, 1)
  assert.equal(data.dataStatus, 'demo')
  assert.equal(data.scripts.length, 33)
  assert.deepEqual(applyOperationalScripts(applyRoomClimateScripts(data)), frontdeskScriptDataset)
  assert.deepEqual(
    FRONTDESK_SCRIPT_CATEGORIES.map(category => data.scripts.filter(script => script.category === category).length),
    expectedCounts,
  )
  assert.deepEqual(schema.definitions.script.properties.category.enum, FRONTDESK_SCRIPT_CATEGORIES)
  assert.deepEqual(
    schema.definitions.script.properties.sourceSection.enum.filter((value): value is string => value !== null),
    FRONTDESK_SOURCE_SECTIONS,
  )
  assert.equal(new Set(data.scripts.map(script => script.id)).size, 33)
  for (const script of data.scripts) {
    assert.equal(script.reviewStatus, 'draft', script.id)
    assert.equal(script.lastVerifiedAt, null, script.id)
    assert.ok(script.title.trim())
    assert.ok(script.keywords.length)
    for (const text of [script.question, script.quickAnswer, ...(script.details ? [script.details] : [])]) {
      assert.deepEqual(Object.keys(text), ['en', 'ko'])
      assert.ok(text.en.trim(), script.id)
      assert.ok(text.ko.trim(), script.id)
    }
    assert.ok(script.staffChecks.every(item => item.trim()), script.id)
  }
  assert.deepEqual(
    data.scripts.filter(script => !script.details).map(script => script.id),
    ['breakfast-adult-price', 'microwave-location', 'vehicle-registration', 'hotel-phone'],
  )
})

test('user-provided smoking area is distinctly sourced; existing hotel and facilities copy is unchanged', () => {
  const data = parseFrontdeskScriptDataset(raw)
  const smoking = data.scripts.find(script => script.id === 'smoking-area')!
  assert.equal(smoking.category, 'hotel-policy')
  assert.equal(smoking.sourceType, 'user-provided')
  assert.equal(smoking.sourceSection, null)
  assert.match(smoking.quickAnswer.en, /outside.*left of the main entrance/i)
  assert.match(smoking.details!.en, /silver ashtray bin/)
  assert.match(smoking.details!.ko, /은색 재떨이 통/)
  assert.deepEqual(data.scripts.filter(script => script.sourceType === 'user-provided').map(script => script.id), ['smoking-area', 'smoke-ventilation-window', 'food-delivery', 'delivery-driver-access', 'airport-limousine-6777'])
  for (const script of data.scripts.filter(item => item.sourceType === 'hotel-data')) {
    assert.ok(script.sourceSection)
    assert.ok(Object.hasOwn(originalHotel.translations.ko, script.sourceSection), script.id)
    assert.ok(originalHotel.translations.ko[script.sourceSection!].trim(), script.id)
  }
  assert.equal(originalHotel.dataStatus, 'demo')
  assert.equal(originalHotel.checkInTime, '15:00')
  assert.equal(originalHotel.checkOutTime, '12:00')
  assert.equal(originalFacilities.facilities.length, 27)
})

test('critical operational responses keep safety and verification qualifiers', () => {
  const data = parseFrontdeskScriptDataset(raw)
  const find = (id: string) => data.scripts.find(script => script.id === id)!
  assert.match(find('late-check-out').quickAnswer.en, /check if.*available/i)
  assert.match(find('late-check-out').details!.en, /11,000 won per hour.*5 PM/)
  assert.ok(find('late-check-out').staffChecks.some(text => /가능 여부/.test(text)))
  assert.match(find('fire-alarm-safety').quickAnswer.en, /follow the safety instructions/i)
  assert.doesNotMatch(find('fire-alarm-safety').quickAnswer.en, /inspection|drill/i)
  assert.ok(find('fire-alarm-safety').staffChecks.some(text => /대피/.test(text)))
  assert.match(find('food-delivery').quickAnswer.en, /shelf in front of the front desk/i)
  assert.match(find('check-in-deposit-id').details!.en, /confirm the check-in procedure/i)
  assert.match(find('pet-friendly-rooms').details!.en, /check.*available/i)
  assert.match(find('indoor-smoking-policy').details!.en, /200,000 won/)
  assert.match(find('breakfast-child-price').quickAnswer.en, /19,000 won.*five to eight/i)
  assert.match(find('room-wifi').quickAnswer.en, /No password is needed/i)
})

test('parsing never mutates caller content and a future expanded dataset can be empty', () => {
  const input = fresh(), before = structuredClone(input)
  const output = parseFrontdeskScriptDataset(input)
  assert.notStrictEqual(input, output)
  assert.deepEqual(input, before)
  assert.equal(parseFrontdeskScriptDataset({ ...input, scripts: [] }).scripts.length, 0)
})

const invalidCases: [string, (data: Record<string, any>) => void][] = [
  ['unsupported schema version', data => { data.schemaVersion = 2 }],
  ['unknown dataset field', data => { data.secret = 'should fail' }],
  ['invalid data status', data => { data.dataStatus = 'unchecked' }],
  ['invalid category', data => { data.scripts[0].category = 'tourism' }],
  ['unknown script field', data => { data.scripts[0].privateNotes = 'not in contract' }],
  ['invalid script id', data => { data.scripts[0].id = '../bad' }],
  ['missing Korean question', data => { delete data.scripts[0].question.ko }],
  ['blank English response', data => { data.scripts[0].quickAnswer.en = '  ' }],
  ['numeric Korean response', data => { data.scripts[0].quickAnswer.ko = 123 }],
  ['missing Korean details', data => { delete data.scripts[0].details.ko }],
  ['blank English details', data => { data.scripts[0].details.en = '  ' }],
  ['empty keywords', data => { data.scripts[0].keywords = [] }],
  ['blank keyword', data => { data.scripts[0].keywords[0] = '' }],
  ['duplicate literal keywords', data => { data.scripts[0].keywords = ['check-in', 'check-in'] }],
  ['duplicate normalized keywords', data => { data.scripts[0].keywords = ['CHECK-IN', 'check-in'] }],
  ['empty staff check', data => { data.scripts[0].staffChecks = [''] }],
  ['invalid review status', data => { data.scripts[0].reviewStatus = 'live' }],
  ['missing review field', data => { delete data.scripts[0].reviewStatus }],
  ['invalid verification date', data => { data.scripts[0].lastVerifiedAt = '2026-02-30' }],
  ['new observation incorrectly linked to hotel source', data => { data.scripts.find((item: any) => item.id === 'smoking-area').sourceSection = 'notes' }],
  ['hotel data missing source section', data => { data.scripts[0].sourceSection = null }],
  ['invalid source type', data => { data.scripts[0].sourceType = 'internet' }],
]
for (const [name, mutate] of invalidCases) {
  test(`invalid scripts reject ${name}`, () => {
    const d: Record<string, any> = fresh()
    mutate(d)
    assert.throws(() => parseFrontdeskScriptDataset(d), /Invalid frontdesk scripts/)
  })
}

test('duplicate script IDs reject rather than silently overriding copy', () => {
  const data = fresh()
  data.scripts[1]!.id = data.scripts[0]!.id
  assert.throws(() => parseFrontdeskScriptDataset(data), /Duplicate frontdesk script ID/)
})

test('review dates are mandatory for approved replies and impossible for draft replies', () => {
  const data = parseFrontdeskScriptDataset(fresh())
  const script = data.scripts[0]!
  script.reviewStatus = 'approved'
  assert.throws(() => parseFrontdeskScriptDataset(data), /approved without lastVerifiedAt/)
  script.lastVerifiedAt = '2026-10-16'
  assert.doesNotThrow(() => parseFrontdeskScriptDataset(data))
  script.reviewStatus = 'draft'
  assert.throws(() => parseFrontdeskScriptDataset(data), /draft but has lastVerifiedAt/)
})

test('production cannot accidentally publish a script still marked draft', () => {
  const data = parseFrontdeskScriptDataset(fresh())
  data.dataStatus = 'production'
  assert.throws(() => parseFrontdeskScriptDataset(data), /requires review before production/)
  for (const script of data.scripts) {
    script.reviewStatus = 'approved'
    script.lastVerifiedAt = '2026-10-16'
  }
  assert.doesNotThrow(() => parseFrontdeskScriptDataset(data))
})

test('staff search matches bilingual keywords, titles and customer questions literally without searching internal reminders', () => {
  const scripts = frontdeskScriptDataset.scripts, before = structuredClone(scripts)
  const cases: [string, string][] = [
    ['체크인 시간', 'check-in-time'],
    ['  MICROWAVE  ', 'microwave-location'],
    ['재떨이', 'smoking-area'],
    [scripts.find(script => script.id === 'check-in-time')!.question.en, 'check-in-time'],
    [scripts.find(script => script.id === 'check-in-time')!.question.ko, 'check-in-time'],
    ['와이파이'.normalize('NFD'), 'room-wifi'],
  ]
  for (const [query, id] of cases) assert.ok(searchFrontdeskScripts(scripts, query).some(script => script.id === id), query)
  assert.deepEqual(searchFrontdeskScripts(scripts, '.*[not-a-regex]'), [])
  const fixture = structuredClone(scripts[0]!)
  fixture.staffChecks = ['STAFF_ONLY_SEARCH_SENTINEL']
  fixture.details = { en: 'DETAIL_ONLY_SEARCH_SENTINEL', ko: '상세 문구 검색 제외 확인' }
  for (const query of ['STAFF_ONLY_SEARCH_SENTINEL', 'DETAIL_ONLY_SEARCH_SENTINEL']) assert.ok(searchFrontdeskScripts([fixture], query).length === (query === 'STAFF_ONLY_SEARCH_SENTINEL' ? 0 : 1))
  assert.deepEqual(scripts, before)
  assert.deepEqual(searchFrontdeskScripts(scripts).map(script => script.id), scripts.map(script => script.id))
  assert.ok(searchFrontdeskScripts(scripts).every(script => script.reviewStatus === 'draft'))
  assert.deepEqual(searchFrontdeskScripts([], '조식'), [])
})

test('six staff categories combine with search using AND and retain source order', () => {
  const scripts = frontdeskScriptDataset.scripts
  for (const category of FRONTDESK_SCRIPT_CATEGORIES) {
    assert.deepEqual(searchFrontdeskScripts(scripts, '', category), scripts.filter(script => script.category === category))
  }
  assert.deepEqual(searchFrontdeskScripts(scripts, 'MICROWAVE', 'breakfast'), [])
  assert.deepEqual(searchFrontdeskScripts(scripts, 'MICROWAVE', 'room-usage').map(script => script.id), ['microwave-location'])
  assert.deepEqual(searchFrontdeskScripts(scripts, 'MICROWAVE', 'all').map(script => script.id), ['microwave-location'])
})

test('Staff lazy loader reuses the validated dataset and propagates invalid-data failures without substitutes', async () => {
  assert.strictEqual(await loadFrontdeskScripts(), frontdeskScriptDataset)
  await assert.rejects(() => loadFrontdeskScripts(async () => { throw new Error('Invalid frontdesk scripts') }), /Invalid frontdesk scripts/)
})

test('STEP 2 keeps indoor smoking first, parking separate, and delivery scripts in sync with hotel copy', () => {
  const data = parseFrontdeskScriptDataset(fresh())
  assert.deepEqual(data.scripts.slice(0, 2).map(script => script.id), ['indoor-smoking-policy', 'smoking-area'])
  assert.deepEqual(data.scripts.filter(script => script.category === 'parking').map(script => script.id), ['parking-fee', 'vehicle-registration'])
  assert.ok(data.scripts.filter(script => script.category === 'hotel-facilities').every(script => !/parking|vehicle-registration/.test(script.id)))
  for (const language of ['ko', 'en', 'zh-CN', 'ja'] as const) {
    const roomParts = originalHotel.translations[language].roomUsage.split('\n\n')
    assert.equal(roomParts[5], amendments.replacements.H19[language])
    assert.equal(roomParts[6], amendments.replacements.H20[language])
  }
  const delivery = data.scripts.find(script => script.id === 'food-delivery')!
  const driver = data.scripts.find(script => script.id === 'delivery-driver-access')!
  assert.match(delivery.quickAnswer.ko, /프론트 앞 선반/)
  assert.match(delivery.quickAnswer.en, /shelf in front of the front desk/)
  assert.match(driver.quickAnswer.ko, /프론트 앞 선반/)
  assert.doesNotMatch(delivery.details!.en + driver.details!.en, /meet the driver outside|collect it outside/i)
})

test('2026-10-25 accuracy amendments keep valid bilingual content and not-approved flags', () => {
  const data = parseFrontdeskScriptDataset(fresh())
  const find = (id: string) => data.scripts.find(script => script.id === id)!
  assert.match(find('check-in-deposit-id').details!.en, /kiosk.*ID/i)
  assert.match(find('check-in-deposit-id').quickAnswer.en, /guarantee card/i)
  assert.doesNotMatch(find('check-in-deposit-id').details!.en, /does not require a separate ID/i)
  assert.match(find('breakfast-adult-price').quickAnswer.en, /35,000/)
  assert.match(find('microwave-location').quickAnswer.en, /chopsticks.*wine glasses/i)
  assert.match(find('bedside-light-switch').quickAnswer.en, /switch beside the bed/i)
  assert.match(find('smoke-ventilation-window').quickAnswer.en, /smoke ventilation window/i)
  assert.match(find('airport-limousine-6777').quickAnswer.en, /8,000 won/)
  assert.ok(data.scripts.every(script => !JSON.stringify(script).includes('32,000') && script.reviewStatus === 'draft' && script.lastVerifiedAt === null))
})

test('2026-11-25 operational amendment adds heating and sensor, with a single winter switch', () => {
  const data = parseFrontdeskScriptDataset(fresh())
  const winter = applyRoomClimateScripts(data, true)
  const summer = applyRoomClimateScripts(data, false)
  assert.equal(winter.scripts.length, 34)
  const get = (d: typeof winter, id: string) => d.scripts.find(item => item.id === id)!
  assert.match(get(winter, 'room-heating-controls').quickAnswer.ko, /객실 전화기 위.*최대 26°C.*온돌.*시간이 소요/)
  assert.match(get(winter, 'room-heating-controls').quickAnswer.en, /maximum temperature setting is 26°C.*underfloor heating.*time to warm up/)
  assert.match(get(winter, 'air-conditioning-controls').quickAnswer.ko, /동절기.*이용하실 수 없습니다/)
  assert.match(get(winter, 'air-conditioning-controls').details!.ko, /화장실 입구 왼쪽/)
  assert.doesNotMatch(get(summer, 'air-conditioning-controls').quickAnswer.ko, /동절기/)
  assert.match(get(winter, 'indoor-smoking-policy').details!.ko, /흡연 감지 센서/)
  assert.match(get(winter, 'indoor-smoking-policy').details!.en, /200,000/)
  for (const query of ['난방', '히터', '전화기']) assert.ok(searchFrontdeskScripts(winter.scripts, query).some(item => item.id === 'room-heating-controls'))
  assert.equal(data.scripts.length, 33)
})

test('five operational replies are categorized, searchable and keep charges distinct', () => {
  assert.equal(frontdeskScriptDataset.scripts.length, 54)
  const cases = [
    ['헬스장', 'hotel-gym', 'hotel-facilities'],
    ['헬스', 'hotel-gym', 'hotel-facilities'],
    ['운동', 'hotel-gym', 'hotel-facilities'],
    ['피트니스', 'hotel-gym', 'hotel-facilities'],
    ['gym', 'hotel-gym', 'hotel-facilities'],
    ['전기충전소', 'ev-charging-stations', 'parking'],
    ['blanket', 'room-blanket-rental', 'room-usage'],
    ['배수구', 'bathtub-drain-controls', 'room-usage'],
    ['8핀', 'phone-charger-rental', 'room-usage'],
  ]
  for (const [query, id, category] of cases) {
    assert.ok(searchFrontdeskScripts(frontdeskScriptDataset.scripts, query).some(s => s.id === id && s.category === category), query)
  }
  const get = (id: string) => frontdeskScriptDataset.scripts.find(s => s.id === id)!
  assert.match(get('hotel-gym').quickAnswer.ko, /4층.*06:00~23:00/)
  assert.match(get('ev-charging-stations').quickAnswer.ko, /지하 1층 B-23.*7kW.*3기/)
  assert.match(get('room-blanket-rental').quickAnswer.en, /5,000 laundry fee per room/)
  assert.match(get('phone-charger-rental').quickAnswer.en, /10,000 cash deposit/)
})

test('staff check-in response includes early fees and preserves availability checks', () => {
  const script = frontdeskScriptDataset.scripts.find(s => s.id === 'check-in-time')!
  assert.match(script.quickAnswer.en, /3 PM.*11,000 per hour.*before 9:00 AM.*one night/)
  assert.match(script.quickAnswer.ko, /오후 3시.*시간당 11,000원.*오전 9시 이전.*1박/)
  assert.ok(script.staffChecks.some(s => s.includes('가능 여부')))
  for (const query of ['얼리','얼리체크인','조기입실','early check-in']) assert.ok(searchFrontdeskScripts(frontdeskScriptDataset.scripts, query).some(s => s.id === script.id))
})

test('eleven service notices are searchable and preserve user-provided restrictions', () => {
  const scripts = frontdeskScriptDataset.scripts
  const cases = [["room-water","생수","room-usage"],["room-towels","수건","room-usage"],["luggage-storage","짐","check-in-out"],["stayover-housekeeping","연박","room-usage"],["frontdesk-extension","프론트","room-usage"],["room-power-keycard","카드키","room-usage"],["taxi-assistance","택시","hotel-facilities"],["extra-bedding","베개","room-usage"],["umbrella-rental","우산","hotel-facilities"],["laundry-service","세탁","hotel-facilities"],["lounge-room-service","라운지","hotel-facilities"]]
  for (const [id, query, category] of cases) assert.ok(searchFrontdeskScripts(scripts, query!).some(s => s.id === id && s.category === category), query)
  const get = (id: string) => scripts.find(s => s.id === id)!.quickAnswer.ko
  assert.match(get('room-water'), /3병.*객실당 2병/)
  assert.doesNotMatch(get('room-towels'), /추가/)
  assert.match(get('room-power-keycard'), /도어락.*동일한 카드키/)
  assert.match(get('laundry-service'), /다음 날 정오.*다음 날 체크아웃.*이용하실 수 없습니다/)
  assert.match(get('lounge-room-service'), /12:00~21:30/)
})

test('guest amenities and printing are searchable in staff responses; room-assignment procedures stay in the work manual', () => {
  const scripts = frontdeskScriptDataset.scripts
  for (const [q,id] of [['드라이기','room-complimentary-amenities'],['프린트','guest-printing-service'],['인쇄','guest-printing-service']]) assert.ok(searchFrontdeskScripts(scripts,q!).some(x=>x.id===id))
  assert.match(scripts.find(x=>x.id==='guest-printing-service')!.quickAnswer.ko,/프론트 왼쪽.*1장당 100원/)
  assert.ok(!scripts.some(x=>['room-type-change','elevator-room-assignment'].includes(x.id)))
})

test('pet English response covers eligibility, standard fees and supplies while preserving damage charges',()=>{
  const scripts=frontdeskScriptDataset.scripts
  const rooms=scripts.find(s=>s.id==='pet-friendly-rooms')!
  const fees=scripts.find(s=>s.id==='pet-cleaning-damage')!
  assert.match(rooms.details!.en,/9th floor.*10 kg/)
  assert.match(rooms.details!.en,/dog bed, pet bowls and toilet pads/)
  assert.match(fees.details!.en,/50,000/)
  assert.match(fees.details!.en,/33,000.*55,000/)
  assert.ok(searchFrontdeskScripts(scripts,'펫캉스').some(s=>s.id===rooms.id))
})

 test('current staff pet declaration removes only the retired surcharge, preserving historical script and other fees',()=>{
  const raw=fresh().scripts.find(s=>s.id==='pet-declaration')!
  const active=frontdeskScriptDataset.scripts.find(s=>s.id==='pet-declaration')!
  assert.match(JSON.stringify(raw),/22,000/)
  assert.doesNotMatch(JSON.stringify(active),/22,000|22000/)
  assert.deepEqual(active.quickAnswer,raw.quickAnswer)
  assert.ok(searchFrontdeskScripts(frontdeskScriptDataset.scripts,'미신고').some(s=>s.id==='pet-declaration'))
  assert.ok(!searchFrontdeskScripts(frontdeskScriptDataset.scripts,'22,000').some(s=>s.id==='pet-declaration'))
})
