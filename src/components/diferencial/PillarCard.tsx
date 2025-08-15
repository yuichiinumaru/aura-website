import { LucideIcon } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

interface PillarCardProps {
  icon: LucideIcon;
  title: string;
  children: React.ReactNode;
}

const PillarCard = ({ icon: Icon, title, children }: PillarCardProps) => {
  return (
    <Card className="h-full shadow-sm hover:shadow-md transition-shadow">
      <CardHeader className="flex flex-row items-center gap-4">
        <div className="bg-accent rounded-full p-3">
          <Icon className="h-6 w-6 text-primary" />
        </div>
        <CardTitle className="font-sans">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">{children}</p>
      </CardContent>
    </Card>
  );
};

export default PillarCard;