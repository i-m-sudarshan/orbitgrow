import React from 'react'
import SlideUp from '@/utils/animations/slideUp'
import Link from 'next/link'

const AboutStory = () => {
    return (
        <section className="about__story py__130">
            <div className="container">
                <div className="row align-items-center">
                    <SlideUp className="col-lg-6 mb-5 mb-lg-0">
                        <div className="about__story_img">
                            <img
                                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
                                alt="Our team at work"
                                className="w-100"
                                style={{ borderRadius: '16px', objectFit: 'cover', maxHeight: '450px' }}
                            />
                        </div>
                    </SlideUp>
                    <SlideUp className="col-lg-6" delay={2}>
                        <div style={{ paddingLeft: '20px' }}>
                            <span style={{
                                display: 'inline-block',
                                fontSize: '12px',
                                fontWeight: 700,
                                letterSpacing: '2.5px',
                                textTransform: 'uppercase',
                                color: 'var(--btn-clr)',
                                background: 'rgba(242, 211, 129, 0.12)',
                                padding: '6px 16px',
                                borderRadius: '30px',
                                marginBottom: '18px',
                            }}>Our Story</span>
                            <h2 className="t__54" style={{ marginBottom: '24px' }}>
                                Built by people who care about your growth
                            </h2>
                            <p style={{ color: '#6e6f75', lineHeight: '28px', marginBottom: '16px' }}>
                                OrbitGrow started with a simple belief: small businesses deserve the same quality
                                of design, development, and marketing that big companies get. We are a tight-knit
                                team of designers, developers, and marketers who love building things that work.
                            </p>
                            <p style={{ color: '#6e6f75', lineHeight: '28px', marginBottom: '16px' }}>
                                We do not try to be everything to everyone. Instead, we focus on five core services
                                and do them really well. Every project gets our full attention, whether it is a
                                landing page or a full-scale marketing campaign.
                            </p>
                            <p style={{ color: '#6e6f75', lineHeight: '28px', marginBottom: '30px' }}>
                                What sets us apart is how we work with you. We keep things transparent,
                                communicate clearly, and treat your budget like it is our own. No fluff, no
                                jargon, just honest work that delivers results.
                            </p>
                            <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
                                <div>
                                    <h3 style={{ fontSize: '36px', fontWeight: 700, color: 'var(--main-clr)', marginBottom: '4px' }}>30+</h3>
                                    <p style={{ color: '#6e6f75', fontSize: '14px' }}>Clients served</p>
                                </div>
                                <div>
                                    <h3 style={{ fontSize: '36px', fontWeight: 700, color: 'var(--main-clr)', marginBottom: '4px' }}>5</h3>
                                    <p style={{ color: '#6e6f75', fontSize: '14px' }}>Core services</p>
                                </div>
                                <div>
                                    <h3 style={{ fontSize: '36px', fontWeight: 700, color: 'var(--main-clr)', marginBottom: '4px' }}>24hr</h3>
                                    <p style={{ color: '#6e6f75', fontSize: '14px' }}>Response time</p>
                                </div>
                            </div>
                        </div>
                    </SlideUp>
                </div>

                {/* Values Section */}
                <div className="row mt-5 pt-5">
                    <SlideUp className="col-12 text-center mb-5">
                        <span style={{
                            display: 'inline-block',
                            fontSize: '12px',
                            fontWeight: 700,
                            letterSpacing: '2.5px',
                            textTransform: 'uppercase',
                            color: 'var(--btn-clr)',
                            background: 'rgba(242, 211, 129, 0.12)',
                            padding: '6px 16px',
                            borderRadius: '30px',
                            marginBottom: '18px',
                        }}>How We Work</span>
                        <h2 className="t__54">Values that guide every project</h2>
                    </SlideUp>
                    {[
                        {
                            icon: 'fa-solid fa-bullseye',
                            title: 'Results First',
                            desc: 'We measure success by your outcomes, not our output. Every decision we make is tied to a business goal that matters to you.',
                        },
                        {
                            icon: 'fa-solid fa-comments',
                            title: 'Clear Communication',
                            desc: 'No disappearing acts. You will always know what we are working on, what is coming next, and where your budget is going.',
                        },
                        {
                            icon: 'fa-solid fa-bolt',
                            title: 'Fast Execution',
                            desc: 'We move quickly without cutting corners. Tight deadlines do not scare us because we plan well and stay focused.',
                        },
                        {
                            icon: 'fa-solid fa-handshake',
                            title: 'Long-term Partnership',
                            desc: 'We are not here for a quick project and goodbye. We build relationships and grow alongside our clients over time.',
                        },
                    ].map((value, i) => (
                        <SlideUp key={i} className="col-lg-3 col-md-6 mb-4" delay={i + 1}>
                            <div style={{
                                background: 'var(--main-clr)',
                                borderRadius: '16px',
                                padding: '36px 28px',
                                height: '100%',
                                transition: 'transform 0.3s ease',
                            }}>
                                <i className={value.icon} style={{
                                    fontSize: '28px',
                                    color: 'var(--btn-clr)',
                                    marginBottom: '20px',
                                    display: 'block',
                                }} />
                                <h4 style={{ color: '#fff', fontSize: '20px', fontWeight: 600, marginBottom: '12px' }}>
                                    {value.title}
                                </h4>
                                <p style={{ color: 'var(--grayWhite-clr)', fontSize: '14px', lineHeight: '24px', opacity: 0.9 }}>
                                    {value.desc}
                                </p>
                            </div>
                        </SlideUp>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default AboutStory
