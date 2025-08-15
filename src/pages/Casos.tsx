import CaseStudyCard from "@/components/casos/CaseStudyCard";
import FinalCTA from "@/components/home/FinalCTA";

const caseStudies = [
  {
    slug: "escritorio-arquitetura-icarai",
    title: "Transformação do Ambiente em Escritório de Arquitetura",
    category: "Escritórios Corporativos",
    summary: "Como a implementação do nosso plano 'Escritório de Alta Performance' resultou em um aumento de 25% na satisfação da equipe e uma redução significativa no absenteísmo por problemas respiratórios.",
    imageUrl: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop",
  },
  {
    slug: "condominio-jardins-pendotiba",
    title: "Valorização e Bem-Estar no Condomínio Jardins de Pendotiba",
    category: "Condomínios de Alto Padrão",
    summary: "A adoção do programa 'Condomínio Verde' não apenas embelezou as áreas comuns, mas também valorizou os imóveis em 8% e melhorou a percepção de segurança entre os moradores.",
    imageUrl: "https://images.unsplash.com/photo-1613977257363-31f5da470f8b?q=80&w=1974&auto=format&fit=crop",
  },
  {
    slug: "clinica-saude-integrada",
    title: "Certificação 'Ambiente Saudável' em Clínica de Saúde",
    category: "Clínicas e Setor da Saúde",
    summary: "O processo de certificação garantiu um ambiente hipoalergênico e seguro, tornando-se um diferencial competitivo crucial para atrair e reter pacientes que valorizam o cuidado com a saúde em todos os níveis.",
    imageUrl: "https://images.unsplash.com/photo-1538688423619-a8341c246454?q=80&w=1974&auto=format&fit=crop",
  },
];

const Casos = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="py-24 sm:py-32 text-center bg-muted/30">
        <div className="container">
          <h1 className="text-4xl md:text-5xl font-bold font-sans">Resultados que Falam por Si</h1>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
            Explore como nossas soluções personalizadas de facilities geraram valor real, bem-estar e eficiência para clientes em Niterói.
          </p>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="py-16 sm:py-24 bg-background">
        <div className="container">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {caseStudies.map((study) => (
              <CaseStudyCard key={study.slug} {...study} />
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
};

export default Casos;