import { Link } from "react-router-dom";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Calendar, User } from "lucide-react";

interface BlogPostCardProps {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  imageUrl: string;
  author: string;
  date: string;
}

const BlogPostCard = ({ slug, title, category, excerpt, imageUrl, author, date }: BlogPostCardProps) => {
  return (
    <Link to={`/blog/${slug}`}>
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
          <Badge variant="default" className="mb-2 bg-primary/80">{category}</Badge>
          <h3 className="text-xl font-bold font-sans mb-2 group-hover:text-primary transition-colors">{title}</h3>
          <p className="text-muted-foreground text-sm line-clamp-3">{excerpt}</p>
        </CardContent>
        <CardFooter className="p-6 pt-0 flex justify-between items-center text-xs text-muted-foreground">
            <div className="flex items-center gap-4">
                <div className="flex items-center">
                    <User className="h-4 w-4 mr-1.5" />
                    <span>{author}</span>
                </div>
                <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-1.5" />
                    <span>{date}</span>
                </div>
            </div>
            <div className="flex items-center text-primary font-semibold text-sm">
                <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
            </div>
        </CardFooter>
      </Card>
    </Link>
  );
};

export default BlogPostCard;