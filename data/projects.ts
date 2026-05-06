import { Project } from '@/types'

export const projects: Project[] = [
  {
    id: '1',
    title: 'Blockchain Supply Chain Platform',
    description: 'Developed a blockchain-based supply chain system using Java Spring Boot microservices, REST APIs, and WebSocket endpoints. Deployed on AWS with Docker/Kubernetes, achieving 30% faster scaling, end-to-end traceability, and 99.9% uptime.',
    image: '/images/blockchain-supply.jpg',
    tags: ['Java', 'Spring Boot', 'Blockchain', 'REST APIs', 'WebSocket', 'AWS', 'Docker', 'Kubernetes'],
    link: '#',
    githubLink: 'https://github.com/dprasadm08'
  },
  {
    id: '2',
    title: 'Real-time Event Stream Classifier',
    description: 'Built a Kafka-Storm-Java microservice pipeline with ML classifiers for high-throughput event processing, achieving 20% higher detection accuracy and sub-second latency, deployed on Kubernetes.',
    image: '/images/event-stream.jpg',
    tags: ['Kafka', 'Storm', 'Java', 'Machine Learning', 'Kubernetes', 'Microservices'],
    link: '#',
    githubLink: 'https://github.com/dprasadm08'
  },
  {
    id: '3',
    title: 'Big Data Risk Intelligence Platform',
    description: 'Designed Hadoop-Hive-Impala pipelines with Tableau dashboards on Terraform-provisioned AWS infrastructure, improving fleet risk prediction accuracy by 15% and enabling real-time actionable insights.',
    image: '/images/risk-intelligence.jpg',
    tags: ['Hadoop', 'Hive', 'Impala', 'Tableau', 'Terraform', 'AWS', 'Big Data', 'Machine Learning'],
    link: '#',
    githubLink: 'https://github.com/dprasadm08'
  },
  {
    id: '4',
    title: 'AI-Driven Document Analysis Service',
    description: 'Designed and deployed AI-driven document analysis services leveraging AWS SageMaker and BERT, reducing manual review time by 40% and improving accuracy in document classification and information extraction.',
    image: '/images/ai-document.jpg',
    tags: ['AWS SageMaker', 'BERT', 'Machine Learning', 'Python', 'NLP', 'Microservices'],
    link: '#',
    githubLink: 'https://github.com/dprasadm08'
  },
  {
    id: '5',
    title: 'LLM-Powered Customer Support Chatbot',
    description: 'Integrated LLM-powered chatbots via OpenAI GPT APIs and LangChain for client dashboards, improving response efficiency by 35% and enhancing customer satisfaction through intelligent automated responses.',
    image: '/images/chatbot.jpg',
    tags: ['OpenAI GPT', 'LangChain', 'Python', 'REST APIs', 'Microservices', 'AWS'],
    link: '#',
    githubLink: 'https://github.com/dprasadm08'
  }
]
