import React from "react"
import "./record3.css"
import { useCMS } from "../../contexts/CMSContext"

const Page4bNienKhoa2019: React.FC = () => {
  const { displayData } = useCMS()
  const { title, imageDesktop, imageMobile, curriculum } = displayData.pages.page4.nienKhoa2019Content

  return (
    <section className="page4b-nienkhoa-section">
      <div className="page4b-nienkhoa-container">
        {/* IMAGE */}
        <div
          className="page4b-nienkhoa-image"
          style={{ order: (displayData.pages.page4.nienKhoa2019Content.imagePosition || 'left') === 'left' ? 1 : 2 }}
        >
          <picture>
            <source srcSet={imageMobile} media="(max-width: 768px)" />
            <img
              src={imageDesktop}
              alt={title}
              className="page4b-nienkhoa-image-content"
              data-aos="fade-up"
            />
          </picture>

          <div className="page4b-mobile-overlay">
            <h2 className="page4b-nienkhoa-mobile-title" data-aos="fade-up">
              {title}
            </h2>
          </div>
        </div>

        {/* CONTENT */}
        <div
          className="page4b-nienkhoa-content"
          style={{ order: (displayData.pages.page4.nienKhoa2019Content.imagePosition || 'left') === 'left' ? 2 : 1 }}
        >
          <div className="page4b-nienkhoa-header">
            <h2 className="page4b-nienkhoa-title" data-aos="fade-up">
              {title}
            </h2>
            <div
              className="page4b-nienkhoa-underline"
              data-aos="fade-up"
              data-aos-delay="100"
            />
          </div>

          <div
            className="page4b-nienkhoa-curriculum"
            data-aos="fade-up"
            data-aos-delay="300"
          >
            <div className="curriculum-grid">
              <div className="curriculum-column">
                <ul>
                  {curriculum.left.items.map((item: string, i: number) => (
                    <li key={`left-${i}`}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="curriculum-column">
                <ul>
                  {curriculum.right.items.map((item: string, i: number) => (
                    <li key={`right-${i}`}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Page4bNienKhoa2019
