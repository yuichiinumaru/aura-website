const partners = [
  { src: "/placeholder.svg", alt: "Logo de Imobiliária Parceira" },
  { src: "/placeholder.svg", alt: "Logo de Construtora Parceira" },
  { src: "/placeholder.svg", alt: "Logo de Empresa Cliente" },
  { src: "/placeholder.svg", alt: "Outro Parceiro" },
  { src: "/placeholder.svg", alt: "Mais um Parceiro" },
];

const Partners = () => {
  return (
    <section className="py-12 bg-muted/50">
      <div className="container mx-auto px-4">
        <h3 className="text-center text-lg font-semibold text-muted-foreground mb-8 font-sans">
          A confiança de quem já conhece nosso trabalho:
        </h3>
        <div className="flex flex-wrap justify-center items-center gap-x-12 sm:gap-x-16 gap-y-8">
          {partners.map((partner, index) => (
            <img
              key={index}
              src={partner.src}
              alt={partner.alt}
              className="h-8 sm:h-10 opacity-60 grayscale hover:opacity-100 hover:grayscale-0 transition-all"
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partners;