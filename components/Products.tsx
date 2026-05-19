type Spec = [string, string];

type Product = {
  badge: string;
  title: string;
  description: string;
  specs: Spec[];
  image: string;
};

const products: Product[] = [
  {
    badge: "IBC",
    title: "Intermediate Bulk Container (IBC)",
    description:
      "Comprehensive solution for large-scale liquid storage and transportation. Designed for efficient stacking and seamless transportation, the IBC is the standard choice for convenient bulk handling across industries.",
    specs: [
      ["Capacity", "1000L"],
      ["Closure", "Ball Valve Outlet"],
      ["Material", "Virgin HDPE inner / Steel cage"],
      ["Colour", "Natural"],
      ["UN Rating", "UN 31HA1"],
    ],
    image: "/images/product_IBC.png",
  },
  {
    badge: "Tight Head",
    title: "Tight Head Drum (Closed Top)",
    description:
      "Outstanding protection with optimal tight design for liquid containment. Customisable options available for various applications. Meets UN performance criteria.",
    specs: [
      ["Capacity", "30L / 60L / 120L / 200L / 220L"],
      ["Closure", "2 × 2″ Bung Plugs"],
      ["Material", "Virgin HDPE"],
      ["Colour", "Natural / Blue / Black"],
      ["UN Rating", "UN 1H1"],
    ],
    image: "/images/product_tight head.png",
  },
  {
    badge: "Open Top",
    title: "Open Top Drum (Removable Lid)",
    description:
      "Perfect for handling semi-solid, paste, and powder materials. Convenient access for bulk filling and cleaning purposes. Secure and easy closure mechanism with robust stackable structure. Available in UN-certified configurations.",
    specs: [
      ["Capacity", "30L / 60L / 120L / 200L"],
      ["Closure", "Bolt-Ring / Lever-Lock Lid"],
      ["Material", "Virgin HDPE"],
      ["Colour", "Natural / Blue / Black"],
      ["UN Rating", "UN 1H2"],
    ],
    image: "/images/product_open top.png",
  },
];

export default function Products() {
  return (
    <section id="products" className="py-20 bg-grey-bg">
      <div className="max-w-[1160px] mx-auto px-6">
        {/* Header */}
        <div className="mb-14">
          <span className="inline-block text-[12px] font-bold tracking-[2.5px] uppercase text-navy-light mb-3">
            Product Range
          </span>
          <h2 className="text-3xl md:text-[2.2rem] font-bold text-navy leading-[1.25] mb-4">
            Our Product Range
          </h2>
          <p className="text-[16px] text-grey-text">
            UN-certified HDPE drums and IBC packaging — purpose-built for chemical, food, pharmaceutical, and industrial applications across Southeast Asia.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((p) => (
            <div
              key={p.title}
              className="bg-white border border-grey-line rounded-xl overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-200"
            >
              {/* Image area */}
              <div className="relative h-[220px] bg-white overflow-hidden">
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-contain p-4"
                />
                <span className="absolute top-3 left-3 bg-navy text-white text-[11px] font-bold tracking-wide uppercase px-2.5 py-1 rounded-full">
                  {p.badge}
                </span>
              </div>

              {/* Body */}
              <div className="p-5 flex flex-col">
                <h3 className="text-[18px] font-bold text-navy mb-2">{p.title}</h3>
                <p className="text-[14px] text-grey-text leading-[1.65] mb-4">{p.description}</p>
                <table className="w-full text-[13.5px] border-collapse mb-5">
                  <tbody>
                    {p.specs.map(([key, val]) => (
                      <tr key={key} className="border-b border-grey-line last:border-0">
                        <td className="py-1.5 text-grey-text w-[45%]">{key}</td>
                        <td className="py-1.5 text-foreground">{val}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center bg-navy text-white text-[13px] font-bold tracking-wide uppercase px-4 py-2.5 rounded-md hover:bg-navy-mid transition-colors"
                >
                  Learn More
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
