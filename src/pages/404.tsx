import React from 'react'
import { Link } from 'gatsby'
import '../global.css'
import './404.css'

const NotFoundPage = () => {
  return (
    <div className="error-page">
      <div className="floating-elements">
        <div className="circle circle-1"></div>
        <div className="circle circle-2"></div>
        <div className="circle circle-3"></div>
      </div>
      
      <div className="error-content">
        <div className="error-number">
          <span className="number-digit glitch" data-text="404">404</span>
        </div>
        
        <h1 className="error-title">Trang Không Tồn Tại</h1>
        <p className="error-subtitle">Page Not Found</p>
        <p className="error-message">
          Xin lỗi, trang bạn đang tìm kiếm không tồn tại hoặc đã được di chuyển.
        </p>
        
        <Link to="/" className="home-button">
          <svg viewBox="0 0 24 24" fill="none">
            <path d="M3 9L12 2L21 9V20C21 20.5304 20.7893 21.0391 20.4142 21.4142C20.0391 21.7893 19.5304 22 19 22H5C4.46957 22 3.96086 21.7893 3.58579 21.4142C3.21071 21.0391 3 20.5304 3 20V9Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M9 22V12H15V22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Về Trang Chủ
        </Link>
      </div>
    </div>
  )
}

export default NotFoundPage
