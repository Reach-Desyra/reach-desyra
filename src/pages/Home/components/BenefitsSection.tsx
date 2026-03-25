import { PenTool, Zap, Settings, Layers, Package, BookOpen } from "lucide-react";

const BenefitsSection = () => {
  const benefits = [
    {
      icon: PenTool,
      title: "Turns Sketches into Production-Ready Designs",
      description:
        "Convert hand-drawn ideas into precise, editable vector artwork that workshops and factories can execute reliably with full control over curves, proportions, and detailing."
    },
    {
      icon: Zap,
      title: "Faster Collection Development and Variations",
      description:
        "Quickly build variations in size, stone layout, and design details, enabling you to create cohesive product families and speed up collection development."
    },
    {
      icon: Settings,
      title: "Optimized for Laser and CNC Workflows",
      description:
        "Create accurate cut, engrave, and etch paths that perform consistently on machines, reducing trial-and-error and improving production efficiency."
    },
    {
      icon: Layers,
      title: "Aligned Product, Packaging, and Branding",
      description:
        "Use the same design language across jewellery, packaging, tags, and branding elements to create a strong and consistent brand identity."
    },
    {
      icon: Package,
      title: "Professional Presentation for Buyers",
      description:
        "Present clean technical sheets, multiple views, and structured layouts that help buyers and merchandisers understand designs clearly and make faster decisions."
    },
    {
      icon: BookOpen,
      title: "Reusable Design Libraries for Speed",
      description:
        "Build libraries of motifs, shapes, and components that can be reused across projects, making future design work faster, consistent, and more efficient."
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-teal-700">
          Benefits of REACH Desyra
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Design precise jewellery artwork, accelerate production workflows, and build stronger collections with confidence.
        </p>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-gray-50 p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex items-start space-x-4">
                <div className="bg-teal-50 p-3 rounded-lg flex-shrink-0">
                  <benefit.icon className="w-8 h-8 text-black" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-teal-500 mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;