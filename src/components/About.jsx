import stackImage from "../assets/about/yusuf-avatar.png";
import { aboutContent } from "../data/portfolioData";

const CounsellingIcon = () => (
  <div className="flex flex-col items-center gap-3">
    <svg
      className="w-16 h-16 md:w-20 md:h-20"
      viewBox="0 0 64 64"
      fill="none"
    >
      <path
        d="M32 8C20 8 10 17 10 29C10 38 16 46 24 50L22 58L32 53L42 58L40 50C48 46 54 38 54 29C54 17 44 8 32 8Z"
        stroke="white"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M26 26C28 23 36 23 38 26C40 29 38 35 32 38C26 35 24 29 26 26Z"
        stroke="white"
        strokeWidth="2.5"
      />
    </svg>

    <span className="text-sm font-bold uppercase tracking-wider text-white">
      Counselling
    </span>
  </div>
);

const TherapyIcon = () => (
  <div className="flex flex-col items-center gap-3">
    <svg
      className="w-16 h-16 md:w-20 md:h-20"
      viewBox="0 0 64 64"
      fill="none"
    >
      <path
        d="M32 54L28 50C16 39 10 32 10 22C10 15 15 10 22 10C26 10 30 12 32 16C34 12 38 10 42 10C49 10 54 15 54 22C54 32 48 39 36 50L32 54Z"
        stroke="white"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M32 20V34"
        stroke="white"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M25 27H39"
        stroke="white"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>

    <span className="text-sm font-bold uppercase tracking-wider text-white">
      Therapy
    </span>
  </div>
);

const WellBeingIcon = () => (
  <div className="flex flex-col items-center gap-3">
    <svg
      className="w-16 h-16 md:w-20 md:h-20"
      viewBox="0 0 64 64"
      fill="none"
    >
      <path
        d="M32 52V26"
        stroke="white"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M32 28C18 28 18 14 32 12C46 14 46 28 32 28Z"
        stroke="white"
        strokeWidth="3"
      />
      <path
        d="M32 40C22 40 22 30 32 28C42 30 42 40 32 40Z"
        stroke="white"
        strokeWidth="3"
      />
    </svg>

    <span className="text-sm font-bold uppercase tracking-wider text-white">
      Well-being
    </span>
  </div>
);

const About = () => {
  return (
    <section
      id="about"
      className="bg-[#ff2a2a] pt-20 pb-40 px-6 md:px-12 w-full relative overflow-hidden font-sans"
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-16 items-start">

        {/* Left Side */}
        <div className="flex flex-col items-center w-full md:w-[350px] shrink-0 mt-12 md:mt-0">

          <div
            data-aos="drop-bounce"
            className="relative flex justify-center w-full"
          >

            <div className="absolute -top-32 left-1/2 w-3 h-40 bg-black -translate-x-1/2 shadow-inner z-0"></div>

            <div className="absolute -top-6 left-1/2 w-6 h-12 bg-gray-300 rounded border border-gray-400 -translate-x-1/2 z-10 shadow-[0_2px_10px_rgba(0,0,0,0.3)]"></div>

            <div className="bg-gray-900 w-full max-w-[280px] rounded-2xl p-3 shadow-[0_20px_40px_rgba(0,0,0,0.4)] relative z-20 -rotate-3 hover:rotate-0 transition-transform duration-500">

              <div className="absolute -top-3 left-1/2 w-16 h-6 bg-gray-900 rounded-t-xl -translate-x-1/2 flex justify-center items-center">
                <div className="w-8 h-2 bg-black/30 rounded-full shadow-inner"></div>
              </div>

              <div className="w-full aspect-[3/4] overflow-hidden rounded-xl bg-gray-800">
                <img
                  src={stackImage}
                  alt="Vaishnavi Mauli"
                  className="w-full h-full object-cover object-top"
                />
              </div>

            </div>

          </div>

        </div>

        {/* Right Side */}
        <div
          data-aos="fade-left"
          data-aos-delay="200"
          className="flex-1 text-white mt-8 md:mt-0 relative z-20"
        >

          <h2 className="text-4xl md:text-5xl font-black text-black mb-4">
            {aboutContent.heading}
          </h2>

          <p
            className="text-lg font-bold mb-12 leading-relaxed max-w-3xl text-red-50"
            dangerouslySetInnerHTML={{ __html: aboutContent.bio }}
          />

          <div className="flex items-center gap-10 mt-8">

            <div
              data-aos="zoom-in"
              data-aos-delay="300"
              className="hover:scale-110 transition-transform duration-300"
            >
              <CounsellingIcon />
            </div>

            <div
              data-aos="zoom-in"
              data-aos-delay="450"
              className="hover:scale-110 transition-transform duration-300"
            >
              <TherapyIcon />
            </div>

            <div
              data-aos="zoom-in"
              data-aos-delay="600"
              className="hover:scale-110 transition-transform duration-300"
            >
              <WellBeingIcon />
            </div>

          </div>

        </div>

      </div>

      {/* Bottom Divider */}
      <div className="absolute bottom-0 left-0 w-full pointer-events-none">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="w-full h-12 md:h-20 fill-white"
        >
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8C242.79,81.82,282.88,63.6,321.39,56.44Z" />
        </svg>
      </div>

      {/* Stars */}
      <div className="absolute top-10 right-10 text-black opacity-30 animate-pulse">
        <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z" />
        </svg>
      </div>

      <div
        className="absolute bottom-32 left-10 text-black opacity-30 animate-pulse"
        style={{ animationDelay: "1s" }}
      >
        <svg className="w-20 h-20" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z" />
        </svg>
      </div>

    </section>
  );
};

export default About;