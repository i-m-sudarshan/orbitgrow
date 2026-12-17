import React from 'react'
import Link from 'next/link'
import { servicesTwoData } from '@/db/servicesTwoData'
import ServiceCard from './serviceCard'
import SlideDown from '@/utils/animations/slideDown'
import SlideUp from '@/utils/animations/slideUp'
import VideoTestimonial from '../testimonial/videoTestimonial'

const ServicesTwo = () => {
    return (
        <section className="services services__2 py__130">
            <div className="container position-relative">
                <SlideDown className="d-lg-flex justify-content-between align-items-center services__title services__2_title">
                    <h1 className="title text-white">Services that solve real business problems</h1>
                    <p className="mt-4 mt-lg-0">
                        We work across the entire customer journey to help brands grow
                        through strategy, creative, and technology. Our team delivers
                        results you can measure.
                    </p>
                </SlideDown>
                {/*  */}
                <div className="services__wapper services__2_wapper">
                    <div className="row">
                        {servicesTwoData.slice(0, 3).map(({ description, id, imgSrc, title, slug }) => (
                            <SlideUp
                                key={id}
                                className="col-xl-4 col-md-6 mb-5 mb-xl-0"
                                delay={id}
                            >
                                <ServiceCard description={description} title={title} imgSrc={imgSrc} href={`/services/${slug}`} className={id === 2 ? 'two' : id === 3 ? 'three' : ''} />
                            </SlideUp>
                        ))}
                    </div>
                    <div className="row services__2_row">
                        <div className="col-12">
                            <p>
                                Want to explore everything we offer?
                                <Link href="/services"> View all services</Link>
                            </p>
                        </div>
                    </div>
                    <VideoTestimonial />
                </div>
            </div>
        </section>

    )
}

export default ServicesTwo