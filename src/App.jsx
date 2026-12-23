import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import Director from './pages/about/Director'
import Values from './pages/about/Values'
import History from './pages/about/History'
import Ethos from './pages/about/Ethos'
import Facilities from './pages/about/Facilities'
import Management from './pages/about/Management'
import Boarding from './pages/Boarding'
import ChildProtection from './pages/about/policies/ChildProtection'
import SafeguardingStatement from './pages/about/policies/SafeguardingStatement'
import ImageGallery from './pages/about/gallery/ImageGallery'
import VideoGallery from './pages/about/gallery/VideoGallery'
import EarlyYears from './pages/learning/early-years/EarlyYears'
import Creche from './pages/learning/early-years/classroom/Creche'
import PreSchool1 from './pages/learning/early-years/classroom/PreSchool1'
import PreSchool2 from './pages/learning/early-years/classroom/PreSchool2'
import Reception from './pages/learning/early-years/classroom/Reception'
import Admission from './pages/learning/early-years/AdmissionPolicy'
import Apply from './pages/learning/early-years/ApplyOnline'
import Curriculum from './pages/learning/early-years/Curriculum'
import Primary from './pages/learning/primary/Primary'
import Year1 from './pages/learning/primary/years/Year1'
import Year2 from './pages/learning/primary/years/Year2'
import Year3 from './pages/learning/primary/years/Year3'
import Year4 from './pages/learning/primary/years/Year4'
import Year5 from './pages/learning/primary/years/Year5'
import Year6 from './pages/learning/primary/years/Year6'
import Clubs from './pages/learning/primary/Clubs'
import ApplyOnline from './pages/learning/primary/ApplyOnline'
import AdmissionUpdate from './pages/learning/primary/AdmissionUpdate'
import Curriculum1 from './pages/learning/primary/Curriculum'
import Secondary from './pages/learning/secondary/Secondary'
import Year8 from './pages/learning/secondary/classroom/Year8'
import Year9 from './pages/learning/secondary/classroom/Year9'
import Year10 from './pages/learning/secondary/classroom/Year10'
import Year11 from './pages/learning/secondary/classroom/Year11'
import Curriculum2 from './pages/learning/secondary/Curriculum'
import Clubs1 from './pages/learning/secondary/Clubs'
import ApplyOnline1 from './pages/learning/secondary/ApplyOnline'
import AdmissionUpdates from './pages/learning/secondary/AdmissionUpdates'
import College from './pages/learning/college/College'
import ApplyOnline2 from './pages/learning/college/ApplyOnline'
import Events from './pages/events/Events'
import ELD from './pages/eld/ELD'
import Contact from './pages/contact/Contact'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about/director" element={<Director />} />
        <Route path="about/values" element={<Values />} />
        <Route path="about/history" element={<History />} />
        <Route path="about/ethos" element={<Ethos />} />
        <Route path="about/facilities" element={<Facilities />} />
        <Route path="about/management" element={<Management />} />
        <Route path="boarding" element={<Boarding />} />
        <Route path="about/policies/safeguarding-statement" element={<SafeguardingStatement />} />
        <Route path="about/policies/child-protection" element={<ChildProtection />} />
        <Route path="about/gallery/images" element={<ImageGallery />} />
        <Route path="about/gallery/videos" element={<VideoGallery />} />
        <Route path="eld" element={<ELD />} />
        <Route path="contact" element={<Contact />} />
        <Route path="events" element={<Events />} />
        <Route path="learning/early-years" element={<EarlyYears />} />
        <Route path="learning/early-years/curriculum" element={<Curriculum />} />


        <Route path="learning/early-years/admission" element={<Admission />} />
        <Route path="learning/early-years/apply" element={<Apply />} />
        <Route path="learning/early-years/creche" element={<Creche />} />
        <Route path="learning/early-years/pre-school-1" element={<PreSchool1 />} />
        <Route path="learning/early-years/pre-school-2" element={<PreSchool2 />} />
        <Route path="learning/early-years/reception" element={<Reception />} />

        <Route path="learning/primary/admissionUpdate" element={<AdmissionUpdate />} />
        <Route path="learning/primary/curriculum" element={<Curriculum1 />} />
        <Route path="learning/primary/apply" element={<ApplyOnline />} />

        <Route path="learning/primary/clubs" element={<Clubs />} />
        <Route path="learning/primary" element={<Primary />} />
        <Route path="learning/primary/year-1" element={<Year1 />} />
        <Route path="learning/primary/year-2" element={<Year2 />} />
        <Route path="learning/primary/year-3" element={<Year3 />} />
        <Route path="learning/primary/year-4" element={<Year4 />} />
        <Route path="learning/primary/year-5" element={<Year5 />} />
        <Route path="learning/primary/year-6" element={<Year6 />} />

        <Route path="learning/secondary" element={<Secondary />} />
        <Route path="learning/secondary/year-8" element={<Year8 />} />
        <Route path="learning/secondary/year-9" element={<Year9 />} />
        <Route path="learning/secondary/year-10" element={<Year10 />} />
        <Route path="learning/secondary/year-11" element={<Year11 />} />
        <Route path="learning/secondary/curriculum" element={<Curriculum2 />} />
        <Route path="learning/secondary/clubs" element={<Clubs1 />} />
        <Route path="learning/secondary/apply" element={<ApplyOnline1 />} />
        <Route path="learning/secondary/admission-updates" element={<AdmissionUpdates />} />

        <Route path="learning/college" element={<College />} />
        <Route path="learning/college/apply" element={<ApplyOnline2 />} />
      </Route>
    </Routes>
  )
}

export default App