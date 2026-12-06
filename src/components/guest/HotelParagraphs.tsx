import type { ReactNode } from 'react'
import { hotelParagraphs } from '../../services/guestHotelPresentation'

/** Keeps approved hotel wording intact; headings are presentation-only metadata. */
export function HotelParagraphs({ text, labels, idPrefix, supplement, renderParagraph }: { text: string; labels?: readonly string[]; idPrefix?: string; supplement?: (index:number)=>ReactNode; renderParagraph?: (paragraph:string,index:number)=>ReactNode | undefined }) {
  const paragraphs = hotelParagraphs(text)
  if (labels) {
    return <ol className="hotel-numbered-list">{paragraphs.map((paragraph, index) =>
      <li key={index} id={idPrefix ? `${idPrefix}-${index}` : undefined} tabIndex={-1} className="hotel-numbered-item">
        <span className="hotel-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
        <div className="hotel-numbered-content">
          {labels[index] && <h4>{labels[index]}</h4>}
          {renderParagraph?.(paragraph,index) ?? <p>{paragraph}</p>}
          {supplement?.(index)}
        </div>
      </li>
    )}</ol>
  }
  return <div className="hotel-copy-paragraphs">{paragraphs.map((paragraph, index) => {
    const custom=renderParagraph?.(paragraph,index)
    const id=idPrefix ? `${idPrefix}-${index}` : undefined
    const tabIndex=idPrefix ? -1 : undefined
    return custom ? <div key={index} id={id} tabIndex={tabIndex}>{custom}</div> : <p key={index} id={id} tabIndex={tabIndex}>{paragraph}</p>
  })}</div>
}
