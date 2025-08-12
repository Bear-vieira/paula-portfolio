import { ArrowDown, Github, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 to-blue-50">
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <img
            src="/eu.jpeg?height=200&width=200"
            alt="Paula Beatriz Rodrigues Vieira"
            className="w-48 h-48 rounded-full mx-auto mb-8 object-cover shadow-lg"
          />

          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6">
            <span className="gradient-text">Paula Beatriz</span>
            <br />
            <span className="text-gray-900">Rodrigues Vieira</span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-600 mb-8 leading-relaxed">
            Desenvolvedora Full Stack apaixonada por criar soluções inovadoras
            <br />
            <span className="text-purple-600 font-medium">
              24 anos • Belo Horizonte, MG
            </span>
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Button size="lg" className="bg-purple-600 hover:bg-purple-700">
              <a href="#projetos" className="flex items-center gap-2">
                Ver Projetos
                <ArrowDown size={20} />
              </a>
            </Button>

            <div className="flex items-center gap-4">
              <Button variant="outline" size="lg">
                <a
                  href="https://github.com/Bear-vieira"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <Github size={20} />
                  GitHub
                </a>
              </Button>

              <Button variant="outline" size="lg">
                <a
                  href="https://www.linkedin.com/in/paula-vieira-00a8601b4/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <Linkedin size={20} />
                  LinkedIn
                </a>
              </Button>
            </div>
          </div>

          <div className="animate-bounce">
            <ArrowDown className="mx-auto text-gray-400" size={32} />
          </div>
        </div>
      </div>
    </section>
  );
}
