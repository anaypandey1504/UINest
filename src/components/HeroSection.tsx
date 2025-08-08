import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Palette, Brush, PenTool, Layers, Sparkles } from "lucide-react";
import { FloatingElement, PaintSplash, BrushStroke, DesignToolIcon } from "./DesignElements";
import heroImage from "@/assets/hero-image.jpg";

const HeroSection = () => {
  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      {/* Artistic background elements */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-background/80" />
        <PaintSplash className="top-20 left-10 animate-paint-drip" />
        <PaintSplash className="top-40 right-20 animate-paint-drip" />
        <BrushStroke className="top-32 left-1/4 opacity-20" />
        <BrushStroke className="bottom-20 right-1/3 opacity-15 rotate-45" />
      </div>
      
      <div className="container mx-auto px-4 relative">
        <div className="max-w-4xl mx-auto text-center relative">
          <Badge variant="secondary" className="mb-6 text-sm font-medium group hover:scale-105 transition-all duration-300">
            <Sparkles className="h-3 w-3 mr-1 group-hover:animate-creative-pulse" />
            Design-first template platform
          </Badge>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 relative">
            Create & Deploy
            <span className="bg-hero-gradient bg-clip-text text-transparent block animate-creative-pulse">
              Designer Templates
            </span>
            <span className="text-2xl md:text-3xl lg:text-4xl block mt-2 text-muted-foreground">
              with Creative Flair
            </span>
            
            {/* Floating design elements around the title */}
            <FloatingElement delay={0.5} className="top-0 -left-16 hidden lg:block">
              <DesignToolIcon icon={Palette} delay={0} />
            </FloatingElement>
            <FloatingElement delay={1} className="-top-8 -right-12 hidden lg:block">
              <DesignToolIcon icon={Brush} delay={1} />
            </FloatingElement>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            Choose from our curated collection of beautifully designed SaaS templates. 
            Built by designers, for creators who value both function and aesthetics.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button variant="hero" size="xl" className="group relative overflow-hidden">
              <PenTool className="h-5 w-5 mr-2 group-hover:rotate-12 transition-all duration-300" />
              Start Creating
              <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
              <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 skew-x-12" />
            </Button>
            <Button variant="creative" size="xl" className="group">
              <Layers className="h-5 w-5 mr-2 group-hover:animate-float" />
              Browse Templates
            </Button>
          </div>
          
          <div className="relative max-w-4xl mx-auto">
            <div className="relative rounded-2xl overflow-hidden shadow-glow transform hover:scale-105 transition-all duration-500 group">
              <img 
                src={heroImage} 
                alt="Designer SaaS Templates"
                className="w-full h-auto group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-hero-gradient opacity-10 group-hover:opacity-20 transition-opacity duration-500" />
              
              {/* Interactive overlay elements */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute top-4 left-4 w-16 h-16 bg-white/10 backdrop-blur rounded-lg flex items-center justify-center">
                  <Palette className="w-8 h-8 text-white animate-creative-pulse" />
                </div>
                <div className="absolute bottom-4 right-4 w-14 h-14 bg-white/10 backdrop-blur rounded-lg flex items-center justify-center">
                  <Brush className="w-7 h-7 text-white animate-wobble" />
                </div>
              </div>
            </div>
            
            {/* Floating creative elements */}
            <FloatingElement delay={0} className="-top-6 -left-6">
              <div className="w-24 h-24 bg-card-gradient rounded-2xl shadow-brush flex items-center justify-center animate-creative-pulse hover:animate-wobble cursor-pointer">
                <span className="text-3xl">🎨</span>
              </div>
            </FloatingElement>
            
            <FloatingElement delay={1.5} className="-bottom-6 -right-6">
              <div className="w-20 h-20 bg-card-gradient rounded-xl shadow-brush flex items-center justify-center animate-creative-pulse hover:animate-wobble cursor-pointer">
                <span className="text-2xl">✨</span>
              </div>
            </FloatingElement>

            <FloatingElement delay={2} className="top-1/2 -left-12 hidden xl:block">
              <div className="w-16 h-16 bg-brush-gradient rounded-full shadow-creative-glow flex items-center justify-center animate-float">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
            </FloatingElement>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;