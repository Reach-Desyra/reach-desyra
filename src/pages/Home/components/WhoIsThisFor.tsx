const WhoIsThisFor = () => {
  return (
    <section className="py-16 bg-teal-50">
      <div className="container mx-auto px-4 max-w-5xl">

        <h2 className="text-3xl md:text-4xl font-bold text-center mb-10 text-primary">
          Who Is REACH Desyra For?
        </h2>

        <p className="text-lg text-muted-foreground leading-relaxed mb-10 text-center max-w-3xl mx-auto">
          REACH Desyra for Jewellery Design serves professionals and organisations that need precise, repeatable, and visually compelling jewellery artwork to drive design, production, and sales.
        </p>

        {/* Design studios */}
        <div className="mb-8">
          <h3 className="text-xl font-bold mb-3 text-primary">
            Jewellery Design Studios and In-House Design Teams
          </h3>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>
              Develop signature motifs, forms, and surface patterns with full control over proportion and detail.
            </li>
            <li>
              Maintain shared templates and libraries so multiple designers can work within one visual system.
            </li>
          </ul>
        </div>

        {/* Manufacturers */}
        <div className="mb-8">
          <h3 className="text-xl font-bold mb-3 text-primary">
            Jewellery Manufacturers and OEM/ODM Suppliers
          </h3>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>
              Convert client briefs into accurate artwork for prototyping, casting, laser cutting, and engraving.
            </li>
            <li>
              Keep designs, revisions, and variants organised in structured vector files that production can trust.
            </li>
          </ul>
        </div>

        {/* Independent designers */}
        <div className="mb-8">
          <h3 className="text-xl font-bold mb-3 text-primary">
            Independent Jewellery Designers and Ateliers
          </h3>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>
              Move from sketchbook concepts to clean digital drawings ready for workshops and retailers.
            </li>
            <li>
              Present collections, capsules, and collaborations in a professional, brand-aligned way.
            </li>
          </ul>
        </div>

        {/* Fashion brands */}
        <div className="mb-8">
          <h3 className="text-xl font-bold mb-3 text-primary">
            Fashion, Costume, and Accessory Brands with Jewellery Lines
          </h3>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>
              Align jewellery graphics with broader brand visuals used across apparel, accessories, and packaging.
            </li>
            <li>
              Rapidly adapt motifs and shapes for seasonal drops, trends, and special editions.
            </li>
          </ul>
        </div>

        {/* Laser-cut makers */}
        <div className="mb-8">
          <h3 className="text-xl font-bold mb-3 text-primary">
            Laser-Cut Jewellery Makers and Craft Entrepreneurs
          </h3>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>
              Design cut-ready earrings, pendants, charms, and display pieces tailored for laser cutting.
            </li>
            <li>
              Set up precise hole sizes, offsets, and spacing that perform consistently in different materials.
            </li>
          </ul>
        </div>

        {/* E-commerce */}
        <div className="mb-8">
          <h3 className="text-xl font-bold mb-3 text-primary">
            Jewellery E-Commerce Brands and Marketplaces
          </h3>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>
              Create clean icons, line-art visuals, and vector illustrations for websites, apps, and marketing campaigns.
            </li>
            <li>
              Design jewellery cards, inserts, and mini lookbooks that ship with orders and reinforce the brand.
            </li>
          </ul>
        </div>

        {/* Education */}
        <div>
          <h3 className="text-xl font-bold mb-3 text-primary">
            Jewellery Education Institutes and Training Academies
          </h3>
          <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
            <li>
              Teach industry-relevant digital workflows for 2D jewellery design and laser-ready files.
            </li>
            <li>
              Build curriculum and assignments aligned with real-world manufacturing and branding practices.
            </li>
          </ul>
        </div>

      </div>
    </section>
  );
};

export default WhoIsThisFor;