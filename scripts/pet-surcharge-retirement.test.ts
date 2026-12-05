import test from 'node:test'
import assert from 'node:assert/strict'
import { hotelDataset } from '../src/data/hotelDataset.ts'
import { withRussianHotel } from '../src/data/russianGuestData.ts'
import { petStayParagraphs, generalHotelNotes, hotelParagraphs } from '../src/services/guestHotelPresentation.ts'
import { searchHotelInformation, petStayDisplayLabels } from '../src/services/guestHotelSearch.ts'
import { GUEST_LANGUAGES } from '../src/types/guide.ts'

test('H29 stays in historical source but never in current five-language guest guidance or search',()=>{
  const hotel=withRussianHotel(hotelDataset)
  const before=structuredClone(hotel)
  for(const lang of GUEST_LANGUAGES){
    const source=hotelParagraphs(hotel.translations[lang].notes)
    assert.match(source[5]!,/22[, ]000/)
    const active=petStayParagraphs(hotel,lang)
    assert.equal(active.length,8)
    assert.equal(petStayDisplayLabels(lang).length,8)
    assert.deepEqual(active.slice(4),[source[6],source[7],source[3],source[4]])
    assert.deepEqual(generalHotelNotes(hotel,lang),source.slice(0,3))
    assert.doesNotMatch(active.join(' '),/22[, ]000/)
    for(const query of ['22,000','22000','22 000','미신고 추가 요금','Undeclared pet surcharge','未申报附加费用','未申告追加料金','Доплата при отсутствии уведомления']){
      assert.ok(!searchHotelInformation(hotel,lang,query).some(h=>/22[, ]000/.test(h.text)||/22[, ]000/.test(h.title)),lang+' '+query)
    }
  }
  assert.deepEqual(hotel,before)
})
