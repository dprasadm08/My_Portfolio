export interface Project {
  id: string
  title: string
  description: string
  image: string
  tags: string[]
  link: string
  githubLink?: string
}

export interface Skill {
  category: string
  items: string[]
  icon?: string
}

export interface Experience {
  id: string
  company: string
  position: string
  duration: string
  description: string
  technologies: string[]
}

export interface SocialLink {
  platform: string
  url: string
  icon?: string
}
