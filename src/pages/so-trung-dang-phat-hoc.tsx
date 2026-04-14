import React from 'react'
import '../global.css'
import Header4 from '../page4/header/header'
import Page4ChuongTrinhSoTrungDang from '../page4/chuongtrinh/chuongtrinh'
import Page4NienKhoa from '../page4/record/record'
import Page4aNienKhoa2022 from '../page4/record2/record2'
import Page4bNienKhoa2022 from '../page4/record3/record3'
import Footer from '../components/Footer/Footer'

const page4 = () => {
  return (
    <div>
      <Header4 />
      <Page4ChuongTrinhSoTrungDang />
      <div id="NIÊN-KHÓA-2025-2028"><Page4NienKhoa /></div>
      <div id="NIÊN-KHÓA-2022-2025"><Page4aNienKhoa2022 /></div>
      <div id="NIÊN-KHÓA-2019-2022"><Page4bNienKhoa2022 /></div>
      <Footer />
    </div>
  )
}

export default page4
