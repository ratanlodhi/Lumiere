export function AboutPage() {
  return (
    <div className="min-h-screen pt-20 bg-[#F0EFEE]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-serif text-[#050303] mb-6">About Lumière</h1>
          <p className="text-xl text-[#6E6D6D] leading-relaxed">
            Crafting timeless elegance since 1985
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8 md:p-12 mb-12">
          <h2 className="text-3xl font-serif text-[#050303] mb-6">Our Story</h2>
          <div className="space-y-4 text-lg text-[#6E6D6D] leading-relaxed">
            <p>
              Lumière began with a simple vision: to create jewelry that captures life's most precious moments with timeless elegance and exceptional craftsmanship.
            </p>
            <p>
              For over three decades, we have been dedicated to sourcing the finest materials and working with master artisans who share our passion for perfection. Each piece in our collection tells a story of dedication, artistry, and love.
            </p>
            <p>
              Our commitment to excellence extends beyond our products. We believe in sustainable practices, ethical sourcing, and building lasting relationships with our clients who trust us to celebrate their most important moments.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <div className="text-4xl font-serif text-[#93634A] mb-4">38+</div>
            <h3 className="text-xl font-serif text-[#050303] mb-2">Years of Excellence</h3>
            <p className="text-[#6E6D6D]">Trusted by generations</p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <div className="text-4xl font-serif text-[#93634A] mb-4">10,000+</div>
            <h3 className="text-xl font-serif text-[#050303] mb-2">Happy Clients</h3>
            <p className="text-[#6E6D6D]">Celebrating special moments</p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <div className="text-4xl font-serif text-[#93634A] mb-4">100%</div>
            <h3 className="text-xl font-serif text-[#050303] mb-2">Ethically Sourced</h3>
            <p className="text-[#6E6D6D]">Commitment to sustainability</p>
          </div>
        </div>
      </div>
    </div>
  );
}
