import React from 'react'
import '../global.css'
import Header3 from '../page3/header/header3'
import KhongGianThien from '../page3/programsec/programsec'
import KhongGianThien12 from '../page3/program2/program2'
import GhiDanhThienForm from '../page3/form/form'
import Footer from '../components/Footer/Footer'
import { ResolvedContentProvider } from '../contexts/ResolvedContentContext'
//import { ResolvedContentProvider } from '../../deprecated/ResolvedContentContext'

const page3 = () => {
  return (
    <ResolvedContentProvider>
      <div>
        <Header3 />
        <KhongGianThien />
        <KhongGianThien12 />
        <div id="GHI-DANH-THIỀN"><GhiDanhThienForm /></div>
        <Footer />
      </div>
    </ResolvedContentProvider>
  )
}

export default page3
