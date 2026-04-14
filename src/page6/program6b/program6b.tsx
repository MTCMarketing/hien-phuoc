import React from 'react'
import { RiDoubleQuotesL, RiDoubleQuotesR } from 'react-icons/ri'
import './program6b.css'
import { Page6bNienKhoaContent } from '../../contexts/types'

type Props = {
  data: Page6bNienKhoaContent
}

const Page6bNienKhoa: React.FC<Props> = ({ data }) => {
  return (
    <section className="page6b-nienkhoa-section">
      {data.blocks.map((block, index) => (
        <React.Fragment key={block.id}>
          {/* ===== SCHEDULE BLOCK ===== */}
          {block.type === 'schedule' && (
            <div className="page6b-nienkhoa-block">
              <div
                className="page6b-nienkhoa-content"
                style={{ order: (block.imagePosition || 'right') === 'right' ? 1 : 2 }}
              >
                <h2 className="page6b-nienkhoa-title" data-aos="fade-up">
                  {block.title}
                </h2>
                <div className="page6b-nienkhoa-underline" />

                <div className="page6b-nienkhoa-course">
                  <h3 className="page6b-nienkhoa-course-title" data-aos="fade-up">
                    {block.schedules?.heading}
                  </h3>

                  <div className="page6b-nienkhoa-schedule" data-aos="fade-up">
                    {block.schedules?.items.map((item: any) => (
                      <div key={item.id} className="page6b-schedule-item">
                        <strong>{item.dayLabel}</strong>
                        <div className="page6b-schedule-details">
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
                className="page6b-nienkhoa-image"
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
                <div className="page6b-mobile-overlay" />
                <h2 className="page6b-nienkhoa-mobile-title">{block.title}</h2>
              </div>
            </div>
          )}

          {/* ===== COURSE BLOCK ===== */}
          {block.type === 'course' && (
            <div className="page6b-nienkhoa-block">
              <div
                className="page6b-nienkhoa-content"
                style={{ order: (block.imagePosition || 'right') === 'right' ? 1 : 2 }}
              >
                <h2 className="page6b-nienkhoa-title" data-aos="fade-up">
                  {block.title}
                </h2>
                <div className="page6b-nienkhoa-underline" />

                {block.courses?.map((course: any) => (
                  <div key={course.id} className="page6b-nienkhoa-course">
                    <h3 className="page6b-nienkhoa-course-title2" data-aos="fade-up">
                      {course.title} ›
                    </h3>
                    <p className="page6b-nienkhoa-paragraph" data-aos="fade-up">
                      <RiDoubleQuotesL className="quote-left" />{'\u00A0'}{course.description}{'\u00A0'}<RiDoubleQuotesR className="quote-right" />
                    </p>
                  </div>
                ))}
              </div>

              <div
                className="page6b-nienkhoa-image"
                style={{ order: (block.imagePosition || 'right') === 'right' ? 2 : 1 }}
              >
                <img
                  src={block.imageDesktop}
                  alt={block.title}
                  data-aos="fade-up"
                />

                {/* Mobile Overlay components */}
                <div className="page6b-mobile-overlay" />
                <h2 className="page6b-nienkhoa-mobile-title">{block.title}</h2>
              </div>
            </div>
          )}

          {index === 0 && <div className="page4-mobile-pagination-line" />}
        </React.Fragment>
      ))}
    </section>
  )
}

export default Page6bNienKhoa
