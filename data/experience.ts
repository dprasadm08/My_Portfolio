import { Experience } from '@/types'

export const experiences: Experience[] = [
  {
    id: '1',
    company: 'Fidelity Investments',
    position: 'Full-Stack Developer',
    duration: 'Jan 2024 - Present',
    description: 'Engineered scalable backend services using Java, Spring Boot, and Spring Cloud, reducing API response times by 40%. Built and deployed containerized applications with Docker and Kubernetes. Designed AI-driven document analysis services using AWS SageMaker and BERT. Integrated real-time event streaming solutions using Kafka and Storm with sub-second processing latency.',
    technologies: ['Java', 'Spring Boot', 'Spring Cloud', 'Docker', 'Kubernetes', 'AWS SageMaker', 'Kafka', 'Storm', 'MySQL', 'PostgreSQL', 'MongoDB', 'Jenkins', 'GitLab']
  },
  {
    id: '2',
    company: 'Geico',
    position: 'Software Engineer',
    duration: 'May 2019 - Dec 2022',
    description: 'Designed and developed distributed Java microservices in cloud-native PaaS environments, improving system scalability by 24%. Engineered secure RESTful APIs integrating legacy and third-party systems with JWT/OAuth2 compliance. Built event-driven architectures using AWS Lambda, SNS, SQS, and Kafka. Integrated LLM-powered chatbots via OpenAI GPT APIs for enhanced client interaction.',
    technologies: ['Java', 'AWS Lambda', 'SNS', 'SQS', 'Kafka', 'Terraform', 'Docker', 'Kubernetes', 'MongoDB', 'MySQL', 'Oracle', 'Angular', 'OpenAI GPT', 'LangChain']
  }
]
