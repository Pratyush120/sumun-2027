import { useState } from 'react'
import { delegateGuidelines, faqs } from '../data/sumunData'

const ROMAN_RULES = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII']

export default function FaqSection() {
  const [openFaq, setOpenFaq] = useState(faqs[0].id)

  return (
    <section
      id="faq"
      className="paper-patina relative overflow-x-clip border-y border-[#1E1326]/20 bg-[#EDE4D6] text-[#1E1326]"
      aria-labelledby="faq-heading"
    >
      <span aria-hidden="true" className="folio-rail absolute top-28 left-4 hidden lg:flex">
        FOLIO X &mdash; PROTOCOL
      </span>

      <div
        className="relative z-10 py-16 sm:py-24 lg:py-28"
        style={{ paddingInline: 'var(--gutter)' }}
      >
        <span
          data-parallax="-20"
          aria-hidden="true"
          className="section-numeral absolute top-10 right-[var(--gutter)] text-[7rem] text-[#1E1326]/[0.05] sm:text-[11rem] lg:text-[13rem]"
        >
          X
        </span>

        <div className="max-w-3xl">
          <div className="flex items-center gap-3.5" data-reveal="fade">
            <span className="h-px w-10 bg-[#743B62]" aria-hidden="true" />
            <span className="eyebrow-label text-[#743B62]">Handbook &amp; House Charter</span>
          </div>
          <h2
            id="faq-heading"
            data-reveal="heading"
            className="font-playfair letterpress-heading mt-3 text-[clamp(2.1rem,4.5vw,3.8rem)] font-bold leading-[1.03]"
          >
            FAQ &amp; <span className="italic font-semibold">Delegate Guidelines</span>
          </h2>
        </div>

        <div className="rule-double-bottom mt-8 mb-12" />

        {/* Split 2-Column Composition: Left Sticky Inquiries | Right Framed House Charter */}
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* 1. Clean Hairline FAQ Accordion Ledger (Q.01–Q.06) */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 lg:self-start">
            <div className="mb-4 flex items-baseline justify-between border-b border-[#1E1326]/30 pb-2">
              <h3 className="font-playfair text-2xl font-bold text-[#1E1326]">
                Conference <span className="italic font-semibold">Inquiries</span>
              </h3>
              <span className="font-bodoni text-sm font-bold italic text-[#45263F]">Q.01&ndash;Q.06</span>
            </div>

            <div className="divide-y divide-dotted divide-[#1E1326]/30 border-b border-[#1E1326]/30">
              {faqs.map((item, idx) => {
                const isOpen = openFaq === item.id
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : item.id)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${item.id}`}
                      className="group flex w-full items-baseline justify-between gap-4 py-3.5 text-left"
                    >
                      <div className="flex items-baseline gap-3">
                        <span className="font-bodoni shrink-0 text-sm font-bold italic text-[#743B62]">
                          Q.{String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="font-playfair text-base font-bold text-[#1E1326] transition-colors group-hover:text-[#45263F]">
                          {item.q}
                        </span>
                      </div>
                      <span className="font-bodoni shrink-0 text-lg font-bold text-[#1E1326]">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>

                    <div id={`faq-answer-${item.id}`} className="accordion-panel" data-open={isOpen}>
                      <div className="accordion-inner">
                        <p className="font-poppins pb-4 pl-9 pr-4 text-xs leading-[1.75] text-[#45263F]">
                          {item.a}
                        </p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* 2. Double-bordered Printed Conference Charter (Official Delegate Guidelines I–VIII) */}
          <div className="frame-engraved bg-[#F7F3EB] p-6 sm:p-8 lg:col-span-7 lg:p-10">
            <div className="ornament-divider mb-4">
              <span className="font-bodoni text-2xl font-bold italic text-[#45263F]">&sect;</span>
            </div>

            <div className="text-center">
              <span className="eyebrow-label block text-[0.6rem] text-[#45263F]">
                Silicon University Model United Nations &bull; 9th Edition
              </span>
              <h3 className="font-playfair letterpress-heading mt-2 text-2xl font-bold uppercase tracking-[0.04em] text-[#1E1326] sm:text-3xl">
                RULES OF CONDUCT &amp; PROTOCOL
              </h3>
            </div>

            <div className="rule-double-bottom mt-6 mb-7" />

            <ol className="divide-y divide-dotted divide-[#1E1326]/25">
              {delegateGuidelines.map(({ num, text }, idx) => (
                <li key={num} className="flex items-start gap-4 py-3.5">
                  <span className="font-bodoni w-7 shrink-0 text-lg font-bold italic text-[#45263F]">
                    {ROMAN_RULES[idx]}
                  </span>
                  <p className="font-poppins text-[0.86rem] leading-[1.72] text-[#1E1326]/90">
                    {text}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
