import React from 'react'
import '../global.css'
import Header2 from '../page2/header2/header2'
import LoiTuBach from '../page2/loi-tu/loi-tu'
import BonDaiTongChi from '../page2/bon-dai-tong-chi/bon-dai-tong-chi'
import BanNhanSu from '../page2/ban-nhan-su/ban-nhan-su'
import GhiDanhNhapHoc from '../page2/GhiDanhNhapHoc/GhiDanhNhapHoc'
import Footer from '../components/Footer/Footer'
import { ResolvedContentProvider } from '../contexts/ResolvedContentContext'
const Page2 = () => {
  return (
    <ResolvedContentProvider>
      <div>
        <Header2 />
        <LoiTuBach />
        <BonDaiTongChi />
        <BanNhanSu />
        <div id="GHI-DANH-NHẬP-HỌC"><GhiDanhNhapHoc /></div>
        <Footer />
      </div>
    </ResolvedContentProvider>
  )
}

export default Page2
