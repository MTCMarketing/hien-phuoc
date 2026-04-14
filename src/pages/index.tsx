import React from 'react'
import '../global.css'
import Header from '../components/header/header'
import UpcomingEvent from '../components/UpcomingEvent/UpcomingEvent'
import Announcements from '../components/news/news'
import Programs from '../components/program/program'
import DharmaSupport from '../components/DharmaSupport/DharmaSupport'
import LibrarySection from '../components/library/library'
import Footer from '../components/Footer/Footer'
import { ResolvedContentProvider } from '../contexts/ResolvedContentContext'


const Indexpage = () => {
  return (
    <ResolvedContentProvider>

      <div>
        <Header />
        <UpcomingEvent />
        <Announcements />
        <Programs />
        <DharmaSupport />
        <LibrarySection />
        <Footer />
            
      </div>
    </ResolvedContentProvider>
  )
}
export default Indexpage;