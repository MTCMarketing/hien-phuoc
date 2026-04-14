// Programs.tsx
import React from 'react';
import './programs.css';
import { useCMS } from '../../contexts/CMSContext';

interface ProgramsProps {
  programs?: any[]; // Keep for backward compatibility if needed
}

const Programs: React.FC<ProgramsProps> = ({ programs: propsPrograms }) => {
  const { displayData } = useCMS();
  const { programsContent } = displayData.pages.home;

  // Define the structure of a program item based on its usage
  type ProgramItem = {
    id: string;
    title: string;
    description?: string;
    links: { label: string; href: string }[];
    lectures: {
      id: string;
      title: string;
      subtitle: string;
      instructor?: string;
      image?: string;
      link?: string;
    }[];
    imageUrl: string;
    imagePosition?: 'left' | 'right';
  };

  // Use CMS data with safety checks
  const programData: ProgramItem[] = propsPrograms || (programsContent && programsContent.items) || [];

  if (!programData || programData.length === 0) return null;


  return (
    <section className="programs-section">
      <div className="programs-container">
        {programData.map((program: ProgramItem, index: number) => (
          <div
            key={program.id}
            className={`program-block ${program.imagePosition
              ? (program.imagePosition === 'right' ? 'reverse' : '')
              : (index % 2 === 1 ? 'reverse' : '')
              }`}
          >
            {/* Image Area */}
            <div className="program-image">
              <img
                src={program.imageUrl}
                alt={program.title}
                className="program-image-content"
                onError={(e) => {
                  // Fallback if image fails to load
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  target.parentElement!.innerHTML = `
                    <div class="image-placeholder">
                      <div class="placeholder-content">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" strokeLinecap="round" strokeLinejoin="round"/>
                          <path d="M12 22V12" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        <span>${program.title}</span>
                      </div>
                    </div>
                  `;
                }}
              />
              {/* Mobile Overlay Content */}
              <div className="program-mobile-overlay">
                <div className="program-mobile-header">
                  <h2 className="program-mobile-title">{program.title}</h2>
                </div>
                <div className="program-mobile-links">
                  <ul className="mobile-links-list">
                    {program.links.map((link, linkIndex) => {
                      const hasLink = link.href && link.href !== "#" && link.href !== "";
                      return (
                        <li key={linkIndex} className="mobile-link-item">
                          <a
                            href={hasLink ? link.href : "javascript:void(0)"}
                            className="program-mobile-link"
                            onClick={(e) => !hasLink && e.preventDefault()}
                            style={{ cursor: hasLink ? 'pointer' : 'default' }}
                          >
                            {link.label}
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </div>

            {/* Content Area */}
            <div className="program-content">
              <div className="program-header">
                <h2 className="program-title">{program.title}</h2>
              </div>

              {/* Program Links */}
              <div className="program-links">
                <ul className="links-list">
                  {program.links.map((link, linkIndex) => {
                    const hasLink = link.href && link.href !== "#" && link.href !== "";
                    return (
                      <li key={linkIndex} className="link-item">
                        <a
                          href={hasLink ? link.href : "javascript:void(0)"}
                          className="program-link"
                          onClick={(e) => !hasLink && e.preventDefault()}
                          style={{ cursor: hasLink ? 'pointer' : 'default' }}
                        >
                          {link.label}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* New Lectures Section - Horizontal Layout */}
              <div className="lectures-section">
                <h3 className="lectures-heading">Bài giảng mới</h3>
                <div className="lectures-grid">
                  {program.lectures.map((lecture) => {
                    const hasLink = lecture.link && lecture.link !== "#" && lecture.link !== "";
                    const Tag = hasLink ? 'a' : 'div';
                    return (
                      <Tag
                        key={lecture.id}
                        href={hasLink ? lecture.link : undefined}
                        className="lecture-card"
                        onClick={(e: any) => !hasLink && e.preventDefault()}
                        style={{ cursor: hasLink ? 'pointer' : 'default' }}
                      >
                        <div className="lecture-thumbnail">
                          {lecture.image ? (
                            <img
                              src={lecture.image}
                              alt={lecture.title}
                              className="lecture-thumb-img"
                              onError={(e) => (e.currentTarget.style.display = 'none')}
                            />
                          ) : (
                            <div className="lecture-thumb-placeholder">
                              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                                <rect x="3" y="3" width="18" height="18" rx="1" ry="1"></rect>
                                <circle cx="8.5" cy="8.5" r="1.5"></circle>
                                <polyline points="21 15 16 10 5 21"></polyline>
                              </svg>
                            </div>
                          )}
                        </div>
                        <div className="lecture-card-content">
                          <h4 className="lecture-title">{lecture.title}</h4>
                          <p className="lecture-subtitle">{lecture.subtitle}</p>
                        </div>
                      </Tag>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Programs;