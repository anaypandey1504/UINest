import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { GitBranch, Download, ExternalLink, Star, Check } from "lucide-react";

interface TemplateModalProps {
  template: {
    id: string;
    title: string;
    description: string;
    image: string;
    category: string;
    tags: string[];
    stars: number;
    tech: string[];
    features: string[];
    demoUrl: string;
    githubUrl: string;
  };
  onClose: () => void;
  onDeploy: (id: string) => void;
  onDownload: (id: string) => void;
}

const TemplateModal = ({ template, onClose, onDeploy, onDownload }: TemplateModalProps) => {
  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            <span className="text-2xl">{template.title}</span>
            <Badge variant="secondary">{template.category}</Badge>
            <div className="flex items-center text-sm text-muted-foreground ml-auto">
              <Star className="h-4 w-4 mr-1 fill-primary text-primary" />
              {template.stars}
            </div>
          </DialogTitle>
        </DialogHeader>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Preview Image */}
          <div className="space-y-4">
            <div className="relative rounded-lg overflow-hidden border">
              <img 
                src={template.image} 
                alt={template.title}
                className="w-full h-64 object-cover"
              />
            </div>
            
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="flex-1">
                <ExternalLink className="h-4 w-4 mr-2" />
                Live Demo
              </Button>
              <Button variant="outline" size="sm" className="flex-1">
                <GitBranch className="h-4 w-4 mr-2" />
                View Code
              </Button>
            </div>
          </div>

          {/* Template Details */}
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold mb-2">Description</h3>
              <p className="text-muted-foreground leading-relaxed">
                {template.description}
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-3">Technologies</h3>
              <div className="flex flex-wrap gap-2">
                {template.tech.map((tech) => (
                  <Badge key={tech} variant="outline" className="text-xs">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-3">Features</h3>
              <div className="grid grid-cols-1 gap-2">
                {template.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-primary flex-shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-3">Tags</h3>
              <div className="flex flex-wrap gap-1">
                {template.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t">
          <Button 
            variant="hero" 
            size="lg" 
            className="flex-1"
            onClick={() => onDeploy(template.id)}
          >
            <GitBranch className="h-4 w-4 mr-2" />
            Deploy to GitHub
          </Button>
          <Button 
            variant="outline" 
            size="lg"
            onClick={() => onDownload(template.id)}
          >
            <Download className="h-4 w-4 mr-2" />
            Download ZIP
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default TemplateModal;