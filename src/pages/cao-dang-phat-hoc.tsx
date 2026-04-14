import React from 'react'
import '../global.css'
import Header5 from '../page5/header/header'
import Page5bChuongTrinhCaoDang from '../page5/program5b/program5b'
import Page5cprogram from '../page5/program5c/program5c'
import Page5eChuongTrinhCaoDang from '../page5/program5e/program5e'
import Page5fChuongTrinhCaoDang from '../page5/page5f/page5f'
import Footer from '../components/Footer/Footer'

const CaoDangPhatHoc = () => {
  return (
    <main className="cao-dang-page">
      <Header5 />
      <div id="CHƯƠNG-TRÌNH-CAO-ĐẲNG">
        <Page5bChuongTrinhCaoDang />
      </div>
      <div id="NIÊN-KHÓA-2025-2028">
        <Page5cprogram />
      </div>
      <div id="NIÊN-KHÓA-2022-2025">
        <Page5eChuongTrinhCaoDang />
      </div>
      <div id="NIÊN-KHÓA-2019-2022">
        <Page5fChuongTrinhCaoDang />
      </div>
      <Footer />
    </main>
  )
}

export default CaoDangPhatHoc
