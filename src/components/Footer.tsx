import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Github, Twitter, MessageCircle, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-muted/30 border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-hero-gradient rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">SK</span>
              </div>
              <h3 className="text-xl font-bold">SaaSKart Lite</h3>
              <Badge variant="secondary" className="text-xs">Beta</Badge>
            </div>
            <p className="text-muted-foreground text-sm">
              Build and deploy SaaS templates in minutes. Zero config, maximum impact.
            </p>
            <div className="flex space-x-2">
              <Button variant="ghost" size="icon">
                <Github className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon">
                <Twitter className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon">
                <MessageCircle className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon">
                <Mail className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Templates */}
          <div>
            <h4 className="font-semibold mb-4">Templates</h4>
            <div className="space-y-2 text-sm">
              <a href="#" className="block text-muted-foreground hover:text-primary transition-colors">Blog Templates</a>
              <a href="#" className="block text-muted-foreground hover:text-primary transition-colors">Dashboard Templates</a>
              <a href="#" className="block text-muted-foreground hover:text-primary transition-colors">E-commerce Templates</a>
              <a href="#" className="block text-muted-foreground hover:text-primary transition-colors">Landing Pages</a>
            </div>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <div className="space-y-2 text-sm">
              <a href="#" className="block text-muted-foreground hover:text-primary transition-colors">Documentation</a>
              <a href="#" className="block text-muted-foreground hover:text-primary transition-colors">API Reference</a>
              <a href="#" className="block text-muted-foreground hover:text-primary transition-colors">Community</a>
              <a href="#" className="block text-muted-foreground hover:text-primary transition-colors">Support</a>
            </div>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <div className="space-y-2 text-sm">
              <a href="#" className="block text-muted-foreground hover:text-primary transition-colors">About</a>
              <a href="#" className="block text-muted-foreground hover:text-primary transition-colors">Blog</a>
              <a href="#" className="block text-muted-foreground hover:text-primary transition-colors">Careers</a>
              <a href="#" className="block text-muted-foreground hover:text-primary transition-colors">Contact</a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t text-center text-sm text-muted-foreground">
          <p>&copy; 2024 SaaSKart Lite. All rights reserved. Built with ❤️ for developers.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;