const milestones = [
  {
    tag: "Our Inception — 1985",
    title: "Four Decades of Excellence",
    body: "Since our inception in 1985, Taiko Drum has led the industry in producing UN-certified HDPE drums and IBC packaging throughout Southeast Asia, consistently prioritising quality and safety for our valued clients.",
  },
  {
    tag: "Superior Production Capabilities",
    title: "1,000,000+ Units Annual Output",
    body: "With a remarkable annual output of over 1,000,000 units, we are well equipped to fulfil the distinct packaging demands of our Southeast Asian customer base, ensuring superior reliability and quality.",
  },
  {
    tag: "Certification Milestone",
    title: "Certified to ISO 9001 & 14001 Standards",
    body: "We take great pride in our ISO 9001 & 14001 certification, which demonstrates our unwavering dedication to enhancing our processes and ensuring customer satisfaction throughout all dimensions of our business.",
  },
];

export default function Evolution() {
  return (
    <section id="evolution" className="py-20 bg-white">
      <div className="max-w-[1160px] mx-auto px-6">
        {/* Header */}
        <div className="mb-14">
          <span className="inline-block text-[12px] font-bold tracking-[2.5px] uppercase text-navy-light mb-3">
            Our Journey
          </span>
          <h2 className="text-3xl md:text-[2.2rem] font-bold text-navy leading-[1.25] mb-4">
            The Evolution of Taiko Drum
          </h2>
          <p className="text-[16px] text-grey-text">
            Setting the Standard for Packaging Excellence across Southeast Asia since 1985.
          </p>
        </div>

        {/* Timeline — dot on left, card always on right */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[18px] top-0 bottom-0 w-0.5 bg-grey-line" />

          <div className="flex flex-col gap-4">
            {milestones.map((m, i) => (
              <div key={i} className="flex gap-8 items-start">
                {/* Dot */}
                <div className="shrink-0 flex flex-col items-center z-10">
                  <div className="w-9 h-9 rounded-full bg-navy border-4 border-white shadow-[0_0_0_2px_#0b2d5e] flex items-center justify-center">
                    <span className="text-[11px] font-extrabold text-white">{i + 1}</span>
                  </div>
                </div>

                {/* Card */}
                <div className="flex-1 bg-grey-bg border border-grey-line rounded-xl p-6 hover:shadow-md transition-shadow mb-2">
                  <div className="text-[12px] font-bold tracking-[1.5px] uppercase text-navy-light mb-1.5">
                    {m.tag}
                  </div>
                  <h3 className="text-[17px] font-bold text-navy mb-2">{m.title}</h3>
                  <p className="text-[15px] text-grey-text leading-[1.65]">{m.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
