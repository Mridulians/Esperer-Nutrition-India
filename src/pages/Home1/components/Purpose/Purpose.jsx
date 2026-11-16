import { FiPlusCircle, FiActivity, FiUser, FiClipboard } from "react-icons/fi";
import { FiArrowRight } from "react-icons/fi";
import foodImage from '../../../../assets/nutrition.jpg'
import leafImage from '../../../../assets/leaf_bg_removed.png'

const scienceItems = [
	{
		icon: 'clinical',
		title: 'Clinical Expertise',
		description: 'Guided by oncology nutrition specialists.',
	},
	{
		icon: 'research',
		title: 'Research Driven',
		description: 'Backed by the latest scientific evidence.',
	},
	{
		icon: 'personalized',
		title: 'Personalized Plans',
		description: 'Built around your unique needs.',
	},
	{
		icon: 'outcomes',
		title: 'Better Outcomes',
		description: 'Improved strength, tolerance and quality of life.',
	},
]

const icons = { clinical: FiPlusCircle, research: FiActivity, personalized: FiUser, outcomes: FiClipboard };
const ScienceIcon = ({ name }) => { const Icon = icons[name]; return <span className="science-icon" aria-hidden="true"><Icon /></span>; };

const Purpose = () => {
	return (
		<section className="purpose-section" id="about" aria-labelledby="purpose-title">
			<div className="purpose-inner">
				<div className="purpose-copy">
					<p className="purpose-eyebrow">Our Purpose</p>
					<h2 id="purpose-title">Nutrition as Part<br />of Treatment.</h2>
					<p className="purpose-description">
						We combine clinical expertise, research and personalized care to create nutrition solutions for better outcomes in cancer care.
					</p>
					<a className="purpose-link" href="#services">
						Learn More <FiArrowRight aria-hidden="true" />
					</a>
					<img className="purpose-leaf" src={leafImage} alt="" />
				</div>

				<img loading="lazy"
					className="purpose-food-image"
					src={foodImage}
					alt="A colorful bowl of vegetables, chickpeas and grains"
				/>

				<div className="science-panel" id="products">
					<p className="purpose-eyebrow">Our Science</p>
					<h2 className="science-title">The Right Nutrition.<br />At Every Stage.</h2>
					<ul className="science-list">
						{scienceItems.map((item) => (
							<li className="science-item" key={item.title}>
								<ScienceIcon name={item.icon} />
								<div>
									<h3>{item.title}</h3>
									<p>{item.description}</p>
								</div>
							</li>
						))}
					</ul>
				</div>
			</div>
		</section>
	)
}

export default Purpose
