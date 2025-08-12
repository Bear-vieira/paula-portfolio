import { Code, Database, Smartphone, Globe, Server, Palette } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function Skills() {
  const skillCategories = [
    {
      icon: <Globe className="text-blue-600" size={32} />,
      title: "Frontend",
      skills: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Next.js"],
      color: "border-blue-600",
    },
    {
      icon: <Server className="text-green-600" size={32} />,
      title: "Backend",
      skills: ["Node.js", "PHP", "API REST", "Microserviços", "Arquitetura MVC"],
      color: "border-green-600",
    },
    {
      icon: <Database className="text-purple-600" size={32} />,
      title: "Banco de Dados",
      skills: ["MySQL", "PostgreSQL", "MongoDB", "Redis", "Modelagem de Dados"],
      color: "border-purple-600",
    },
    {
      icon: <Smartphone className="text-orange-600" size={32} />,
      title: "Mobile",
      skills: ["Android Studio", "Kotlin", "Java", "React Native", "Flutter"],
      color: "border-orange-600",
    },
    {
      icon: <Code className="text-red-600" size={32} />,
      title: "Ferramentas",
      skills: ["Git", "GitHub", "Docker", "VS Code", "Postman", "Figma"],
      color: "border-red-600",
    },
    {
      icon: <Palette className="text-pink-600" size={32} />,
      title: "Soft Skills",
      skills: ["Trabalho em Equipe", "Comunicação", "Resolução de Problemas", "Aprendizado Contínuo"],
      color: "border-pink-600",
    },
  ]

  return (
    <section id="habilidades" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-serif font-bold text-center mb-4 text-gray-900">Habilidades & Tecnologias</h2>
          <p className="text-xl text-gray-600 text-center mb-12">
            Tecnologias e ferramentas que domino para criar soluções completas
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((category, index) => (
              <Card
                key={index}
                className={`border-t-4 ${category.color} hover:shadow-lg transition-shadow duration-300`}
              >
                <CardHeader className="text-center pb-4">
                  <div className="flex justify-center mb-4">{category.icon}</div>
                  <CardTitle className="text-xl font-semibold text-gray-900">{category.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium hover:bg-gray-200 transition-colors duration-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
