import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import TemplateCard from "./TemplateCard";
import TemplateModal from "./TemplateModal";
import templateBlog from "@/assets/template-blog.jpg";
import templateCrm from "@/assets/template-crm.jpg";
import templateDashboard from "@/assets/template-dashboard.jpg";

const templates = [
  {
    id: "blog-template",
    title: "Modern Blog",
    description: "A clean, SEO-optimized blog template with dark mode, comments, and analytics integration.",
    image: templateBlog,
    category: "Blog",
    tags: ["React", "TypeScript", "SEO", "Dark Mode"],
    stars: 1247,
    tech: ["Next.js", "Tailwind CSS", "MDX", "Vercel Analytics"],
    features: ["SEO Optimized", "Dark Mode", "Comment System", "Analytics", "RSS Feed"],
    demoUrl: "https://blog-demo.saaskart.com",
    githubUrl: "https://github.com/saaskart/blog-template"
  },
  {
    id: "crm-dashboard",
    title: "CRM Dashboard",
    description: "Complete customer relationship management system with contacts, deals, and reporting.",
    image: templateCrm,
    category: "CRM",
    tags: ["React", "Dashboard", "Charts", "API"],
    stars: 892,
    tech: ["React", "TypeScript", "Recharts", "Supabase"],
    features: ["Contact Management", "Deal Pipeline", "Reports & Analytics", "Team Collaboration"],
    demoUrl: "https://crm-demo.saaskart.com",
    githubUrl: "https://github.com/saaskart/crm-template"
  },
  {
    id: "analytics-dashboard",
    title: "Analytics Dashboard",
    description: "Comprehensive analytics dashboard with real-time data visualization and custom metrics.",
    image: templateDashboard,
    category: "Analytics",
    tags: ["Vue", "Charts", "Real-time", "API"],
    stars: 634,
    tech: ["Vue 3", "Chart.js", "WebSocket", "Node.js"],
    features: ["Real-time Data", "Custom Metrics", "Export Reports", "Multi-tenant"],
    demoUrl: "https://analytics-demo.saaskart.com",
    githubUrl: "https://github.com/saaskart/analytics-template"
  },
  {
    id: "ecommerce-store",
    title: "E-commerce Store",
    description: "Full-featured online store with cart, payments, and inventory management.",
    image: templateBlog,
    category: "E-commerce",
    tags: ["React", "Stripe", "Inventory", "Mobile"],
    stars: 1156,
    tech: ["Next.js", "Stripe", "Prisma", "PostgreSQL"],
    features: ["Payment Processing", "Inventory Management", "Order Tracking", "Mobile Responsive"],
    demoUrl: "https://store-demo.saaskart.com",
    githubUrl: "https://github.com/saaskart/ecommerce-template"
  },
  {
    id: "landing-page",
    title: "SaaS Landing",
    description: "High-converting SaaS landing page with pricing tables and feature showcases.",
    image: templateCrm,
    category: "Landing",
    tags: ["HTML", "CSS", "Responsive", "SEO"],
    stars: 2103,
    tech: ["HTML5", "Tailwind CSS", "Alpine.js", "AOS"],
    features: ["High Conversion", "Pricing Tables", "Testimonials", "A/B Testing Ready"],
    demoUrl: "https://landing-demo.saaskart.com",
    githubUrl: "https://github.com/saaskart/landing-template"
  },
  {
    id: "task-manager",
    title: "Task Manager",
    description: "Collaborative task management with kanban boards, time tracking, and team features.",
    image: templateDashboard,
    category: "Productivity",
    tags: ["React", "Kanban", "Teams", "Time Tracking"],
    stars: 756,
    tech: ["React", "DnD Kit", "Socket.io", "MongoDB"],
    features: ["Kanban Boards", "Time Tracking", "Team Collaboration", "File Attachments"],
    demoUrl: "https://tasks-demo.saaskart.com",
    githubUrl: "https://github.com/saaskart/task-template"
  }
];

const categories = ["All", "Blog", "CRM", "Analytics", "E-commerce", "Landing", "Productivity"];

const TemplateGallery = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedTemplate, setSelectedTemplate] = useState<typeof templates[0] | null>(null);

  const filteredTemplates = selectedCategory === "All" 
    ? templates 
    : templates.filter(template => template.category === selectedCategory);

  const handlePreview = (id: string) => {
    const template = templates.find(t => t.id === id);
    if (template) {
      setSelectedTemplate(template);
    }
  };

  const handleDeploy = (id: string) => {
    console.log("Deploy template:", id);
    // Implementation for GitHub deployment
  };

  const handleDownload = (id: string) => {
    console.log("Download template:", id);
    // Implementation for ZIP download
  };

  return (
    <section id="templates" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Choose Your Perfect Template
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Production-ready templates built with modern frameworks. Each template is carefully crafted 
            and optimized for performance, SEO, and user experience.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
              className="transition-all duration-200"
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Template Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredTemplates.map((template) => (
            <TemplateCard
              key={template.id}
              {...template}
              onPreview={handlePreview}
              onDeploy={handleDeploy}
              onDownload={handleDownload}
            />
          ))}
        </div>

        {/* Stats */}
        <div className="text-center">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto">
            <div>
              <div className="text-2xl font-bold text-primary">50+</div>
              <div className="text-sm text-muted-foreground">Templates</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary">10k+</div>
              <div className="text-sm text-muted-foreground">Deployments</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary">99.9%</div>
              <div className="text-sm text-muted-foreground">Uptime</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary">24/7</div>
              <div className="text-sm text-muted-foreground">Support</div>
            </div>
          </div>
        </div>
      </div>

      {/* Template Modal */}
      {selectedTemplate && (
        <TemplateModal
          template={selectedTemplate}
          onClose={() => setSelectedTemplate(null)}
          onDeploy={handleDeploy}
          onDownload={handleDownload}
        />
      )}
    </section>
  );
};

export default TemplateGallery;