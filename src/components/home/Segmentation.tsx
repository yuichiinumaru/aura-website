import { Building2, Home, Hospital, School } from "lucide-react";

const segments = [
  { icon: Building2, label: "Escritórios Corporativos" },
  { icon: Home, label: "Condomínios de Alto Padrão" },
  { icon: Hospital, label: "Clínicas e Setor da Saúde" },
  { icon: School, label: "Instituições de Ensino" },
];

const Segmentation = () => {
  return (
    <section className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold font-sans mb-4 max-w-3xl mx-auto">
          Desenvolvemos soluções para clientes que valorizam o bem-estar e a eficiência.
        </h2>
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          {segments.map((segment) => (
            <div key={segment.label} className="flex flex-col items-center p-4">
              <div className="bg-accent rounded-full p-4 mb-4 transition-transform hover:scale-110">
                <segment.icon className="h-8 w-8 text-primary" />
              </div>
              <p className="font-semibold font-sans text-md md:text-lg">{segment.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Segmentation;