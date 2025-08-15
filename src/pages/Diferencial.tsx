import { Sprout, Cpu, HeartHandshake, ShieldCheck, Search, FileText, PlayCircle, Repeat } from "lucide-react";
import FinalCTA from "@/components/home/FinalCTA";
import PillarCard from "@/components/diferencial/PillarCard";

const steps = [
    {
        icon: Search,
        title: "1. Diagnóstico e Mapeamento",
        description: "Realizamos uma imersão completa no seu espaço para entender suas necessidades, fluxos e pontos críticos."
    },
    {
        icon: FileText,
        title: "2. Plano de Ação Personalizado",
        description: "Desenvolvemos uma estratégia de facilities sob medida, alinhando nossos serviços aos seus objetivos de negócio e bem-estar."
    },
    {
        icon: PlayCircle,
        title: "3. Implementação e Treinamento",
        description: "Nossa equipe especializada inicia a operação, com processos bem definidos e tecnologia de ponta."
    },
    {
        icon: Repeat,
        title: "4. Gestão e Melhoria Contínua",
        description: "Monitoramos os resultados através de KPIs e feedbacks, ajustando e otimizando os serviços constantemente."
    }
];

const Diferencial = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="py-24 sm:py-32 text-center bg-muted/30">
        <div className="container">
          <h1 className="text-4xl md:text-5xl font-bold font-sans">Muito além da limpeza: criamos ecossistemas de bem-estar.</h1>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
            Nosso método exclusivo integra sustentabilidade, tecnologia e um profundo cuidado com as pessoas para transformar seu ambiente em um espaço mais saudável, seguro e produtivo.
          </p>
        </div>
      </section>

      {/* Pillars Section */}
      <section className="py-16 sm:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-sans">Os 4 Pilares do Método Aura</h2>
            <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">Nossa assinatura de qualidade que garante resultados superiores.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <PillarCard icon={Sprout} title="Sustentabilidade Real">
              Vamos além do discurso. Utilizamos produtos de limpeza com selo ecológico, biodegradáveis e hipoalergênicos. Nossa gestão de resíduos e uso consciente de recursos não apenas protege o planeta, mas também cria um ambiente interno mais puro e seguro para todos.
            </PillarCard>
            <PillarCard icon={Cpu} title="Tecnologia de Ponta">
              Investimos em equipamentos de última geração, como purificadores de ar com filtros HEPA, higienizadores a vapor e softwares de gestão, para garantir eficiência máxima, otimização de processos e um nível de limpeza que métodos convencionais não alcançam.
            </PillarCard>
            <PillarCard icon={HeartHandshake} title="Foco no Bem-Estar">
              Cada ação nossa é pensada para promover a saúde física e mental. Desde a melhoria da qualidade do ar interno (QAI) até a criação de ambientes ergonomicamente agradáveis e acolhedores, nosso objetivo é que as pessoas se sintam bem, inspiradas e cuidadas.
            </PillarCard>
            <PillarCard icon={ShieldCheck} title="Segurança e Conformidade">
              Sua tranquilidade é nossa prioridade. Operamos com equipe 100% registrada (CLT), seguro de responsabilidade civil e seguimos rigorosamente as normas da ABNT e NR's. Oferecemos uma parceria transparente, confiável e livre de preocupações.
            </PillarCard>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 sm:py-24 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-sans">Nossa Forma de Trabalhar</h2>
            <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">Um processo claro e colaborativo para garantir o sucesso da nossa parceria.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step) => (
              <div key={step.title} className="text-center p-4">
                <div className="flex justify-center mb-4">
                  <div className="bg-background rounded-full p-4 border transition-transform hover:scale-110">
                    <step.icon className="h-8 w-8 text-primary" />
                  </div>
                </div>
                <h3 className="text-lg font-bold font-sans mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <FinalCTA />
    </>
  );
};

export default Diferencial;