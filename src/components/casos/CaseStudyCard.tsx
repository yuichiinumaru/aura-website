import { Link } from "react-router-dom";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";

interface CaseStudyCardProps {
  slug: string;
  title: string;
  category: string;
  summary: string;
  imageUrl: string;
}

const CaseStudyCard = ({ slug, title, category, summary, imageUrl }: CaseStudyCardProps) => {
  return (
    <Link to={`/casos/${slug}`}>
      <Card className="overflow-hidden h-full flex flex-col group transition-all hover:shadow-xl">
        <CardHeader className="p-0">
          <div className="aspect-video overflow-hidden">
            <img
              src={imageUrl}
              alt={title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
        </CardHeader>
        <CardContent className="p-6 flex-grow">
          <Badge variant="secondary" className="mb-2">{category}</Badge>
          <h3 className="text-xl font-bold font-sans mb-2 group-hover:text-primary transition-colors">{title}</h3>
          <p className="text-muted-foreground text-sm line-clamp-3">{summary}</p>
        </CardContent>
        <CardFooter className="p-6 pt-0">
          <div className="flex items-center text-primary font-semibold text-sm">
            Ver estudo de caso
            <ArrowRight className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
};

export default CaseStudyCard;