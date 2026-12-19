import React from 'react'
import { IMAGES } from '../constants/theme'
import { Link } from 'react-router-dom'

const Footer2 = () => {
	// Fetch the current year dynamically
	const currentYear = new Date().getFullYear();

	return (
		<>
			<footer className="site-footer style-1" id="footer">

				<div className="container">
					<div className="row">
						<div className="col-lg-5 aos-item" data-aos="fade-left" data-aos-duration="1000" data-aos-delay="200">
							<div className="footer-bg" style={{ backgroundImage: `url(${IMAGES.footerBgimg})` }}></div>
						</div>
						<div className="col-lg-7">
							<div className="footer-top">
								<div className="row">
									<div className="col-md-12 aos-item" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="200">
										<div className="footer-logo logo-light">
											<Link to="/" aria-label="Home"><img src={IMAGES.footerLogoImg} alt="Footer Logo" /></Link>
										</div>
									</div>
									<div className="col-md-5 col-sm-6 aos-item" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="400">
										<div className="widget widget_services">
											<h4 className="footer-title">Useful Links</h4>
											<ul>
												<li><Link to="/">Home</Link></li>
												<li><Link to="/about-us">About Us</Link></li>
												<li><Link to="/pricing">Pricing</Link></li>
												<li><Link to="/services">Services</Link></li>
												<li><Link to="/portfolio">Portfolio</Link></li>
												<li><Link to="/contact-us">Contact Us</Link></li>
											</ul>
										</div>
										<div className="widget widget_services">
											<h4 className="footer-title">Locations</h4>
											<ul>
												<li><Link to="/interior-designers-mira-road">Mira Road</Link></li>
												<li><Link to="/interior-designers-andheri">Andheri</Link></li>
												<li><Link to="/interior-designers-bandra">Bandra</Link></li>
												<li><Link to="/interior-designers-powai">Powai</Link></li>
												<li><Link to="/interior-designers-thane">Thane</Link></li>
											</ul>
										</div>
									</div>
									<div className="col-md-7 col-sm-6 aos-item" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="600">
										<div className="widget widget_about">
											<h4 className="footer-title">About Us</h4>
											<p>Interior design and turnkey contracting in Mumbai since 2009. We handle full home interiors, modular kitchens, custom furniture, painting and civil work, with a fixed quote and a written warranty. Our office and workshop are in Mira Road East.</p>
											<h6 style={{ color: 'white' }}>Tel: <a href="tel:+919987241424" style={{ color: 'inherit' }}>+91 998 724 1424</a></h6>
											<h6 style={{ color: 'white' }}>Email: hello@interiorsinmumbai.com </h6>
											<ul className="social-list style-1">
												<li><Link to={process.env.REACT_APP_FACEBOOK_URL || "https://www.facebook.com/interiorsinmumbai"} target="_blank" aria-label="Facebook"><i className="fab fa-facebook-f"></i></Link></li>
												<li><Link to={process.env.REACT_APP_INSTAGRAM_URL || "https://www.instagram.com/interiorsinmumbai"} target="_blank" aria-label="Instagram"><i className="fab fa-instagram"></i></Link></li>
												<li><Link to={process.env.REACT_APP_TWITTER_URL || "https://twitter.com/interiorsinmumbai"} target="_blank" aria-label="Twitter"><i className="fab fa-twitter"></i></Link></li>
												<li><Link to={process.env.REACT_APP_YOUTUBE_URL || "https://www.youtube.com/@interiorsinmumbai"} target="_blank" aria-label="YouTube"><i className="fab fa-youtube"></i></Link></li>
												<li><Link to={process.env.REACT_APP_WHATSAPP_URL || "https://wa.me/919987241424?text=Hi,%20I%20am%20contacting%20you%20from%20interiors%20in%20mumbai%20Website."} target="_blank" aria-label="WhatsApp"><i className="fab fa-whatsapp"></i></Link></li>
											</ul>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
				<div className="footer-bottom">
					<div className="container">
						<div className="row align-items-center">
							<div className="col-md-6 text-center text-md-start">
								<span className="copyright-text">Copyright © {currentYear} <Link to="https://interiorsinmumbai.com/" className="text-primary" target="_blank">Interiors in Mumbai</Link> All rights reserved.</span>
							</div>
							<div className="col-md-6 text-center text-md-end">
								<ul className="footer-link d-inline-block">
									<li><Link to="/privacy-policy" >Privacy Policy</Link></li>
									<li><Link to="/privacy-policy">Terms &amp; Condition</Link></li>
								</ul>
							</div>
						</div>
					</div>
				</div>
			</footer>
		</>
	)
}

export default Footer2
