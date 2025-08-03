export default function AboutUs() {
  return (
    <section id="about" className="text-center mt-24">
      <h2 className="text-3xl font-bold mb-12">About Us</h2>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-12 text-left">
        {/* Who are we */}
        <div className="col-span-1 md:col-span-2 flex flex-col h-full ">
          <div>
            <h3 className="text-xl font-bold mb-4">Who are we?</h3>
            <p className="text-gray-700 leading-relaxed w-full">
              Virkia Ltd consists of a network of business professionals,
              software engineers, marketing experts, and commercial
              representatives who help you seize opportunities and become
              disruptors in your industry.
            </p>
          </div>
          <img
            src="/images/WhoAreWe.png"
            alt="We"
            className="w-full max-w-xs mx-auto "
          />
        </div>

        {/* What we offer  */}
        <div className="col-span-1 md:col-span-3 flex flex-col h-full">
          <div>
            <h3 className="text-xl font-bold mb-4">What we offer?</h3>
            <p className="text-gray-700 leading-relaxed  w-full">
              We help companies digitize their physical environments and support
              entrepreneurs in building their startups. We create white-label
              platforms tailored to commercialize your ideas. We consult small
              and medium-sized companies to develop and implement digital
              services and tools that transform today’s opportunities into
              tomorrow’s real products in the global market.
            </p>
          </div>
          <img
            src="/images/WhatWeOffer.png"
            alt="Offer"
            className="w-full max-w-xs mx-auto "
          />
        </div>
      </div>
    </section>
  );
}
