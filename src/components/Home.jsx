export default function Home() {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col items-center justify-center text-center px-4"
    >
      {/*titles*/}
      <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900">
        Innovate. Disrupt. Transform.
      </h1>
      <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-cyan-600 mt-2">
        The Future Starts Here.
      </h1>
      <p className="text-gray-600 text-sm sm:text-base md:text-lg max-w-3xl mt-6">
        Empowering companies to transform, innovate and lead in a digital-first
        world.
      </p>
    </section>
  );
}
