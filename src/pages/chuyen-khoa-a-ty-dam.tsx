import React from 'react'
import '../global.css'
import Header6 from '../page6/header/header'
import Page6a from '../page6/program6a/program6a'
import Page6bNienKhoa from '../page6/program6b/program6b'
import ProgramSectionef from '../page6/programef/programef'
import Footer from '../components/Footer/Footer'
import { useCMS } from '../contexts/CMSContext'

const Page6 = () => {
  const { displayData } = useCMS()

  return (
    <div>
      <Header6 />
      <Page6a />
      <div id="NIÊN-KHÓA-2024-2027"><Page6bNienKhoa data={displayData.pages.page6.nienKhoaContent} /></div>
      <ProgramSectionef />
      <Footer />
    </div>
  )
}

export default Page6
