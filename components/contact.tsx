import { Mail, Linkedin, Github, MapPin } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Contact() {
  const contactInfo = [
    {
      icon: <Mail className="text-purple-600" size={24} />,
      title: "Email",
      value: "paulabeatrizrv@gmail.com",
      href: "mailto:paulabeatrizrv@gmail.com",
    },
    {
      icon: <Linkedin className="text-blue-600" size={24} />,
      title: "LinkedIn",
      value: "paula-vieira-00a8601b4",
      href: "https://www.linkedin.com/in/paula-vieira-00a8601b4/",
    },
    {
      icon: <Github className="text-gray-800" size={24} />,
      title: "GitHub",
      value: "Bear-vieira",
      href: "https://github.com/Bear-vieira",
    },
    {
      icon: <MapPin className="text-green-600" size={24} />,
      title: "Localização",
      value: "Belo Horizonte, MG",
      href: "#",
    },
  ];

  return (
    <section
      id="contato"
      className="py-20 bg-gradient-to-br from-purple-50 to-blue-50"
    >
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-serif font-bold text-center mb-4 text-gray-900">
            Vamos Conversar?
          </h2>
          <p className="text-xl text-gray-600 text-center mb-12">
            Estou sempre aberta a novas oportunidades e projetos interessantes
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="text-2xl font-semibold text-gray-900">
                    Entre em Contato
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {contactInfo.map((contact, index) => (
                    <div key={index} className="flex items-center gap-4">
                      {contact.icon}
                      <div>
                        <p className="font-medium text-gray-900">
                          {contact.title}
                        </p>
                        {contact.href !== "#" ? (
                          <a
                            href={contact.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-600 hover:text-purple-600 transition-colors duration-200"
                          >
                            {contact.value}
                          </a>
                        ) : (
                          <p className="text-gray-600">{contact.value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            <div>
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="text-2xl font-semibold text-gray-900">
                    Sobre Minha Carreira
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-gray-700 leading-relaxed">
                    Como desenvolvedora full stack, estou sempre em busca de
                    novos desafios que me permitam crescer profissionalmente e
                    contribuir com soluções inovadoras.
                  </p>

                  <p className="text-gray-700 leading-relaxed">
                    Tenho interesse especial em:
                  </p>

                  <ul className="list-disc list-inside text-gray-700 space-y-2 ml-4">
                    <li>Desenvolvimento de aplicações web modernas</li>
                    <li>Desenvolvimento de aplicações mobiles</li>
                    <li>Arquitetura de software e boas práticas</li>
                    <li>Tecnologias emergentes e inovação</li>
                    <li>Projetos que impactem positivamente a sociedade</li>
                  </ul>

                  <div className="pt-4">
                    <Button
                      className="w-full bg-purple-600 hover:bg-purple-700"
                      asChild
                    >
                      <a href="mailto:paulabeatrizrv@gmail.com">
                        <Mail size={20} className="mr-2" />
                        Enviar Email
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
