import React from "react"
import "./program5.css"
import { useCMS } from "../../contexts/CMSContext"

const Page5eChuongTrinhCaoDang: React.FC = () => {
  const { displayData } = useCMS()
  const caoDang2022Content = displayData.pages.page5.caoDang2022Content

  return (
    <section className="page5e-section">
      <div className="page5e-container">
        {/* LEFT IMAGE (DESKTOP ONLY) */}
        <div
          className="page5e-image"
          style={{ order: (caoDang2022Content.imagePosition || 'left') === 'left' ? 1 : 2 }}
        >
          <img
            className="page5e-desktop-image"
            src={caoDang2022Content.imageDesktop}
            alt={caoDang2022Content.title}
          />
        </div>

        {/* RIGHT CONTENT */}
        <div
          className="page5e-content"
          style={{ order: (caoDang2022Content.imagePosition || 'left') === 'left' ? 2 : 1 }}
        >

          {/* MOBILE IMAGE */}
          <div className="page5e-mobile-image-wrapper">
            <img
              className="page5e-mobile-image"
              src={caoDang2022Content.imageMobile}
              alt={caoDang2022Content.title}
            />
          </div>

          <h2 className="page5e-title">{caoDang2022Content.title}</h2>
          <div className="page5e-underline page4-desktop-title" />

          <div className="page5e-list">
            <ul>
              {caoDang2022Content.curriculum.left.map((item: string, i: number) => (
                <li key={`left-${i}`}>{item}</li>
              ))}
            </ul>

            <ul>
              {caoDang2022Content.curriculum.right.map((item: string, i: number) => (
                <li key={`right-${i}`}>{item}</li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Page5eChuongTrinhCaoDang
