import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'

const Footer = () => {
    const location = usePathname()
    return (
        <footer className="footer">
            <div className="container">
                {/* Ready to Get Started CTA */}
                {!location.startsWith("/services") && <div className="subscribe">
                    <div className="row align-items-center">
                        <div className="col-lg-8">
                            <h2>Ready to get started?</h2>
                            <p style={{ color: 'var(--grayWhite-clr)', opacity: 0.9, marginTop: '12px', maxWidth: '540px' }}>
                                Let's bring your vision to life. Whether you need a new website, a marketing strategy, or a complete brand overhaul, our team is here to help.
                            </p>
                        </div>
                        <div className="col-lg-4 mt-4 mt-lg-0 d-flex flex-column align-items-lg-end align-items-start gap-3">
                            <Link href="/contact" className="common__btn" style={{ backgroundColor: 'var(--btn-clr)', color: 'var(--secondary-clr)', borderColor: 'var(--btn-clr)' }}>
                                <span>Contact Us</span>
                                <i className="fa-solid fa-arrow-right"></i>
                            </Link>
                            <Link href="/services" style={{ color: 'var(--grayWhite-clr)', fontSize: '14px', fontWeight: 500, display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                                View all services <i className="fa-solid fa-arrow-right" style={{ fontSize: '11px' }}></i>
                            </Link>
                        </div>
                    </div>
                </div>}
                {/* Ready to Get Started CTA */}
                {/* -------Logo and socal icon */}
                <div className="row footer__lo_co">

                    <div className="col-12">

                        {location.startsWith("/services") && <div style={{ paddingTop: "60px" }}></div>}
                        <div className="d-flex justify-content-center">

                            <Link href={"#"} className="d-flex align-items-center footer__logo">
                                <img src="/images/logo_white.svg" alt="img" />
                                <h5>OrbitGrow</h5>
                            </Link>
                        </div>
                        <ul className="d-flex justify-content-center gap-3 footer__socal">
                            <li>
                                <Link href={"#"}>
                                    <i className="fa-brands fa-facebook-f" />
                                </Link>
                            </li>
                            <li>
                                <Link href={"#"}>
                                    <i className="fa-brands fa-pinterest-p" />
                                </Link>
                            </li>
                            <li>
                                <Link href={"#"}>
                                    <i className="fa-brands fa-instagram" />
                                </Link>
                            </li>
                            <li>
                                <Link href={"#"}>
                                    <i className="fa-brands fa-twitter" />
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>
                {/* -------Logo and socal icon */}
                <hr className="footer__border" />
                {/* ---- Info */}
                <div className="row footer__info">
                    <div className="col-lg-4 col-md-6 mb-5 mb-lg-0">
                        <div className="footer__info_address">
                            <h3 className="footer__info_group">Address</h3>
                            <p>2096 New Market, New Road North West Bengal, NY, USA</p>
                        </div>
                    </div>
                    <div className="col-lg-3 col-md-6 mb-5 mb-lg-0">
                        <div>
                            <h3 className="footer__info_group">Our Contact</h3>
                            <ul className="footer__info_contact">
                                <li>
                                    <img src="/icons/Frame5.svg" alt="img" />
                                    <p>orbitgrow@gmail.com</p>
                                </li>
                                <li>
                                    <img src="/icons/Frame6.svg" alt="img" />
                                    <p>+977 9867702945</p>
                                </li>
                                <li>
                                    <img src="/icons/Frame7.svg" alt="img" />
                                    <p>Mon - Fri 10:00 - 18:00</p>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="col-lg-3 col-md-6 mb-5 mb-lg-0">
                        <div>
                            <h3 className="footer__info_group">Quick Links</h3>
                            <ul>
                                <li>
                                    <Link href={"#"}>Home</Link>
                                </li>
                                <li>
                                    <Link href={"#"}>Our All Services</Link>
                                </li>
                                <li>
                                    <Link href={"#"}>About OrbitGrow</Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="col-lg-2 col-md-6 mb-5 mb-lg-0">
                        <div>
                            <h3 className="footer__info_group">Help</h3>
                            <ul>
                                <li>
                                    <Link href={"#"}>Contact Us</Link>
                                </li>
                                <li>
                                    <Link href={"#"}>FAQ's</Link>
                                </li>
                                <li>
                                    <Link href={"#"}>Privacy Pllicy</Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
                {/* ---- Info */}
                <div className="row footer__copyright">
                    <div className="col-12">
                        <hr className="footer__border" />
                        <p className="text-center">
                            © Copyright 2025 All Rights Reserved by <Link href={"#"}>OrbitGrow</Link>
                        </p>
                    </div>
                </div>
            </div>
        </footer>

    )
}

export default Footer
