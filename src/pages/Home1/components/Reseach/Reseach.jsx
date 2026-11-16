import Accreditations from "../../../shared/Accreditations.jsx";
import { FiGlobe, FiMapPin, FiAward } from "react-icons/fi";
import { FiArrowRight } from "react-icons/fi";
import researchImage from "../../../../assets/ResearchImage.png";

const researchStats = [
  {
    icon: "globe",
    value: "2019",
    text: "Research-led, from India to the world",
  },
  { icon: "countries", value: "14+", text: "Countries" },
  {
    icon: "patents",
    value: "5+",
    text: "Global patents in clinical & allied nutrition research",
  },
];

const icons = { globe: FiGlobe, countries: FiMapPin, patents: FiAward };
const ResearchIcon = ({ kind }) => { const Icon = icons[kind]; return <span className="research-stat-icon" aria-hidden="true"><Icon /></span>; };

const Reseach = ({ heroStandards = false }) => {
  return (
    <section
      className="research-section"
      id="research"
      aria-labelledby="research-title"
    >
      <div className="research-inner" id="resources">
        <div className="research-copy">
          <p className="research-eyebrow">Our Research</p>
          <h2 id="research-title">
            Science-Backed.
            <br />
            Real-World Impact.
          </h2>
          <p className="research-description">
            We turn research into practical nutrition solutions that make a
            difference in the lives of cancer patients.
          </p>
          <a className="research-link" href="#research-impact">
            Learn More <FiArrowRight aria-hidden="true" />
          </a>
        </div>

        <img loading="lazy"
          className="research-image"
          src={researchImage}
          alt="A researcher studying nutrition science through a microscope"
        />

        <div className="research-proof" id="research-impact">
          <ul className="research-stats">
            {researchStats.map((stat) => (
              <li className="research-stat" key={stat.value}>
                <ResearchIcon kind={stat.icon} />
                <div>
                  <strong>{stat.value}</strong>
                  <p>{stat.text}</p>
                </div>
              </li>
            ))}
          </ul>
          {!heroStandards && <Accreditations />}
        </div>
      </div>
    </section>
  );
};

export default Reseach;
