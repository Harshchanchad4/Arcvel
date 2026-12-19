'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, Plus } from 'lucide-react'

const opportunities = [
  {
    area: 'D2C storefront',
    title: 'The product page is losing the sale.',
    friction: 'People find the product, then hesitate over size, variants or delivery and leave before checkout.',
    inspect: 'Product detail, search terms, size guidance, mobile checkout and where shoppers drop off.',
    advice: 'Make the product decision easier before spending more to bring people to the same page.',
    outcome: 'More shoppers confident enough to complete a purchase.',
    journey: ['Discover', 'Compare', 'Choose', 'Checkout'],
    focus: 2,
  },
  {
    area: 'CRM & retention',
    title: 'Customer history is scattered across systems.',
    friction: 'Marketing, support and commerce teams see different versions of the same customer.',
    inspect: 'Customer identity, purchase events, service history and the moments after the first order.',
    advice: 'Connect the customer record and design useful follow-up around what people actually bought or asked.',
    outcome: 'More relevant service and stronger reasons to return.',
    journey: ['Purchase', 'Profile', 'Service', 'Return'],
    focus: 1,
  },
  {
    area: 'Manufacturing',
    title: 'The catalogue is online. The buying process is not.',
    friction: 'Buyers can see products but struggle to compare specifications or send a useful enquiry.',
    inspect: 'Catalogue structure, technical details, search behaviour, enquiry forms and sales handoff.',
    advice: 'Organise specifications around buyer decisions and make each enquiry useful for the sales team.',
    outcome: 'Better qualified enquiries and less back-and-forth before a quote.',
    journey: ['Search', 'Specifications', 'Enquiry', 'Quote'],
    focus: 1,
  },
] as const

export function HomeFlow() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <div className="op-list">
      <div className="op-list-intro"><span>Illustrative challenges</span><span>01 — 03</span></div>
      {opportunities.map((item, index) => {
        const active = open === index
        return (
          <article className={`op-item${active ? ' is-open' : ''}`} key={item.area}>
            <h3>
              <button type="button" aria-expanded={active} aria-controls={`op-detail-${index}`} onClick={() => setOpen(active ? null : index)}>
                <span className="op-number">0{index + 1}</span>
                <span className="op-area">{item.area}</span>
                <span className="op-title">{item.title}</span>
                <Plus aria-hidden="true" className="op-toggle" size={24} strokeWidth={1.5} />
              </button>
            </h3>
            <div id={`op-detail-${index}`} className="op-reveal" inert={!active}>
              <div className="op-reveal-inner">
                <p className="op-friction-line">{item.friction}</p>
                <div className="op-detail-grid">
                  <div className="op-detail-cell"><span>What we examine</span><p>{item.inspect}</p></div>
                  <div className="op-detail-cell"><span>Our recommendation</span><p>{item.advice}</p></div>
                  <div className="op-detail-cell"><span>Outcome to work toward</span><p>{item.outcome}</p></div>
                </div>
                <div className="op-path" aria-label={`${item.area} buyer journey`}>
                  {item.journey.map((stage, step) => <div className={step === item.focus ? 'is-focus' : ''} key={stage}><small>0{step + 1}</small><span>{stage}</span></div>)}
                </div>
              </div>
            </div>
          </article>
        )
      })}
      <div className="op-list-foot">
        <p>Your challenge will have its own answer. Let’s find it together.</p>
        <Link href="/contact">Talk to an engineer <ArrowUpRight size={20} aria-hidden="true" /></Link>
      </div>
    </div>
  )
}
