import { Quote } from "lucide-react";

const Testimonial = () => {
  return (
    <section className="py-16 sm:py-24 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="flex justify-center">
            <img
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1974&auto=format&fit=crop"
              alt="Carlos M., Sócio-Administrador"
              className="rounded-lg shadow-lg w-full max-w-sm h-auto object-cover"
            />
          </div>
          <div>
            <Quote className="h-12 w-12 text-primary mb-4" />
            <blockquote className="text-xl md:text-2xl font-serif italic text-foreground/80 mb-6">
              "Desde que a Aura assumiu a gestão do nosso escritório, a diferença na atmosfera é notável. O ar parece mais limpo, a equipe está mais disposta e nossos clientes sempre comentam sobre como o ambiente é agradável. É um investimento que se paga todos os dias."
            </blockquote>
            <p className="font-bold font-sans text-lg">Carlos M., Sócio-Administrador</p>
            <p className="text-muted-foreground">Escritório de Arquitetura em Icaraí</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;