import PageTitle from '@/components/pageTitle'
import AboutOne from '@/components/about/aboutOne'
import ProjectsOne from '@/components/projects/projectsOne'
import TestimonialTwo from '@/components/testimonial/testimonialTwo'
import HomeBlog from '@/components/blogs/homeBlog'
import AboutStory from '@/components/about/aboutStory'
import React from 'react'

const About = () => {
    return (
        <>
            <PageTitle title={"About Us"} currentPage={"About Us"} />
            <AboutOne />
            <AboutStory />
            <ProjectsOne />
            {/* <TestimonialTwo /> */}
            <HomeBlog />
        </>
    )
}

export default About