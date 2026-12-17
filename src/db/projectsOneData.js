const U = (id, w = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const projectsOneData = [
    {
        id: 1,
        title: 'E-Commerce Brand Redesign',
        categories: 'Web Development / Branding',
        imgSrc: U('photo-1460925895917-afdab827c52f'),
    },
    {
        id: 2,
        title: 'SaaS Dashboard UI',
        categories: 'Software Development / UI Design',
        imgSrc: U('photo-1551288049-bebda4e38f71'),
    },
    {
        id: 3,
        title: 'Social Media Campaign',
        categories: 'Digital Marketing / Content',
        imgSrc: U('photo-1611926653458-09294b3142bf'),
    },
    {
        id: 4,
        title: 'Product Launch Video',
        categories: 'Video Editing / Motion Graphics',
        imgSrc: U('photo-1574717024653-61fd2cf4d44d'),
    },
];
