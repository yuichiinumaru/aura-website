import { useParams, Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, User } from "lucide-react";
import NotFound from "./NotFound";

// Mock data - in a real app, this would come from an API
const blogPostsData: { [key: string]: any } = {
  "5-sinais-qualidade-ar-ruim": {
    title: "5 Sinais de que a Qualidade do Ar no seu Escritório está Prejudicando sua Equipe",
    category: "Bem-estar",
    imageUrl: "https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5?q=80&w=2070&auto=format=fit=crop",
    author: "Equipe Aura",
    date: "15 de Julho, 2024",
    content: `
      <p>A qualidade do ar interno (QAI) é um fator muitas vezes invisível, mas com impacto direto na saúde, bem-estar e produtividade. Muitas empresas investem em ergonomia e design, mas negligenciam o ar que suas equipes respiram o dia todo. Aqui estão 5 sinais de que seu escritório pode estar com problemas de QAI:</p>
      <h3>1. Aumento de Alergias e Problemas Respiratórios</h3>
      <p>Se membros da equipe se queixam constantemente de espirros, tosse, coriza ou olhos irritados apenas no ambiente de trabalho, é um grande sinal de alerta. Poluentes como poeira, ácaros e mofo podem estar circulando livremente.</p>
      <h3>2. Dores de Cabeça e Fadiga Constantes</h3>
      <p>A má ventilação leva ao acúmulo de dióxido de carbono (CO2) e compostos orgânicos voláteis (VOCs), liberados por móveis e materiais de escritório. Níveis elevados desses compostos podem causar dores de cabeça, tontura e uma sensação geral de cansaço e falta de concentração.</p>
      <h3>3. Odores Persistentes</h3>
      <p>Um cheiro de "ar viciado" ou mofo que não desaparece, mesmo com a limpeza aparente, indica problemas de ventilação ou a proliferação de bactérias e fungos em locais como dutos de ar-condicionado ou carpetes.</p>
      <h3>4. Poeira Visível e Acúmulo Rápido</h3>
      <p>Se você percebe uma camada de poeira se formando rapidamente sobre mesas e equipamentos, mesmo após a limpeza, significa que o sistema de filtragem de ar é ineficiente ou que a limpeza não está sendo profunda o suficiente para remover os particulados do ambiente.</p>
      <h3>5. Variações de Umidade e Mofo</h3>
      <p>Ambientes muito úmidos são propícios para o crescimento de mofo, um dos piores vilões da qualidade do ar. Manchas escuras em paredes, tetos ou perto de janelas são um sinal claro. Por outro lado, ar excessivamente seco também pode causar irritação nas vias respiratórias.</p>
      <p><strong>A boa notícia é que todos esses problemas podem ser resolvidos com uma gestão de facilities focada na saúde, utilizando produtos adequados, equipamentos de purificação e um cronograma de higienização profissional.</strong></p>
    `,
  },
  // Add other blog posts here
};

const BlogDetalhe = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? blogPostsData[slug] : undefined;

  if (!post) {
    return <NotFound />;
  }

  return (
    <div className="bg-background">
      <div className="container mx-auto py-16 sm:py-24">
        <div className="max-w-4xl mx-auto">
          <Button asChild variant="ghost" className="mb-8">
            <Link to="/blog">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Voltar para o blog
            </Link>
          </Button>

          <article className="prose lg:prose-xl max-w-none">
            <Badge variant="default" className="bg-primary/80">{post.category}</Badge>
            <h1 className="font-sans mt-2">{post.title}</h1>
            <div className="flex items-center gap-4 text-base text-muted-foreground mb-4">
                <div className="flex items-center">
                    <User className="h-4 w-4 mr-1.5" />
                    <span>{post.author}</span>
                </div>
                <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-1.5" />
                    <span>{post.date}</span>
                </div>
            </div>
            
            <img src={post.imageUrl} alt={post.title} className="rounded-lg shadow-lg my-8" />

            <div dangerouslySetInnerHTML={{ __html: post.content }} />
          </article>
        </div>
      </div>
    </div>
  );
};

export default BlogDetalhe;