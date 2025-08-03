export default function Expertise() {
  const expertise = [
    {
      image: "/images/softwareDevelopment.png",
      title: "Software Development",
    },
    {
      image: "/images/gaming.png",
      title: "Gaming",
    },
    {
      image: "/images/blockChainNFTs.png",
      title: "BlockChain/NFTs",
    },
    {
      image: "/images/marketResearch.png",
      title: "Market Research",
    },
    {
      image: "/images/managementConsulting.png",
      title: "Management Consulting",
    },
    {
      image: "/images/eventHosting.png",
      title: "Event Hosting",
    },
  ];

  return (
    <section id="services" className="bg-white  px-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-5xl mx-auto mt-20">
        {expertise.map((expertise, index) => (
          <div key={index} className="text-center">
            <img
              src={expertise.image}
              alt={expertise.title}
              className="mx-auto w-32 h-32 mb-4"
            />
            <h3 className="text-lg font-medium">{expertise.title}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}
