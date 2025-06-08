import Headersection from './components/Home/HeaderSection';
import HeroSection from './components/Home/HeroSection';
import Professional from './components/Home/professional'
// import InternshipCategory from './components/Home/InternshipCategory.js';
import MentorSection from './components/Home/MenotrSection';
import WhyChooseUs from './components/Home/whychooseus';
import Contact from './(pages)/contact/page'
export default function Home() {
  return (
    <div>
    <Headersection/>
    <HeroSection/>
    <Professional/>
    {/* <InternshipCategory/> */}
    <MentorSection/>
    <WhyChooseUs/>
    <Contact/>
    </div>
  );
}
