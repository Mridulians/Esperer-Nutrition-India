import { FiUserCheck, FiClipboard, FiPlusCircle, FiHeart } from "react-icons/fi";
import { FiArrowRight } from "react-icons/fi";
import serviceBackground from "../../../../assets/bgforServices.png";

const serviceItems = [
  {
    kind: "consult",
    title: "Clinician Consultations",
    description: "Expert guidance from oncology nutrition specialists.",
  },
  {
    kind: "meal",
    title: "Personalized Meal Plans",
    description: "Tailored to your medical and dietary needs.",
  },
  {
    kind: "symptom",
    title: "Symptom Management",
    description:
      "Help with side effects like nausea, fatigue, loss of appetite.",
  },
  {
    kind: "support",
    title: "Ongoing Support",
    description: "Continuous care throughout your recovery journey.",
  },
];

const icons = { consult: FiUserCheck, meal: FiClipboard, symptom: FiPlusCircle, support: FiHeart };
const ServiceIcon = ({ kind }) => { const Icon = icons[kind]; return <span className="service-icon" aria-hidden="true"><Icon /></span>; };

const Service = () => {
  return (
    <section
      className="services-section"
      id="services"
      aria-labelledby="services-title"
      style={{ "--services-background": `url(${serviceBackground})` }}
    >
      <div className="services-inner">
        <div className="services-intro">
          <p className="services-eyebrow">Our Services</p>
          <h2 id="services-title">
            Comprehensive Nutrition
            <br />
            Support for Cancer Care.
          </h2>
          <p className="services-description">
            From diagnosis to recovery, our nutrition solutions are designed to
            meet your needs at every stage of your journey.
          </p>
          <a className="services-link" href="#research">
            Explore All Services <FiArrowRight aria-hidden="true" />
          </a>
        </div>

        <ul className="services-list">
          {serviceItems.map((item) => (
            <li className="service-card" key={item.kind}>
              <ServiceIcon kind={item.kind} />
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Service;
