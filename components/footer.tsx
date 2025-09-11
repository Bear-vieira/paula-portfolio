import { Heart, Code } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <h3 className="text-2xl font-serif font-bold mb-4">
              Paula Beatriz Rodrigues Vieira
            </h3>
            <p className="text-gray-400 mb-6">
              Desenvolvedora Full Stack • Belo Horizonte, MG
            </p>

            <div className="flex justify-center space-x-6">
              <a
                href="https://github.com/Bear-vieira"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors duration-200"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/paula-vieira-00a8601b4/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-colors duration-200"
              >
                LinkedIn
              </a>
              <a
                href="mailto:paulabeatrizrv@gmail.com"
                className="text-gray-400 hover:text-white transition-colors duration-200"
              >
                Email
              </a>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8">
            <p className="text-gray-400 flex items-center justify-center gap-2">
              Desenvolvido com <Heart className="text-red-500" size={16} /> e{" "}
              <Code className="text-blue-500" size={16} /> por{" "}
              <a
                href="https://wa.me/5531988209082?text=Ol%C3%A1%2C%20vi%20seu%20portifolio%20e%20gostaria%20de%20contratar%20seus%20servi%C3%A7os"
                target="_blank"
                rel="noopener noreferrer"
                className="text-purple-400 hover:text-purple-600 transition-colors duration-200 underline"
              >
                Paula Vieira
              </a>
            </p>
            <p className="text-gray-500 text-sm mt-2">
              © {new Date().getFullYear()} Paula Beatriz Rodrigues Vieira. Todos
              os direitos reservados.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
