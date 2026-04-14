import React from "react"
import { RiDoubleQuotesL, RiDoubleQuotesR } from "react-icons/ri"
import "./program5c.css"
import { useCMS } from "../../contexts/CMSContext"

const Page5cprogram: React.FC = () => {
  const { displayData } = useCMS()
  const caoDangNienKhoaContent = displayData.pages.page5.caoDangNienKhoaContent

  return (
    <section className="pagegc-nienkhoa-section">
      {caoDangNienKhoaContent.blocks.map((block: any, index: number) => (
        <React.Fragment key={block.id}>
          {/* ===== SCHEDULE BLOCK ===== */}
          {block.type === "schedule" && (
            <div className="pagegc-nienkhoa-block">
              <div
                className="pagegc-nienkhoa-content"
                style={{ order: (block.imagePosition || 'right') === 'right' ? 1 : 2 }}
              >
                <h2 className="pagegc-nienkhoa-title" data-aos="fade-up">
                  {block.title}
                </h2>
                <div className="page5e-underline" />

                <div className="pagegc-nienkhoa-course">
                  <h3 className="pagegc-nienkhoa-course-title" data-aos="fade-up">
                    {block.schedules.heading}
                  </h3>

                  <div className="pagegc-nienkhoa-schedule" data-aos="fade-up">
                    {block.schedules.items.map((item: any) => (
                      <div key={item.id} className="pagegc-schedule-simple">
                        <strong>{item.dayLabel}</strong>
                        <div className="pagegc-schedule-details">
                          {item.details.map((line: string, i: number) => (
                            <div key={i}>{line}</div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div
                className="pagegc-nienkhoa-image"
                style={{ order: (block.imagePosition || 'right') === 'right' ? 2 : 1 }}
              >
                <picture>
                  {block.imageMobile && (
                    <source
                      media="(max-width: 1000px)"
                      srcSet={block.imageMobile}
                    />
                  )}
                  <img
                    src={block.imageDesktop}
                    alt={block.title}
                    data-aos="fade-up"
                  />
                </picture>

                {/* Mobile Overlay components */}
                <div className="pagegc-mobile-overlay" />
                <h2 className="pagegc-nienkhoa-mobile-title">{block.title}</h2>
              </div>
            </div>
          )}

          {/* ===== COURSE BLOCK ===== */}
          {block.type === "course" && (
            <div className="pagegc-nienkhoa-block">
              <div
                className="pagegc-nienkhoa-content"
                style={{ order: (block.imagePosition || 'right') === 'right' ? 1 : 2 }}
              >
                <h2 className="pagegc-nienkhoa-title" data-aos="fade-up">
                  {block.title}
                </h2>
                <div className="page5e-underline" />

                {block.courses.map((course: any) => (
                  <div key={course.id} className="pagegc-nienkhoa-course">
                    <h3 className="pagegc-nienkhoa-course-title2" data-aos="fade-up">
                      {course.title} ›
                    </h3>
                    <p className="pagegc-nienkhoa-paragraph" data-aos="fade-up">
                      <RiDoubleQuotesL className="quote-left" />{'\u00A0'}{course.description}{'\u00A0'}<RiDoubleQuotesR className="quote-right" />
                    </p>
                  </div>
                ))}
              </div>

              <div
                className="pagegc-nienkhoa-image"
                style={{ order: (block.imagePosition || 'right') === 'right' ? 2 : 1 }}
              >
                <img
                  src={block.imageDesktop}
                  alt={block.title}
                  data-aos="fade-up"
                />

                {/* Mobile Overlay components */}
                <div className="pagegc-mobile-overlay" />
                <h2 className="pagegc-nienkhoa-mobile-title">{block.title}</h2>
              </div>
            </div>
          )}

          {index === 0 && <div className="page4-mobile-pagination-line" />}
        </React.Fragment>
      ))}
    </section>
  )
}

export default Page5cprogram
