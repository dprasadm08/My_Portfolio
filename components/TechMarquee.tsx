'use client'

const techs = [
  'Java', 'Spring Boot', 'AWS', 'Kubernetes', 'Docker', 'Kafka',
  'Python', 'Terraform', 'PostgreSQL', 'MongoDB', 'Hadoop', 'Hive',
  'SageMaker', 'BERT', 'LangChain', 'OpenAI', 'GraphQL', 'Redis',
  'Jenkins', 'GitHub Actions', 'Storm', 'Microservices', 'gRPC', 'OAuth2',
]

export default function TechMarquee() {
  return (
    <div className="py-12 marquee-mask overflow-hidden border-y border-cream-200/5">
      <div className="marquee">
        {[...techs, ...techs].map((tech, i) => (
          <div
            key={i}
            className="flex items-center gap-3 text-cream-300 font-mono text-sm whitespace-nowrap"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
            <span>{tech}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
