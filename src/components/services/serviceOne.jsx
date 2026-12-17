import React from 'react'
import { servicesOneData } from '@/db/servicesOneData'
import AboutCounter from '../about/aboutCounter'
import SlideDown from '@/utils/animations/slideDown'
import SlideUp from '@/utils/animations/slideUp'
import Link from 'next/link'

const ServiceOne = () => {
    return (
        <section className="services py__130" id="services">
            <div className="container position-relative">
                {/* Title */}
                <SlideDown className="d-lg-flex justify-content-between align-items-center services__title">
                    <h1 className="title">Services that solve real business problems</h1>
                    <Link href={"/services"} className="common__btn mt-4 mt-lg-0">
                        <span>View All Services</span>
                        <i className="fa-solid fa-arrow-right"></i>
                    </Link>
                </SlideDown>
                {/* Title */}
                {/*  */}
                <div className="services__wapper">
                    <div className="services__wapper_list">
                        {servicesOneData.map((service) => (

                            <SlideUp delay={service.id} key={service.id}>
                                <Link href={`/services/${service.slug}`} className="service__name">
                                    <sup>{`0${service.id}`}</sup>
                                    {service.title}
                                </Link>

                                <p className="describe">{service.description}</p>
                                <Link href={`/services/${service.slug}`} className="icon">
                                    <img src="/icons/arrow-up-right-yellow.svg" alt="yellow arrow" className="yellow" />
                                    <img src="/icons/arrow-up-rignt-black.svg" alt="black arrow" className="black" />
                                </Link>
                            </SlideUp>

                        ))}
                    </div>
                </div>
                <AboutCounter />
            </div>
        </section>

    )
}

export default ServiceOne