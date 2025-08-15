import BlogPostCard from "@/components/blog/BlogPostCard";
import FinalCTA from "@/components/home/FinalCTA";

const blogPosts = [
  {
    slug: "5-sinais-qualidade-ar-ruim",
    title: "5 Sinais de que a Qualidade do Ar no seu Escritório está Prejudicando sua Equipe",
    category: "Bem-estar",
    excerpt: "A qualidade do ar interno (QAI) é um fator muitas vezes invisível, mas com impacto direto na saúde, bem-estar e produtividade. Saiba identificar os sinais de alerta.",
    imageUrl: "https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5?q=80&w=2070&auto=format=fit=crop",
    author: "Equipe Aura",
    date: "15 de Julho, 2024",
  },
  {
    slug: "limpeza-ecologica-vs-tradicional",
    title: "Limpeza Ecológica vs. Tradicional: Mais do que uma Escolha, um Investimento",
    category: "Sustentabilidade",
    excerpt: "Entenda as diferenças cruciais entre os métodos de limpeza e por que a abordagem sustentável é mais segura para as pessoas e melhor para o seu negócio a longo prazo.",
    imageUrl: "https://images.unsplash.com/photo-1603015268269-692b7d5ade16?q=80&w=1974&auto=format=fit=crop",
    author: "Equipe Aura",
    date: "02 de Julho, 2024",
  },
  {
    slug: "como-facilities-impacta-valor-imovel",
    title: "Como uma Gestão de Facilities Profissional Impacta na Valorização do seu Imóvel",
    category: "Gestão",
    excerpt: "Seja em um condomínio ou em um prédio comercial, a gestão de facilities vai muito além da manutenção. Ela é um pilar estratégico para a valorização do patrimônio.",
    imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format=fit=crop",
    author: "Equipe Aura",
    date: "20 de Junho, 2024",
  },
];

const Blog = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="py-24 sm:py-32 text-center bg-muted/30">
        <div className="container">
          <h1 className="text-4xl md:text-5xl font-bold font-sans">Blog da Aura</h1>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
            Insights sobre bem-estar, sustentabilidade e gestão de facilities para transformar seu ambiente.
          </p>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-16 sm:py-24 bg-background">
        <div className="container">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <BlogPostCard key={post.slug} {...post} />
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
};

export default Blog;