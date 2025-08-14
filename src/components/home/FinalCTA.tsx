import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const FinalCTA = () => {
  return (
    <section className="py-16 sm:py-24 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold font-sans mb-4">
          Pronto para transformar seu ambiente?
        </h2>
        <p className="text-lg md:text-xl max-w-3xl mx-auto mb-8 text-primary-foreground/80">
          Agende uma avaliação online de 15 minutos, sem compromisso, e descubra o potencial de bem-estar do seu espaço.
        </p>
        <Button asChild size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90">
          <Link to="/contato">Agendar Minha Avaliação Gratuita</Link>
        </Button>
      </div>
    </section>
  );
};

export default FinalCTA;