import CoursesSection from './CoursesSection';
import ToolsMarquee from './ToolsMarquee';
import WhyChooseUs from './WhyChooseUs';
import LeadershipSection from './LeadershipSection';
import TrainersSection from './TrainersSection';
import LearningResources from './LearningResources';
import QuickContactStrip from './QuickContactStrip';

export default function HomeSections({ onContact }) {
  return <>
    <CoursesSection />
    <ToolsMarquee />
    <WhyChooseUs />
    <LeadershipSection />
    <TrainersSection />
    <LearningResources />
    <QuickContactStrip />
    <section className="corp-final-cta">
      <div className="corp-container"><h2>Ready to plan your next step?</h2><button className="corp-primary" onClick={onContact}>Contact admissions</button></div>
    </section>
  </>;
}
