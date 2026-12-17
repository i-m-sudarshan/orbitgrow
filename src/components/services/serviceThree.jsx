import React from 'react'
import ServiceCard from './serviceCard'
import { servicesTwoData } from '@/db/servicesTwoData'
import SlideUp from '@/utils/animations/slideUp'

const ServiceThree = () => {
    return (
        <section className="services all__services py__130">
            <div className="container">
                <div className="row">
                    {servicesTwoData.map(({ description, id, imgSrc, title, slug }) => (
                        <SlideUp
                            key={id}
                            className="col-xl-4 col-md-6 mb-5"
                            delay={id}
                        >
                            <ServiceCard description={description} title={title} imgSrc={imgSrc} href={`/services/${slug}`} />
                        </SlideUp>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default ServiceThree