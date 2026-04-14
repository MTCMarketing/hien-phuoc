import React from "react"
import "./record2.css"
import { useCMS } from "../../contexts/CMSContext"

const Page4aNienKhoa2022: React.FC = () => {
  const { displayData } = useCMS()
  const { title, imageDesktop, imageMobile, curriculum } = displayData.pages.page4.nienKhoa2022Content

  return (
    <section className="page4a-nienkhoa-section">
      <div className="page4a-nienkhoa-container">
        {/* LEFT IMAGE */}
        <div
          className="page4a-nienkhoa-image"
          style={{ order: (displayData.pages.page4.nienKhoa2022Content.imagePosition || 'left') === 'left' ? 1 : 2 }}
        >
          <picture>
            <source srcSet={imageMobile} media="(max-width: 768px)" />
            <img
              src={imageDesktop}
              alt={title}
              className="page4a-nienkhoa-image-content"
              data-aos="fade-up"
            />
          </picture>

          <div className="page4a-mobile-overlay">
            <h2 className="page4a-nienkhoa-mobile-title" data-aos="fade-up">
              {title}
            </h2>
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div
          className="page4a-nienkhoa-content"
          style={{ order: (displayData.pages.page4.nienKhoa2022Content.imagePosition || 'left') === 'left' ? 2 : 1 }}
        >
          <div className="page4a-nienkhoa-header">
            <h2 className="page4a-nienkhoa-title" data-aos="fade-up">
              {title}
            </h2>
            <div
              className="page4a-nienkhoa-underline"
              data-aos="fade-up"
              data-aos-delay="100"
            />
          </div>

          {/* CURRICULUM */}
          <div
            className="page4a-nienkhoa-curriculum"
            data-aos="fade-up"
            data-aos-delay="300"
          >
            <div className="curriculum-grid">
              {/* LEFT COLUMN */}
              <div className="curriculum-column">
                <ul>
                  {curriculum.left.items.map((item: string, index: number) => (
                    <li key={`left-${index}`}>{item}</li>
                  ))}
                </ul>
              </div>

              {/* RIGHT COLUMN */}
              <div className="curriculum-column">
                <ul>
                  {curriculum.right.items.map((item: string, index: number) => (
                    <li key={`right-${index}`}>{item}</li>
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

export default Page4aNienKhoa2022
