type Feature = {
  title: string;
  body: string;
  image?: string;
  icon?: React.ReactNode;
};

const features: Feature[] = [
  {
    title: "Low Tare Weight",
    body: "Reduced material quantity and compliance with the highest safety standards gives our drum an excellent eco balance.",
    image: "/images/feature_low_tare_weight.png",
  },
  {
    title: "Efficient Transport & Easy Handling",
    body: "Drum dimensions are optimised for transport in ISO containers. The stable upper ring and grip hole in the base guarantee easy handling with all standard drum grippers.",
    image: "/images/feature_transport_handling.png",
  },
  {
    title: "Best Residual Draining & Automatic Filling",
    body: "Sloping upper plate geometry enables residual draining to less than 100 ml (VPA) through both bung holes. Precisely calibrated bungs and an optimised bottom plate ensure excellent compatibility with automatic filling lines.",
    image: "/images/feature_residual_draining.png",
  },
  {
    title: "Top Plate Drainage",
    body: "A small opening in the L-ring prevents liquid from collecting on top of the drum, keeping the surface clean and dry at all times.",
    image: "/images/feature_top_plate_drainage.png",
  },
  {
    title: "Best Stackability",
    body: "The L-ring sits higher than the top plate, transmitting stacking weight directly to the drum walls — preventing deformation or bulging under load.",
    image: "/images/feature_best_stackability.png",
  },
  {
    title: "Optimum Protection of Bungs & Labels",
    body: "Bungs and labels are ideally protected during transport and stacking, as the recessed top plate is not exposed to direct contact or impact.",
    image: "/images/feature_optimum_protection.png",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-[1160px] mx-auto px-6">
        {/* Header */}
        <div className="mb-14">
          <span className="inline-block text-[12px] font-bold tracking-[2.5px] uppercase text-navy-light mb-3">
            Why Choose Us
          </span>
          <h2 className="text-3xl md:text-[2.2rem] font-bold text-navy leading-[1.25] mb-4">
            Product Features
          </h2>
          <p className="text-[16px] text-grey-text">
            Built for various industrial applications. With over four decades of experience, we prioritise durability and compliance, making our products the preferred choice for businesses across Southeast Asia.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-grey-bg border border-grey-line rounded-xl overflow-hidden hover:shadow-md transition-shadow"
            >
              {f.image ? (
                <>
                  <div className="aspect-square bg-white overflow-hidden rounded-t-xl">
                    <img src={f.image} alt={f.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="p-5">
                    <h4 className="text-[15px] font-bold text-navy mb-1.5">{f.title}</h4>
                    <p className="text-[13.5px] text-grey-text leading-[1.65]">{f.body}</p>
                  </div>
                </>
              ) : (
                <div className="flex gap-4 items-start p-6">
                  <div className="shrink-0 w-11 h-11 bg-navy-pale rounded-lg flex items-center justify-center text-navy">
                    {f.icon}
                  </div>
                  <div>
                    <h4 className="text-[15px] font-bold text-navy mb-1.5">{f.title}</h4>
                    <p className="text-[13.5px] text-grey-text leading-[1.65]">{f.body}</p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
