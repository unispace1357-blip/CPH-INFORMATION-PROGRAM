import test from 'node:test'
import assert from 'node:assert/strict'
import { hotelDataset } from '../src/data/hotelDataset.ts'
import { withRussianHotel } from '../src/data/russianGuestData.ts'
import { HOTEL_OPERATIONAL_NOTICES } from '../src/data/hotelOperationalNotices.ts'
import { searchHotelInformation, roomUsageDisplayLabels } from '../src/services/guestHotelSearch.ts'
import { hotelDisplayParagraphs } from '../src/services/guestHotelPresentation.ts'
import { frontdeskScriptDataset } from '../src/data/frontdeskScriptDataset.ts'
import { searchFrontdeskScripts } from '../src/services/frontdeskScriptSearch.ts'
import { GUEST_LANGUAGES } from '../src/types/guide.ts'

test('toilet paper policy has one shared copy in all five guest languages',()=>{
  const hotel=withRussianHotel(hotelDataset)
  const notice=HOTEL_OPERATIONAL_NOTICES.find(n=>n.id==='toilet-paper-disposal')!
  const queries=['변기 막힘','휴지통','toilet paper','clogged toilet','卫生纸','马桶堵塞','トイレットペーパー','ゴミ箱','туалетная бумага','засор']
  for(const lang of GUEST_LANGUAGES){
    const paragraphs=hotelDisplayParagraphs(hotel,'roomUsage',lang)
    const i=paragraphs.indexOf(notice.copy[lang].text)
    assert.ok(i>=13)
    assert.equal(roomUsageDisplayLabels(lang)[i],notice.copy[lang].title)
    assert.equal(paragraphs.filter(p=>p===notice.copy[lang].text).length,1)
    for(const query of queries){
      const hits=searchHotelInformation(hotel,lang,query)
      assert.ok(hits.some(h=>h.category==='roomUsage'&&h.index===i&&h.text===notice.copy[lang].text),lang+' '+query)
    }
  }
})
test('staff English search returns the same facilities-requested instruction',()=>{
  for(const query of ['변기 막힘','휴지통','toilet paper','卫生纸','ゴミ箱','туалетная бумага']){
    const script=searchFrontdeskScripts(frontdeskScriptDataset.scripts,query).find(s=>s.id==='toilet-paper-disposal')
    assert.ok(script,query)
    assert.match(script.quickAnswer.en,/dispose of used toilet paper in the waste bin/)
  }
})
