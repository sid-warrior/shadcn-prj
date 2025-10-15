type Project = {
  name: string
  description: string
  link: string
  image: string
  id: string
}

type WorkExperience = {
  company: string
  title: string
  start: string
  end: string
  id: string
}



type SocialLink = {
  label: string
  link: string
}

export const PROJECTS: Project[] = [
  {
    name: 'Valora Crypto Marketplace',
    description:
      'Valora Crypto Marketplace: Your trusted gateway to the crypto economy. ',
    link: 'https://crypto-valora.netlify.app/',
    image:
      'https://www.google.com/imgres?q=monkeytype&imgurl=https%3A%2F%2Fmonkeytype.com%2Fimages%2Fmtsocial.png&imgrefurl=https%3A%2F%2Fmonkeytype.com%2F&docid=bx_XwV4X3_c4PM&tbnid=jgKy6D0AQCVAzM&vet=12ahUKEwjwyLmvgaGQAxUo7zgGHcpaMOEQM3oECCAQAA..i&w=512&h=256&hcb=2&ved=2ahUKEwjwyLmvgaGQAxUo7zgGHcpaMOEQM3oECCAQAA',
    id: 'project1',
  },
  {
    name: 'Too Do List App',
    description: 'Minimal and aesthetic too do list web app.with the modern UI.',
    link: 'https://likhle-list.netlify.app/',
    image:
      'https://www.google.com/imgres?q=monkeytype&imgurl=https%3A%2F%2Fmonkeytype.com%2Fimages%2Fmtsocial.png&imgrefurl=https%3A%2F%2Fmonkeytype.com%2F&docid=bx_XwV4X3_c4PM&tbnid=jgKy6D0AQCVAzM&vet=12ahUKEwjwyLmvgaGQAxUo7zgGHcpaMOEQM3oECCAQAA..i&w=512&h=256&hcb=2&ved=2ahUKEwjwyLmvgaGQAxUo7zgGHcpaMOEQM3oECCAQAA',
    id: 'project2',
  },
]

export const WORK_EXPERIENCE: WorkExperience[] = [
  {
    company: 'Freelancing',
    title: 'Graphic Designer',
    start: '2025',
    end: 'Present',
    id: 'work1',
  },
  
  {
    company: 'Panjab University',
    title: 'Bachelor of Computer Applications',
    start: '2022',
    end: '2025',
    id: 'work3',
  },
]



export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'Github',
    link: 'https://github.com/sid-warrior',
  },
  {
    label: 'Twitter',
    link: 'https://x.com/Siddanttt',
  },
  {
    label: 'Youtube',
    link: '/',
  },
  {
    label: 'Instagram',
    link: 'https://www.instagram.com/5iddddddd?igsh=MWZob2N2c2V2OW14ag==',
  },
]

export const EMAIL = 'saltburn696@gmail.com'
