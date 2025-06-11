import Headersection from './components/Home/HeaderSection';
import FeaturesSection from './components/Home/FeatureSection';
import TabSection from './components/Home/TabSection';
import FreeConsultation from './components/Home/FreeConsultation';
import WhyChoose from './components/Home/whyChooseSection';
import InstallationProcess from './components/Home/InstallationProcess';
export default function Home() {
  return (
    <div>
      <Headersection />
      <FeaturesSection />
      <TabSection/>
      <FreeConsultation/>
      <WhyChoose/>
      <InstallationProcess/>
    </div>
  );
}
