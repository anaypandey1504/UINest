import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Palette, Menu, Search, Brush, PenTool } from "lucide-react";

const Header = () => {
  return (
    <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 group">
              <div className="relative">
                <div className="w-8 h-8 bg-hero-gradient rounded-lg flex items-center justify-center transform group-hover:rotate-12 transition-all duration-300">
                  <Palette className="w-4 h-4 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-creative rounded-full animate-creative-pulse" />
              </div>
              <h1 className="text-xl font-bold bg-hero-gradient bg-clip-text text-transparent">SaaSKart Lite</h1>
              <Badge variant="secondary" className="text-xs animate-wobble">Beta</Badge>
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <a href="#templates" className="text-sm font-medium hover:text-primary transition-all duration-300 hover:scale-105 relative group">
              Templates
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-creative-gradient group-hover:w-full transition-all duration-300" />
            </a>
            <a href="#features" className="text-sm font-medium hover:text-primary transition-all duration-300 hover:scale-105 relative group">
              Features
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-creative-gradient group-hover:w-full transition-all duration-300" />
            </a>
            <a href="#pricing" className="text-sm font-medium hover:text-primary transition-all duration-300 hover:scale-105 relative group">
              Pricing
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-creative-gradient group-hover:w-full transition-all duration-300" />
            </a>
          </nav>

          <div className="flex items-center space-x-3">
            <Button variant="ghost" size="icon" className="md:hidden hover:animate-wobble">
              <Menu className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="hover:rotate-12 transition-all duration-300">
              <Search className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="sm" className="group">
              <PenTool className="h-4 w-4 mr-2 group-hover:rotate-12 transition-all duration-300" />
              Sign in
            </Button>
            <Button variant="creative" size="sm" className="group">
              <Brush className="h-4 w-4 mr-2 group-hover:animate-float" />
              Get Started
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;