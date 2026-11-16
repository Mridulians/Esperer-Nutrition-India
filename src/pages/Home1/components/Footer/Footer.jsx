import { FiPhone, FiMail, FiMapPin, FiLinkedin, FiInstagram, FiYoutube } from "react-icons/fi";
import { FiArrowRight } from "react-icons/fi";
import contactBackground from '../../../../assets/getInTouchbg.png'
import footerBackground from '../../../../assets/footerBgImg.png'
import logo from '../../../../assets/Logo.png'

const contactIcons = { phone: FiPhone, email: FiMail, location: FiMapPin };
const ContactIcon = ({ kind }) => { const Icon = contactIcons[kind]; return <span className="contact-icon" aria-hidden="true"><Icon /></span>; };
const socialIcons = { linkedin: FiLinkedin, instagram: FiInstagram, youtube: FiYoutube };
const SocialIcon = ({ network }) => { const Icon = socialIcons[network]; return <Icon aria-hidden="true" />; };

const Footer = () => {
	return (
		<>
			<section
				className="contact-section"
				id="contact"
				aria-labelledby="contact-title"
				style={{ '--contact-background': `url(${contactBackground})` }}
			>
				<div className="contact-inner">
					<div className="contact-copy">
						<p className="contact-eyebrow">Get in Touch</p>
						<h2 id="contact-title">Let’s Build a<br />Healthier Future Together</h2>
						<p className="contact-description">
							Have questions or need guidance? Our team is here to support you at every step.
						</p>
						<a className="contact-explore" href="#about">
							Explore More <FiArrowRight aria-hidden="true" />
						</a>
					</div>

					<form
						className="contact-form"
						action="mailto:hello@esperernutrition.com"
						method="post"
						encType="text/plain"
					>
						<label className="visually-hidden" htmlFor="contact-name">Full Name</label>
						<input id="contact-name" name="name" type="text" placeholder="Full Name *" autoComplete="name" required />
						<label className="visually-hidden" htmlFor="contact-email">Email Address</label>
						<input id="contact-email" name="email" type="email" placeholder="Email Address *" autoComplete="email" required />
						<label className="visually-hidden" htmlFor="contact-phone">Phone Number</label>
						<input id="contact-phone" name="phone" type="tel" placeholder="Phone Number *" autoComplete="tel" required />
						<label className="visually-hidden" htmlFor="contact-message">Your Message</label>
						<textarea id="contact-message" name="message" placeholder="Your Message *" rows="3" required />
						<button className="contact-submit" type="submit">
							Send Message <FiArrowRight aria-hidden="true" />
						</button>
					</form>

					<address className="contact-details">
						<a className="contact-detail" href="tel:+919876543210">
							<ContactIcon kind="phone" />
							<span><strong>+91 98765 43210</strong><small>Mon – Sat, 9 AM – 6 PM</small></span>
						</a>
						<a className="contact-detail" href="mailto:hello@esperernutrition.com">
							<ContactIcon kind="email" />
							<span><strong>hello@esperernutrition.com</strong></span>
						</a>
						<a className="contact-detail" href="https://maps.google.com/?q=New+Delhi,+India" target="_blank" rel="noreferrer">
							<ContactIcon kind="location" />
							<span><strong>New Delhi, India</strong></span>
						</a>
						<div className="contact-socials" aria-label="Social media">
							<a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><SocialIcon network="linkedin" /></a>
							<a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><SocialIcon network="instagram" /></a>
							<a href="https://www.youtube.com/" target="_blank" rel="noreferrer" aria-label="YouTube"><SocialIcon network="youtube" /></a>
						</div>
					</address>
				</div>
			</section>

			<footer
				className="site-footer"
				id="site-footer"
				style={{ '--footer-background': `url(${footerBackground})` }}
			>
				<div className="footer-inner">
					<div className="footer-main">
						<nav className="footer-links" aria-label="Footer navigation">
							<h2>Quick Links</h2>
							<a href="#home">Home</a>
							<a href="#about">About Us</a>
							<a href="#services">Our Services</a>
							<a href="#products">Products &amp; Solutions</a>
							<a href="#resources">Resources</a>
							<a href="#contact">Contact</a>
						</nav>

						<a className="footer-brand" href="#home" aria-label="Esperer Nutrition home">
							<span className="footer-logo-window"><img src={logo} alt="" /></span>
							<span className="footer-brand-leaf" aria-hidden="true" />
							<span className="footer-tagline">Better Nutrition. Brighter Tomorrows.</span>
						</a>

						<div className="footer-newsletter">
							<h2>Stay Connected</h2>
							<p>Subscribe to our newsletter for nutrition tips, research updates and more.</p>
							<form action="mailto:hello@esperernutrition.com" method="post" encType="text/plain">
								<label className="visually-hidden" htmlFor="newsletter-email">Your email address</label>
								<input id="newsletter-email" name="email" type="email" placeholder="Your email address" autoComplete="email" required />
								<button type="submit" aria-label="Subscribe by email"><FiArrowRight aria-hidden="true" /></button>
							</form>
						</div>
					</div>

					<div className="footer-legal">
						<p>© {new Date().getFullYear()} Esperer Nutrition. All rights reserved.</p>
						<div>
							<a href="#privacy">Privacy Policy</a>
							<span aria-hidden="true">|</span>
							<a href="#terms">Terms &amp; Condition</a>
						</div>
					</div>
				</div>
			</footer>
		</>
	)
}

export default Footer
