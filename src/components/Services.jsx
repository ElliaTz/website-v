import {
  CodeBracketIcon,
  ChatBubbleLeftRightIcon,
  MagnifyingGlassIcon,
  CalendarDaysIcon,
} from "@heroicons/react/24/solid";

export default function Services() {
  {
    /*declaration of services objects */
  }
  const services = [
    {
      icon: <CodeBracketIcon className="w-12 h-12 text-gray-700" />,
      title: "Development",
      description:
        "Our IT team is dedicated to design and develop mobile technology and apps, in less than three months",
    },
    {
      icon: <ChatBubbleLeftRightIcon className="w-12 h-12 text-gray-700" />,
      title: "Consulting",
      description: "Consulting is our business. Materialize is yours",
    },
    {
      icon: <MagnifyingGlassIcon className="w-12 h-12 text-gray-700" />,
      title: "Market Research",
      description:
        "We provide all the tools you need to get the feedback from your audiences",
    },
    {
      icon: <CalendarDaysIcon className="w-12 h-12 text-gray-700" />,
      title: "Event Organization",
      description: "Experience from more than 50 events over 15 years period",
    },
  ];

  return (
    <>
      <section id="services" className="bg-white  px-12 ">
        <h2 className="text-3xl font-bold text-center mb-12">Services</h2>
        {/*creation of 2 columns for the service cards*/}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-10 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-softTeal rounded-2xl p-6 text-center shadow-md w-full"
            >
              <div className="flex justify-center mb-4">
                <div className="bg-gradient-to-br from-white to-gray-200 shadow-md p-4 rounded-full">
                  {service.icon}
                </div>
              </div>
              <h3 className="text-lg sm:text-xl font-bold mb-3">
                {service.title}
              </h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
