import Link from 'next/link'
import React from 'react'

const ServiceCard = ({ imgSrc, title, description, className, href = "/service-details" }) => {
    return (
        <div className={`service__card services__2_card ${className ?? ""}`}>
            <img src={imgSrc} alt={title} />
            <h3 className="t__28">{title}</h3>
            <p>{description}</p>
            <Link href={href} className="d-flex align-items-center">
                <span>View More Details</span>
                <i className="fa-solid fa-arrow-right"></i>
            </Link>
        </div>
    )
}

export default ServiceCard