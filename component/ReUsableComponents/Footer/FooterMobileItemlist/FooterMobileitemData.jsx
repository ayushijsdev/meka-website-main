import { MdCall, MdMail } from 'react-icons/md';

export const listitemtitle = [
  { list: 'Service', href: '/service' },
  { list: 'Company', href: '/aboutMeka' },
  // { list: 'Portfolio', href: '/service' },
  // { list: 'Blog', href: '/service' },
];
export const itemcontent = [
  {
    names: [
      { name: 'IOS App Development', href: '/Ios-dev' },
      { name: 'Android App development', href: '/Android-dev' },
      { name: 'Flutter App Development', href: '/flutter-page' },
      { name: 'Web Development', href: '/web-dev' },
      { name: 'UI/UX Design', href: '/uiux-page' },
      { name: 'Quality Assurance', href: '/Ios-dev' },
      { name: 'DevOps Services', href: '/Ios-dev' },
    ],
  },
  {
    names: [
      { name: 'About Mekanism', href: '/aboutMeka' },
      { name: 'Career', href: '/career' },
      { name: 'FAQ', href: '/FqaSec' },
    ],
  },
  {
    names: [{ name: 'Projects', href: '/aboutMeka' }],
  },
  {
    names: [
      { name: 'Latest', href: '/aboutMeka' },
      { name: 'Client Guides', href: '/aboutMeka' },
      { name: 'Tech', href: '/aboutMeka' },
      { name: 'Design', href: '/aboutMeka' },
    ],
  },
];
export const ofcmobilecontent = [
  {
    header: 'Office',
    lists: [
      {
        contents: [
          {
            list: '813-814, 8th Floor, B-Block, Shilp Corporate Park, Rajpath Rangoli Rd, PRL Colony, Thaltej, Ahmedabad, Gujarat 380054',
          },
        ],
      },
    ],
  },
  {
    header: 'Contact',
    lists: [
      {
        icon: <MdMail />,
        contents: [
          {
            list: 'management@mekanism.cc',
          },
          {
            list: 'jobs@mekanism.cc',
          },
        ],
      },
      {
        icon: <MdCall />,
        contents: [
          {
            list: '+91 73056 62131',
          },
          {
            list: '+91 87545 61554',
          },
        ],
      },
    ],
  },
];
