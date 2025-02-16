import Headersection from './components/HeaderSection';
import InternshipCategory from './components/InternshipCategory.js';
import MentorSection from './components/MenotrSection';
import Contact from './contact/page'
export default function Home() {
  return (
    <div>
    <Headersection/>
    <InternshipCategory/>
    <MentorSection/>
    <Contact/>
    </div>
  );
}
