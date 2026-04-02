import { Book1, BriefCase, List, Meka, Paint, Tech } from 'icons/icons';

export const blogheaderdata = [
  {
    href: '/blog/latest',
    img: <List className='icon' />,
    title: 'Latest',
    info: 'Recently published blog posts on various topics',
  },
  {
    href: '/blog/client_guides',
    img: <Book1 className='icon' />,
    title: 'Client Guides',
    info: 'Posts telling about tech stuff in plain English',
  },
  {
    href: '/blog/technologies',
    img: <Tech className='icon' />,
    title: 'Tech',
    info: 'Posts telling about tech stuff in plain English',
  },
  {
    href: '/blog/uiuxdesign',
    img: <Paint className='icon' />,
    title: 'Design',
    info: 'Guides to building beautiful Ul and convenient UX',
  },

  {
    href: '/blog/casestudies',
    img: <BriefCase className='icon' />,
    title: 'Case Studies',
    info: 'Cases from real projects explained in great detail',
  },

  {
    href: '/blog/mekanism',
    img: <Meka className='icon' />,
    title: 'Mekanism',
    info: 'Company news, awards, and achievements',
  },
];
