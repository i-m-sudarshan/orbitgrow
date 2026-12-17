import React from 'react'
import { projectsOneData } from '@/db/projectsOneData'
import ProjectsUseCase from '../projectsUseCase'
import SlideDown from '@/utils/animations/slideDown'
import SlideUp from '@/utils/animations/slideUp'

const ProjectsOne = ({ isProjectUseCaseShow }) => {
    return (
        <section className="projects py__130">
            <div className="container">
                {/* title Start */}
                <SlideDown className="d-lg-flex justify-content-between align-items-center projects__title">
                    <h1 className="title">Work we are proud of</h1>
                </SlideDown>
                {/* title End */}
                <div className="projects__wapper">
                    {
                        projectsOneData.map(({ categories, id, imgSrc, title }) => {
                            return (
                                <SlideUp delay={id} key={id} className="projects__wapper_card">
                                    <div className="prj__img-wrap"><img src={imgSrc} alt={title} /></div>
                                    <div>
                                        <span className="prj__title t__28">{title}</span>
                                        <p className="project__group">{categories}</p>
                                    </div>
                                </SlideUp>
                            )
                        })
                    }

                </div>
                {
                    isProjectUseCaseShow &&
                    <ProjectsUseCase />
                }
            </div>
        </section>

    )
}

export default ProjectsOne