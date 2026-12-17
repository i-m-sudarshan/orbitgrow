'use client'
import SlideUp from '@/utils/animations/slideUp'
import React, { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'

const ContactInfo = () => {
    const formRef = useRef(null)
    const [status, setStatus] = useState('idle') // idle | sending | success | error
    const [errorMsg, setErrorMsg] = useState('')

    const handleSubmit = async (e) => {
        e.preventDefault()
        setStatus('sending')
        setErrorMsg('')

        // Set the hidden time field
        const timeInput = formRef.current.querySelector('input[name="time"]')
        if (timeInput) {
            timeInput.value = new Date().toLocaleString('en-US', {
                dateStyle: 'medium',
                timeStyle: 'short',
            })
        }

        const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID
        const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID
        const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY

        if (!serviceId || !templateId || !publicKey) {
            setStatus('error')
            setErrorMsg('EmailJS is not configured. Please add your credentials to .env')
            return
        }

        try {
            await emailjs.sendForm(serviceId, templateId, formRef.current, publicKey)
            setStatus('success')
            formRef.current.reset()
        } catch (err) {
            setStatus('error')
            setErrorMsg(err?.text || 'Something went wrong. Please try again.')
        }
    }

    return (
        <section className="contact">
            <div className="container">
                <div className="row justify-content-between align-items-center">
                    <SlideUp className="col-lg-4">
                        <div className="location">
                            <h3 className="t__54">Contact Us</h3>
                            <p className="location__disc">
                                Have a project in mind or just want to say hello? Drop us a message and we will get back to you within 24 hours.
                            </p>
                            <ul>
                                <li>
                                    <img src="/icons/location.svg" alt="img" />
                                    <div>
                                        <b>Location:</b>
                                        <p>Kathmandu, Nepal</p>
                                    </div>
                                </li>
                                <li>
                                    <img src="/icons/phone.svg" alt="img" />
                                    <div>
                                        <b>Call Us:</b>
                                        <p>+977 9867702945</p>
                                    </div>
                                </li>
                                <li>
                                    <img src="/icons/email1.svg" alt="img" />
                                    <div>
                                        <b>Email Us:</b>
                                        <p>orbitgrow@gmail.com</p>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </SlideUp>
                    <SlideUp className="col-lg-8 mt-5 mt-lg-0" >
                        <div className="contact__form">
                            <h5 className="t__28">Send Us a Message</h5>
                            <form ref={formRef} onSubmit={handleSubmit}>
                                <div className="row">
                                    <div className="col-md-6">
                                        <input
                                            type="text"
                                            name="name"
                                            placeholder="Your Name"
                                            required
                                        />
                                    </div>
                                    <div className="col-md-6">
                                        <input
                                            type="email"
                                            name="email"
                                            placeholder="Your Email"
                                            required
                                        />
                                    </div>
                                    <div className="col-md-6">
                                        <input
                                            type="tel"
                                            name="phone"
                                            placeholder="Phone Number (optional)"
                                        />
                                    </div>
                                    <div className="col-md-6">
                                        <select
                                            name="service"
                                            defaultValue=""
                                            style={{
                                                width: '100%',
                                                padding: '14px 20px',
                                                border: '1px solid #e3e3e3',
                                                borderRadius: '10px',
                                                fontSize: '15px',
                                                color: '#6e6f75',
                                                backgroundColor: '#fff',
                                                marginTop: '20px',
                                                outline: 'none',
                                                appearance: 'auto',
                                                cursor: 'pointer',
                                            }}
                                        >
                                            <option value="" disabled>Select a service</option>
                                            <option value="SEO & Ads Marketing">SEO & Ads Marketing</option>
                                            <option value="Digital Marketing">Digital Marketing</option>
                                            <option value="Graphic Designing">Graphic Designing</option>
                                            <option value="Video Editing">Video Editing</option>
                                            <option value="Software & Web Development">Software & Web Development</option>
                                            <option value="Other">Other</option>
                                        </select>
                                    </div>
                                    <input type="hidden" name="time" />
                                    <div className="col-12">
                                        <textarea
                                            name="message"
                                            placeholder="Tell us about your project..."
                                            required
                                        />
                                    </div>
                                    <div>
                                        <button
                                            type="submit"
                                            className="common__btn"
                                            disabled={status === 'sending'}
                                            style={{ opacity: status === 'sending' ? 0.7 : 1 }}
                                        >
                                            {status === 'sending' ? 'Sending...' : 'Send Your Message'}
                                            <img src="/icons/arrow-up-right.svg" alt="img" />
                                        </button>
                                    </div>

                                    {/* Success / Error feedback */}
                                    {status === 'success' && (
                                        <div className="col-12 mt-3">
                                            <div style={{
                                                padding: '14px 20px',
                                                background: 'rgba(65, 121, 114, 0.1)',
                                                borderRadius: '10px',
                                                color: 'var(--main-clr)',
                                                fontWeight: 500,
                                                fontSize: '15px',
                                            }}>
                                                <i className="fa-solid fa-check-circle" style={{ marginRight: '8px' }} />
                                                Message sent successfully! We will get back to you soon.
                                            </div>
                                        </div>
                                    )}
                                    {status === 'error' && (
                                        <div className="col-12 mt-3">
                                            <div style={{
                                                padding: '14px 20px',
                                                background: 'rgba(220, 53, 69, 0.1)',
                                                borderRadius: '10px',
                                                color: '#dc3545',
                                                fontWeight: 500,
                                                fontSize: '15px',
                                            }}>
                                                <i className="fa-solid fa-exclamation-circle" style={{ marginRight: '8px' }} />
                                                {errorMsg}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </form>
                        </div>
                    </SlideUp>
                </div>
            </div>
        </section>

    )
}

export default ContactInfo