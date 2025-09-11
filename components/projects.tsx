import { ExternalLink, Github, Calendar } from "lucide-react";
import { Card, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function Projects() {
  const projects = [
    {
      title: "Beauty Salon Booking",
      description:
        "Aplicação web para agendamento de serviços em salão de beleza, com login, cadastro e gerenciamento de horários. Autenticação e banco de dados via Supabase.",
      image: "/salao-icon.png?height=300&width=500",
      technologies: ["TypeScript", "React", "Supabase", "CSS"],
      githubUrl: "https://github.com/Bear-vieira/salao-agenda-web",
      liveUrl: "#",
      date: "Set 2025",
      featured: true,
      customStyle: {
        marginTop: "40px",
        marginLeft: "40px"
      },
    },
    {
      title: "Level-UP",
      description:
        "Aplicação moderna desenvolvida em TypeScript, focada em gamificação e desenvolvimento pessoal. Projeto mais recente demonstrando evolução técnica.",
      image: "/level-up.png?height=300&width=500&top=20",
      technologies: ["TypeScript", "React", "Node.js", "API REST"],
      githubUrl: "https://github.com/Paula-Bia/Level-UP",
      liveUrl: "#",
      date: "Jul 2025",
      featured: true,
    },
    {
      title: "Sistema de Gerenciamento de Tickets",
      description:
        "Aplicação completa para gerenciamento de tickets desenvolvida como projeto acadêmico. Inclui autenticação, CRUD completo e interface responsiva.",
      image: "/bilhete.png?height=300&width=500",
      technologies: ["JavaScript", "Node.js", "Express", "MySQL", "HTML/CSS"],
      githubUrl: "https://github.com/Bear-vieira/Trabalho_BackEnd",
      liveUrl: "#",
      date: "Out 2022",
    },
    {
      title: "Pokédex Mobile",
      description:
        "Aplicativo Android nativo desenvolvido em Kotlin, consumindo a PokéAPI para exibir informações detalhadas dos Pokémons com interface intuitiva.",
      image: "/pokedex.webp?height=300&width=500",
      technologies: ["Kotlin", "Android Studio", "API REST", "Material Design"],
      githubUrl: "https://github.com/Bear-vieira/POKEDEX",
      liveUrl: "#",
      date: "Jun 2022",
    },
    {
      title: "Labirinto com Threads",
      description:
        "Implementação de algoritmo de resolução de labirinto utilizando programação concorrente em PHP, demonstrando conhecimento em threads e algoritmos.",
      image: "/labirinto.gif?height=300&width=500",
      technologies: ["PHP", "Threads", "Algoritmos", "Programação Concorrente"],
      githubUrl: "https://github.com/Bear-vieira/Labirinto-em-Threads",
      liveUrl: "#",
      date: "Mai 2022",
    },
    {
      title: "Projetos Android Studio",
      description:
        "Coleção de aplicativos Android desenvolvidos durante o aprendizado de desenvolvimento mobile, incluindo diferentes funcionalidades e padrões.",
      image: "/android.png?height=300&width=500",
      technologies: ["Kotlin", "Java", "Android SDK", "Material Design"],
      githubUrl: "https://github.com/Bear-vieira/AndroidStudio",
      liveUrl: "#",
      date: "Mai 2022",
    },
    {
      title: "Rethink Academy",
      description:
        "Website institucional desenvolvido com foco em design responsivo e experiência do usuário, utilizando HTML5 e CSS3 moderno.",
      image: "/academy.png?height=300&width=500",
      technologies: ["HTML5", "CSS3", "JavaScript", "Design Responsivo"],
      githubUrl: "https://github.com/Paula-Bia/Rethink-Academy",
      liveUrl: "#",
      date: "Dez 2021",
    },

  ];


  return (
    <section id="projetos" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-serif font-bold text-center mb-4 text-gray-900">
            Meus Projetos
          </h2>
          <p className="text-xl text-gray-600 text-center mb-12">
            Uma seleção dos meus trabalhos mais significativos
          </p>

          <div className="grid gap-8">
            {projects.map((project, index) => (
              <Card

                key={index}
                className={`overflow-hidden hover:shadow-xl transition-all duration-300 ${project.featured
                  ? "border-2 border-purple-200 bg-gradient-to-r from-purple-50 to-blue-50"
                  : ""
                  }`}
              >
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="relative">
                    <img
                      style={project.customStyle}
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      className="max-h-64 md:max-h-80 w-auto object-contain"
                    />
                    {project.featured && (
                      <Badge className="absolute top-4 left-4 bg-purple-600">
                        Projeto Destaque
                      </Badge>
                    )}
                  </div>

                  <div className="p-6 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <CardTitle className="text-2xl font-semibold text-gray-900">
                          {project.title}
                        </CardTitle>
                        <div className="flex items-center gap-2 text-gray-500 whitespace-nowrap">
                          <Calendar size={16} />
                          <span className="text-sm">{project.date}</span>
                        </div>
                      </div>

                      <p className="text-gray-700 mb-6 leading-relaxed">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.technologies.map((tech, techIndex) => (
                          <Badge
                            key={techIndex}
                            variant="secondary"
                            className="text-xs"
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <Button variant="outline" size="sm" asChild>
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Github size={16} className="mr-2" />
                          Código
                        </a>
                      </Button>

                      {project.liveUrl !== "#" && (
                        <Button size="sm" asChild>
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <ExternalLink size={16} className="mr-2" />
                            Ver Projeto
                          </a>
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="outline" size="lg" asChild>
              <a
                href="https://github.com/Bear-vieira"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github size={20} className="mr-2" />
                Ver Todos os Projetos no GitHub
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
