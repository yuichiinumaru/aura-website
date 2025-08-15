import { useParams, Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import NotFound from "./NotFound";

// Mock data - in a real app, this would come from an API
const caseStudiesData: { [key: string]: any } = {
  "escritorio-arquitetura-icarai": {
    title: "Transformação do Ambiente em Escritório de Arquitetura",
    category: "Escritórios Corporativos",
    imageUrl: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop",
    client: "Escritório de Arquitetura em Icaraí",
    challenge: "A equipe relatava baixa produtividade e frequentes problemas respiratórios. O ambiente, apesar de esteticamente agradável, carecia de uma gestão de limpeza focada na saúde e bem-estar, com acúmulo de poeira e má qualidade do ar.",
    solution: "Implementamos o plano 'Escritório de Alta Performance', que incluiu a troca de todos os produtos de limpeza por versões ecológicas e hipoalergênicas, a instalação de purificadores de ar com filtros HEPA e um novo cronograma de higienização profunda de estofados e carpetes.",
    results: [
      "Aumento de 25% na satisfação da equipe, medido por pesquisa interna.",
      "Redução de 40% no absenteísmo relacionado a alergias e problemas respiratórios.",
      "Feedback positivo de 90% dos clientes sobre a qualidade e o bem-estar do ambiente.",
      "Obtenção do selo 'Certificação Escritório Saudável' da Aura.",
    ],
  },
  // Add other case studies here if needed for direct navigation
};

const CasoDetalhe = () => {
  const { slug } = useParams<{ slug: string }>();
  const study = slug ? caseStudiesData[slug] : undefined;

  if (!study) {
    return <NotFound />;
  }

  return (
    <div className="bg-background">
      <div className="container mx-auto py-16 sm:py-24">
        <div className="max-w-4xl mx-auto">
          <Button asChild variant="ghost" className="mb-8">
            <Link to="/casos">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Voltar para todos os casos
            </Link>
          </Button>

          <article className="prose lg:prose-xl max-w-none">
            <Badge variant="secondary">{study.category}</Badge>
            <h1 className="font-sans mt-2">{study.title}</h1>
            <p className="lead text-muted-foreground">Cliente: {study.client}</p>
            
            <img src={study.imageUrl} alt={study.title} className="rounded-lg shadow-lg my-8" />

            <h2 className="font-sans">O Desafio</h2>
            <p>{study.challenge}</p>

            <h2 className="font-sans">A Solução Aura</h2>
            <p>{study.solution}</p>

            <h2 className="font-sans">Resultados</h2>
            <ul>
              {study.results.map((result: string, index: number) => (
                <li key={index}>{result}</li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </div>
  );
};

export default CasoDetalhe;