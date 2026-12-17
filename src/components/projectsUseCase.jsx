import SlideUp from '@/utils/animations/slideUp'
import Link from 'next/link'
import React from 'react'

const ProjectsUseCase = () => {
    return (
        <SlideUp className="projects__usecase">
            <div className="row align-items-center">
                <div className="col-lg-6">
                    <div className="projects__usecase_content">
                        <h3 className="t__54">
                            We turn ideas into products people actually use
                        </h3>
                        <p className="pt__50">
                            Whether it is a landing page that converts, a brand identity
                            that sticks, or a campaign that reaches the right people, we
                            focus on work that makes a real difference for your business.
                        </p>
                        <p className="para2">
                            Every project starts with understanding your goals, your
                            audience, and what success looks like for you. No fluff, no
                            filler, just thoughtful execution.
                        </p>
                        <Link href={"/contact"} className="common__btn">
                            <span>Get Started Now</span>
                            <i className="fa-solid fa-arrow-right"></i>
                        </Link>
                    </div>
                </div>
                <div className="col-lg-6 mt-5 mt-lg-0">
                    <div>
                        <img
                            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80"
                            alt="Team collaboration"
                            className="projects__usecase_img"
                        />
                    </div>
                </div>
            </div>
        </SlideUp>
    )
}

export default ProjectsUseCase