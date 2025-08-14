import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

const b2bServices = [
    {
        title: "Plano 'Escritório de Alta Performance'",
        description: "A solução completa para a gestão diária do seu espaço, incluindo limpeza ecológica, gestão de copa, recepção e mais."
    },
    {
        title: "Plano 'Certificação Escritório Saudável'",
        description: "Um programa contínuo de higienização profunda e melhoria da qualidade do ar, que confere à sua empresa um selo de compromisso com o bem-estar."
    }
];

const condoServices = [
    {
        title: "Gestão Integrada de Facilities",
        description: "Um plano completo que cobre portaria, controle de acesso, limpeza de áreas comuns e manutenção predial básica."
    },
    {
        title: "Programa 'Condomínio Verde'",
        description: "Foco na sustentabilidade, com limpeza ecológica, gestão de resíduos e manutenção de jardins, melhorando a imagem e a qualidade ambiental do condomínio."
    }
];


const Solucoes = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="relative py-24 sm:py-32 text-center bg-muted/30">
        <div className="absolute inset-0 bg-cover bg-center opacity-10" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2940&auto=format&fit=crop')" }}></div>
        <div className="container relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold font-sans">Soluções Desenhadas para o Seu Ambiente</h1>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
            Seja para otimizar a produtividade da sua empresa ou para cultivar o bem-estar no seu condomínio, temos um plano que se adapta às suas necessidades.
          </p>
        </div>
      </section>

      {/* B2B Section */}
      <section id="empresas" className="py-16 sm:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="flex justify-center">
              <img
                src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=2000&auto=format&fit=crop"
                alt="Escritório moderno e colaborativo"
                className="rounded-lg shadow-lg w-full h-auto object-cover"
              />
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold font-sans">Para Empresas e Escritórios</h2>
              <p className="mt-2 text-lg text-primary font-semibold">Transforme seu local de trabalho em um ativo de performance e bem-estar.</p>
              <p className="mt-4 text-muted-foreground">
                Entendemos que um escritório limpo e saudável é fundamental para a produtividade, a criatividade e a retenção de talentos. Nossas soluções corporativas vão além da limpeza convencional, criando ambientes que refletem a qualidade da sua marca e cuidam do seu maior patrimônio: sua equipe.
              </p>
              <div className="mt-8 space-y-4">
                {b2bServices.map(service => (
                  <div key={service.title} className="flex items-start">
                    <CheckCircle2 className="h-6 w-6 text-primary mr-4 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-bold font-sans">{service.title}</h4>
                      <p className="text-sm text-muted-foreground">{service.description}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Button asChild size="lg" className="mt-8">
                <Link to="/solucoes/empresas">Ver Detalhes das Soluções Corporativas</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Condo Section */}
      <section id="condominios" className="py-16 sm:py-24 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="md:order-2 flex justify-center">
              <img
                src="https://images.unsplash.com/photo-1583339522870-0d9f28cef33a?q=80&w=1974&auto=format&fit=crop"
                alt="Fachada de condomínio residencial de alto padrão"
                className="rounded-lg shadow-lg w-full h-auto object-cover"
              />
            </div>
            <div className="md:order-1">
              <h2 className="text-3xl md:text-4xl font-bold font-sans">Para Condomínios Residenciais</h2>
              <p className="mt-2 text-lg text-primary font-semibold">Valorize seu patrimônio e eleve a qualidade de vida dos moradores.</p>
              <p className="mt-4 text-muted-foreground">
                A gestão de um condomínio exige atenção aos detalhes e um padrão de qualidade impecável. Oferecemos soluções integradas de facilities, desde a portaria e segurança até a manutenção de áreas comuns e a limpeza especializada, garantindo um ambiente seguro, agradável e valorizado.
              </p>
              <div className="mt-8 space-y-4">
                {condoServices.map(service => (
                  <div key={service.title} className="flex items-start">
                    <CheckCircle2 className="h-6 w-6 text-primary mr-4 mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-bold font-sans">{service.title}</h4>
                      <p className="text-sm text-muted-foreground">{service.description}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Button asChild size="lg" className="mt-8">
                <Link to="/solucoes/condominios">Ver Soluções para Condomínios</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Solucoes;