import { Sprout, Cpu, HeartHandshake, ShieldCheck } from "lucide-react";

const differentiators = [
  {
    icon: Sprout,
    title: "Sustentabilidade Real",
    text: "Utilizamos exclusivamente produtos ecológicos certificados, seguros para sua família, seus pets e o planeta.",
  },
  {
    icon: Cpu,
    title: "Tecnologia de Ponta",
    text: "Empregamos equipamentos de alta performance, como higienizadores a vapor Kärcher, para uma limpeza profunda e eficiente.",
  },
  {
    icon: HeartHandshake,
    title: "Foco no Bem-Estar",
    text: "Nossa metodologia visa melhorar a qualidade do ar e criar ambientes hipoalergênicos, promovendo saúde e produtividade.",
  },
  {
    icon: ShieldCheck,
    title: "Conformidade e Segurança",
    text: "Operamos com equipe 100% CLT e seguro de responsabilidade civil, oferecendo total tranquilidade para você e seu negócio.",
  },
];

const Differentiators = () => {
  return (
    <section className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-sans">
            O Método Aura: Nossa Assinatura de Qualidade
          </h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {differentiators.map((item) => (
            <div key={item.title} className="text-center p-4">
              <div className="flex justify-center mb-4">
                <div className="bg-accent rounded-full p-4">
                  <item.icon className="h-8 w-8 text-primary" />
                </div>
              </div>
              <h3 className="text-xl font-bold font-sans mb-2">{item.title}</h3>
              <p className="text-muted-foreground">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Differentiators;