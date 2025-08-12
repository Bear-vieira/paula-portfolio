import { GraduationCap, MapPin, Calendar } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export default function About() {
  return (
    <section id="sobre" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-serif font-bold text-center mb-12 text-gray-900">Sobre Mim</h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Olá! Sou Paula Beatriz, uma desenvolvedora full stack apaixonada por tecnologia e inovação. Graduada em
                Análise e Desenvolvimento de Sistemas pela Faculdade Cotemig, estou sempre em busca de conhecimento e
                aperfeiçoamento profissional.
              </p>

              <p className="text-lg text-gray-700 leading-relaxed mb-8">
                Minha jornada na programação começou com curiosidade e se transformou em paixão. Tenho experiência em
                desenvolvimento web, mobile e backend, sempre focando em criar soluções eficientes e user-friendly.
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-gray-700">
                  <MapPin className="text-purple-600" size={20} />
                  <span>Belo Horizonte, Minas Gerais</span>
                </div>

                <div className="flex items-center gap-3 text-gray-700">
                  <Calendar className="text-purple-600" size={20} />
                  <span>24 anos</span>
                </div>

                <div className="flex items-center gap-3 text-gray-700">
                  <GraduationCap className="text-purple-600" size={20} />
                  <span>Análise e Desenvolvimento de Sistemas - Cotemig</span>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <Card className="border-l-4 border-l-purple-600">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg mb-2 text-gray-900">Missão</h3>
                  <p className="text-gray-700">
                    Desenvolver soluções tecnológicas que impactem positivamente a vida das pessoas, sempre priorizando
                    qualidade, performance e experiência do usuário.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-blue-600">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg mb-2 text-gray-900">Visão</h3>
                  <p className="text-gray-700">
                    Ser reconhecida como uma desenvolvedora full stack de excelência, contribuindo para projetos
                    inovadores e fazendo a diferença no mercado de tecnologia.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
