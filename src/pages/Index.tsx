import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import Segmentation from "@/components/home/Segmentation";
import Partners from "@/components/home/Partners";
import Differentiators from "@/components/home/Differentiators";
import Testimonial from "@/components/home/Testimonial";
import FinalCTA from "@/components/home/FinalCTA";

const Index = () => {
  return (
    <>
      {/* Section 1: Hero */}
      <section className="relative h-screen flex items-center justify-center text-center text-white -mt-16">
        {/* The -mt-16 is a trick to make the section go under the header. Header height is 4rem (h-16) */}
        
        {/* Background Video/Image */}
        {/* TODO: Replace with actual video. Using a placeholder background for now. */}
        <div
          className="absolute inset-0 bg-cover bg-center brightness-50"
          style={{ backgroundImage: "url(https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2832&auto=format&fit=crop)" }} // Placeholder image
        ></div>
        
        <div className="relative z-10 p-4 max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-bold font-sans leading-tight mb-4">
            Ambientes que Cuidam. Pessoas que Florescem.
          </h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto font-serif mb-8">
            A gestão de facilities que transforma seu espaço em um ecossistema de bem-estar e produtividade em Niterói.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg">
              <Link to="/solucoes#empresas">Para Minha Empresa</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary">
              <Link to="/solucoes#condominios">Para Meu Condomínio</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Section 2: Segmentation */}
      <Segmentation />

      {/* Section 3: Partners */}
      <Partners />

      {/* Section 4: Differentiators */}
      <Differentiators />

      {/* Section 5: Testimonial */}
      <Testimonial />

      {/* Section 6: Final CTA */}
      <FinalCTA />
    </>
  );
};

export default Index;