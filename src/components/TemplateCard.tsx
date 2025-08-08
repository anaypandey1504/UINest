import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Palette, Download, Eye, Star, Brush } from "lucide-react";

interface TemplateCardProps {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  tags: string[];
  stars: number;
  onPreview: (id: string) => void;
  onDeploy: (id: string) => void;
  onDownload: (id: string) => void;
}

const TemplateCard = ({ 
  id, 
  title, 
  description, 
  image, 
  category, 
  tags, 
  stars,
  onPreview,
  onDeploy,
  onDownload 
}: TemplateCardProps) => {
  return (
    <Card className="group bg-card-gradient border-0 shadow-elegant hover:shadow-creative-glow transition-all duration-500 transform hover:scale-105 hover:rotate-1 cursor-pointer">
      <CardHeader className="p-0">
        <div className="relative overflow-hidden rounded-t-lg">
          <img 
            src={image} 
            alt={title}
            className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          {/* Floating preview button with design flair */}
          <Button 
            variant="secondary" 
            size="icon"
            className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-2 group-hover:translate-y-0 hover:animate-wobble backdrop-blur-sm bg-white/80"
            onClick={() => onPreview(id)}
          >
            <Eye className="h-4 w-4" />
          </Button>
          
          {/* Creative corner accent */}
          <div className="absolute top-0 left-0 w-16 h-16 bg-creative-gradient opacity-20 transform -rotate-45 translate-x-[-50%] translate-y-[-50%] group-hover:opacity-40 transition-opacity duration-500" />
        </div>
      </CardHeader>
      
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-2">
          <Badge variant="secondary" className="text-xs bg-creative-gradient text-white font-medium">
            {category}
          </Badge>
          <div className="flex items-center text-xs text-muted-foreground group-hover:text-primary transition-colors duration-300">
            <Star className="h-3 w-3 mr-1 fill-primary text-primary animate-creative-pulse" />
            {stars}
          </div>
        </div>
        
        <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors duration-300 group-hover:animate-float">
          {title}
        </h3>
        
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
          {description}
        </p>
        
        <div className="flex flex-wrap gap-1 mb-4">
          {tags.map((tag, index) => (
            <Badge 
              key={tag} 
              variant="outline" 
              className="text-xs hover:bg-primary hover:text-primary-foreground transition-all duration-300 cursor-pointer"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {tag}
            </Badge>
          ))}
        </div>
      </CardContent>
      
      <CardFooter className="p-4 pt-0 flex gap-2">
        <Button 
          variant="creative" 
          size="sm" 
          className="flex-1 group"
          onClick={() => onDeploy(id)}
        >
          <Palette className="h-3 w-3 mr-1 group-hover:rotate-12 transition-all duration-300" />
          Create
        </Button>
        <Button 
          variant="outline" 
          size="sm"
          onClick={() => onDownload(id)}
          className="hover:rotate-3 transition-all duration-300"
        >
          <Download className="h-3 w-3" />
        </Button>
      </CardFooter>
    </Card>
  );
};

export default TemplateCard;