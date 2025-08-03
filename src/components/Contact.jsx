import { MapPinIcon, EnvelopeIcon, PhoneIcon } from "@heroicons/react/24/solid";

export default function Contact() {
  return (
    <section id="contact" className=" text-center  mt-24">
      <h2 className="text-3xl font-bold mb-20">Contact</h2>

      {/* Contact  */}
      <div className="bg-softTeal pb-10 ">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center text-gray-700">
          {/* Address */}
          <div>
            <div className="-mt-8 bg-black text-white w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-3">
              <MapPinIcon className="w-8 h-8" />
            </div>
            <p className="text-sm leading-relaxed">
              10 Pythagorou Str, Strovolos,
              <br />
              Lefkosia, Zip Code 2040, CYPRUS
            </p>
          </div>

          {/* Email */}
          <div>
            <div className="-mt-8 bg-black text-white w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-3">
              <EnvelopeIcon className="w-8 h-8" />
            </div>
            <p className="text-sm">info@virkia.com</p>
          </div>

          {/* Phone */}
          <div>
            <div className="-mt-8 bg-black text-white w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-3">
              <PhoneIcon className="w-8 h-8" />
            </div>
            <p className="text-sm">+35724040089</p>
          </div>
        </div>
        {/*Credits */}
        <p className="text-sm text-gray-600 mt-20">
          Illustrations for{" "}
          <a
            href="https://storyset.com/work"
            className="text-blue-700 underline"
          >
            Work
          </a>
          ,{" "}
          <a
            href="https://storyset.com/web"
            className="text-blue-700 underline"
          >
            Web
          </a>
          ,{" "}
          <a
            href="https://storyset.com/people"
            className="text-blue-700 underline"
          >
            People
          </a>
          ,{" "}
          <a
            href="https://storyset.com/online"
            className="text-blue-700 underline"
          >
            Online
          </a>
          ,{" "}
          <a
            href="https://storyset.com/business"
            className="text-blue-700 underline"
          >
            Business
          </a>{" "}
          by <strong>Storyset</strong>
        </p>
      </div>
    </section>
  );
}
