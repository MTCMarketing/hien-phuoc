import React from "react";
import "./program2.css";
import { RiDoubleQuotesL, RiDoubleQuotesR } from "react-icons/ri";
import { useCMS } from "../../contexts/CMSContext";

const KhongGianThien12: React.FC = () => {
  const { displayData } = useCMS();
  const c = displayData.pages.page3.khongGianThien12Content;

  if (!c) return null;

  return (
    <>
      {/* DESKTOP */}
      <section className="roro-kgt-section">
        <div className="roro-kgt-container">

          <div className="roro-kgt-content" style={{ order: (c.imagePosition || 'right') === 'right' ? 1 : 2 }}>
            <h2 className="roro-kgt-title" data-aos="fade-up">
              {c.title}
            </h2>
            <div className="roro-kgt-underline" />

            <p className="roro-kgt-quote" data-aos="fade-up" data-aos-delay="100">
              <RiDoubleQuotesL className="quote-left" />
              {c.quote}
              <RiDoubleQuotesR className="quote-right" />
            </p>

            <div className="roro-kgt-cards">
              {c.cards.map((card, index) => (
                <div
                  key={card.id}
                  className="roro-kgt-card"
                  data-aos="fade-up"
                  data-aos-delay={200 + index * 100}
                >
                  <div className="roro-kgt-thumb">
                    {card.image ? (
                      <img
                        src={card.image}
                        alt={card.title}
                        className="roro-kgt-thumb-img"
                        onError={(e) => (e.currentTarget.style.display = 'none')}
                      />
                    ) : (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1"
                      >
                        <rect x="3" y="3" width="18" height="18" rx="1" ry="1" />
                        <circle cx="8.5" cy="8.5" r="1.5" />
                        <polyline points="21 15 16 10 5 21" />
                      </svg>
                    )}
                  </div>
                  <h4>{card.title}</h4>
                  <p>{card.subtitle}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="roro-kgt-image" style={{ order: (c.imagePosition || 'right') === 'right' ? 2 : 1 }}>
            <img src={c.image.src} alt={c.image.alt} onError={(e) => (e.currentTarget.style.display = 'none')} />
          </div>

        </div>
      </section>

      {/* MOBILE */}
      <div className="roro-kgt-header">
        <h2 className="roro-kgt-title">{c.title}</h2>
        <div className="roro-kgt-underline" />
      </div>

      <div className="roro-kgt-mobile-content">
        <p className="roro-kgt-quote" data-aos="fade-up">
          <RiDoubleQuotesL className="quote-left" />
          {c.quote}
          <RiDoubleQuotesR className="quote-right" />
        </p>

        <div className="roro-kgt-cards">
          {c.cards.map((card, index) => (
            <div
              key={card.id}
              className="roro-kgt-card"
              data-aos="fade-up"
              data-aos-delay={100 + index * 100}
            >
              <div className="roro-kgt-thumb">
                {card.image ? (
                  <img
                    src={card.image}
                    alt={card.title}
                    className="roro-kgt-thumb-img"
                    onError={(e) => (e.currentTarget.style.display = 'none')}
                  />
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="1" ry="1" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <polyline points="21 15 16 10 5 21" />
                  </svg>
                )}
              </div>
              <h4>{card.title}</h4>
              <p>{card.subtitle}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default KhongGianThien12;
