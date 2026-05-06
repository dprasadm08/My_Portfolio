interface SkillCardProps {
  title: string
  skills: string[]
  icon?: string
}

export default function SkillCard({ title, skills, icon }: SkillCardProps) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="flex items-center mb-4">
        {icon && <span className="text-3xl mr-3">{icon}</span>}
        <h3 className="text-xl font-bold">{title}</h3>
      </div>
      <ul className="space-y-2">
        {skills.map((skill) => (
          <li key={skill} className="flex items-center">
            <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
            {skill}
          </li>
        ))}
      </ul>
    </div>
  )
}
