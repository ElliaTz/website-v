export default function Portfolio() {
  return (
    <section id="portfolio" className=" text-center mt-24">
      <h2 className="text-3xl font-bold mb-12">Portfolio</h2>

      {/* Link for the website*/}
      <a
        href="http://goozy.eu/"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block cursor-pointer"
      >
        {/*mobile phone display*/}
        <div className="w-[220px] h-[440px] sm:w-[250px] sm:h-[500px] mx-auto rounded-[2rem] bg-black relative shadow-2xl border-[6px] border-black transition-transform duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(0,0,0,0.3)]">
          {/* Inner screen */}
          <div className="absolute top-[20px] bottom-[20px] left-[6px] right-[6px] bg-white rounded-[1.5rem] overflow-hidden z-10">
            <img
              src="/images/portfolioImage.png"
              alt="App Screenshot"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </a>
    </section>
  );
}
