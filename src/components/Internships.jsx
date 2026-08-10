import { internshipsList } from "../data/portfolioData";

const InternshipCard = ({ intern, index }) => (
  <div
    data-aos="fade-up"
    data-aos-delay={index * 150}
    className="bg-black/20 backdrop-blur-md border border-white/10 rounded-3xl p-10 min-h-[600px] hover:scale-[1.02] hover:bg-black/35 hover:shadow-[0_20px_50px_rgba(0,0,0,0.3)] transition-all duration-500 flex flex-col justify-between"
  >
    <div>
      {/* Top */}
      <div className="flex justify-between items-start mb-8">
        <span className="text-white/40 text-sm font-mono font-bold tracking-widest uppercase">
          {intern.duration}
        </span>

        <span className="bg-white/10 text-white text-xs font-black tracking-widest uppercase py-2 px-4 rounded-full border border-white/15">
          Clinical Training
        </span>
      </div>

      {/* Role */}
      <h3 className="text-white text-4xl font-black mb-3 tracking-tight leading-tight">
        {intern.role}
      </h3>

      {/* Organization */}
      <p className="text-red-200 text-xl font-black tracking-wide mb-10 uppercase">
        {intern.organization}
      </p>

      {/* Skills */}
      <div className="mb-10">
        <h4 className="text-white/60 text-sm font-bold uppercase tracking-wider mb-4">
          Skills Gained
        </h4>

        <ul className="text-white text-lg font-medium space-y-4 pl-6 list-disc">
          {intern.skills.map((skill, i) => (
            <li key={i}>{skill}</li>
          ))}
        </ul>
      </div>
    </div>

    {/* Key Skills */}
    <div className="pt-6 border-t border-white/10">
      <h4 className="text-white/60 text-sm font-bold uppercase tracking-wider mb-4">
        Key Skills
      </h4>

      <div className="flex flex-wrap gap-3">
        {intern.tech.map((t) => (
          <span
            key={t}
            className="px-4 py-2 text-sm font-bold text-white bg-white/10 rounded-full border border-white/10"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  </div>
);

const Internships = () => {
  return (
    <section className="bg-[#ff2a2a] pt-24 pb-32 px-6 md:px-12 w-full relative overflow-hidden font-sans">

      {/* Torn divider */}
      <div className="absolute top-0 left-0 w-full pointer-events-none z-10 transform -translate-y-[1px] rotate-180">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="w-full h-12 md:h-20 fill-[#0a0a0a]"
        >
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z" />
        </svg>
      </div>

      <div className="max-w-[1700px] mx-auto relative z-20">

        {/* Header */}
        <div data-aos="fade-up" className="mb-20 text-center">
          <h2 className="text-5xl md:text-6xl font-black text-black mb-6 uppercase">
            Professional Experience
          </h2>

          <p className="text-red-100 text-xl font-semibold max-w-3xl mx-auto leading-relaxed">
            Professional training and practical experience in counselling
            psychology, mental health support, and client care.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {internshipsList.map((intern, index) => (
            <InternshipCard
              key={intern.organization}
              intern={intern}
              index={index}
            />
          ))}
        </div>

      </div>

      {/* Star */}
      <div className="absolute bottom-10 left-10 text-black opacity-20 animate-pulse">
        <svg
          className="w-16 h-16"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z" />
        </svg>
      </div>
    </section>
  );
};

export default Internships;