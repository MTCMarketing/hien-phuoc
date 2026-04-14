import React from "react"
import "./page5f.css"
import { useCMS } from "../../contexts/CMSContext"

const Page5fChuongTrinhCaoDang: React.FC = () => {
  const { displayData } = useCMS()
  const caoDang2019Content = displayData.pages.page5.caoDang2019Content

  return (
    <section className="page5f-section">
      <div className="page5f-container">
        {/* LEFT CONTENT */}
        <div
          className="page5f-content"
          style={{ order: (caoDang2019Content.imagePosition || 'right') === 'right' ? 1 : 2 }}
        >
          {/* MOBILE IMAGE */}
          <div className="page5f-mobile-image-wrapper">
            <img
              className="page5f-mobile-image"
              src={caoDang2019Content.imageMobile}
              alt={caoDang2019Content.title}
              onError={(e) => (e.currentTarget.style.display = 'none')}
            />
          </div>

          <h2 className="page5f-title">{caoDang2019Content.title}</h2>
          <div className="page5f-underline page4-desktop-title" />

          <div className="page5f-list">
            <ul>
              {caoDang2019Content.curriculum.left.map((item: string, i: number) => (
                <li key={`left-${i}`}>{item}</li>
              ))}
            </ul>

            <ul>
              {caoDang2019Content.curriculum.right.map((item: string, i: number) => (
                <li key={`right-${i}`}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* RIGHT IMAGE (DESKTOP ONLY) */}
        <div
          className="page5f-image"
          style={{ order: (caoDang2019Content.imagePosition || 'right') === 'right' ? 2 : 1 }}
        >
          <img
            className="page5f-desktop-image"
            src={caoDang2019Content.imageDesktop}
            alt={caoDang2019Content.title}
            onError={(e) => (e.currentTarget.style.display = 'none')}
          />
        </div>
      </div>
    </section>
  )
}

export default Page5fChuongTrinhCaoDang
