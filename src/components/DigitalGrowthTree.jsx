import { FaBrain, FaJava, FaPython, FaShieldHalved, FaVial, FaUsers } from './HeroIcons';
import quickLogo from '../assets/quick-ed-logo.webp';

const programs = [
  { label: 'Java Full Stack', target: '#course-java-fullstack', icon: FaJava },
  { label: 'Python Full Stack', target: '#course-python-fullstack', icon: FaPython },
  { label: 'Generative AI & LLMs', target: '#course-genai', icon: FaBrain },
  { label: 'Cybersecurity', target: '#course-cybersecurity', icon: FaShieldHalved },
  { label: 'QA Automation', target: '#course-software-testing', icon: FaVial },
  { label: 'Soft Skills', target: '#trainer-5', icon: FaUsers },
];

export default function DigitalGrowthTree() {
  return (
    <nav className="growth-tree" aria-label="Explore programs">
      <svg className="growth-circuits" viewBox="0 0 520 360" fill="none" aria-hidden="true">
        <g className="growth-traces">
          <path d="M260 302 V260" />
          <path pathLength="1" d="M260 260 V76 L236 52 H224" />
          <path pathLength="1" d="M260 260 V76 L284 52 H296" />
          <path pathLength="1" d="M260 260 V165 L236 141 H224" />
          <path pathLength="1" d="M260 260 V165 L284 141 H296" />
          <path pathLength="1" d="M260 260 V254 L236 230 H224" />
          <path pathLength="1" d="M260 260 V254 L284 230 H296" />
        </g>
        <g className="growth-signals">
          <path pathLength="1" d="M260 260 V76 L236 52 H224" />
          <path pathLength="1" d="M260 260 V165 L284 141 H296" />
          <path pathLength="1" d="M260 260 V254 L236 230 H224" />
        </g>
        <g className="growth-nodes">
          {[52, 141, 230].map(y => (
            <g key={y}><circle cx="224" cy={y} r="3.5" /><circle cx="296" cy={y} r="3.5" /></g>
          ))}
        </g>
      </svg>
      <svg className="growth-circuits-mobile" viewBox="0 0 520 480" preserveAspectRatio="none" fill="none" aria-hidden="true">
        <g className="growth-traces">
          <path pathLength="1" d="M260 410 V69 H224 M260 69 H296" />
          <path pathLength="1" d="M260 188 H224 M260 188 H296" />
          <path pathLength="1" d="M260 307 H224 M260 307 H296" />
        </g>
        <g className="growth-nodes">{[69, 188, 307].map(y => <g key={y}><circle cx="224" cy={y} r="3.5" /><circle cx="296" cy={y} r="3.5" /></g>)}</g>
      </svg>
      <div className="growth-programs">
        {programs.map(({ label, target, icon: Icon }, index) => (
          <a className="growth-card" href={target} key={target} style={{ '--card-delay': `${0.85 + index * 0.12}s` }}>
            <span className="growth-icon"><Icon aria-hidden="true" /></span>
            <span>{label}</span>
          </a>
        ))}
      </div>
      <div className="growth-foundation">
        <img src={quickLogo} alt="Quick Ed Solutions" width="896" height="732" fetchPriority="high" />
      </div>
    </nav>
  );
}

