import React from "react";
import { Image } from "antd";
import { FiZoomIn } from "react-icons/fi";

const planData = [
  {
    id: 1,
    img: "/Images/FloorPlansImage/groudFloorPlan.png",
    title: "Ground Floor Plan",
    type: "Master Plan",
  },
  {
    id: 2,
    img: "/Images/FloorPlansImage/FirstFloorPlan.png",
    title: "First Floor Plan",
    type: "Level 1",
  },
  {
    id: 3,
    img: "/Images/FloorPlansImage/TypicalFloorPlan.png",
    title: "Typical Floor Plan",
    type: "Standard Level",
  },
  {
    id: 4,
    img: "/Images/FloorPlansImage/3BHKFloorPlanTypeA.png",
    title: "3 BHK - Type A",
    type: "Residence",
  },
  {
    id: 5,
    img: "/Images/FloorPlansImage/3BHKFloorPlanTypeB.png",
    title: "3 BHK - Type B",
    type: "Residence",
  },
  {
    id: 6,
    img: "/Images/FloorPlansImage/3BHKFloorPlanTypeC.png",
    title: "3 BHK - Type C",
    type: "Residence",
  },
  {
    id: 7,
    img: "/Images/FloorPlansImage/4BHKFloorPlan.png",
    title: "4 BHK Luxury",
    type: "Premium Residence",
  },
  {
    id: 8,
    img: "/Images/FloorPlansImage/4BHKSectionPlan.png",
    title: "4 BHK Section Preview",
    type: "Sectional View",
  },
];

const FloorPlans = () => {
  return (
    <section className="py-20 bg-navy-950 border-t border-navy-850">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14" data-aos="fade-up">
          <div className="swam-eyebrow mb-5">
            <span className="swam-eyebrow-rule" />
            ARCHITECTURAL LAYOUTS
            <span className="swam-eyebrow-rule" />
          </div>
          <h2 className="swam-display text-white">
            Masterfully Crafted Floor Plans
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          <Image.PreviewGroup>
            {planData.map((plan, index) => (
              <div
                key={plan.id}
                data-aos="fade-up"
                data-aos-delay={(index % 4) * 100}
                className="group rounded-2xl bg-navy-900/80 border border-navy-800 hover:border-gold-500/40 p-4 shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative rounded-xl overflow-hidden bg-[#d3dfeb] p-3 flex items-center justify-center min-h-[190px] sm:min-h-[220px]">
                  <Image
                    src={plan.img}
                    alt={plan.title}
                    className="max-h-48 object-contain"
                    preview={{
                      mask: (
                        <div className="absolute inset-0 bg-navy-950/70 flex items-center justify-center text-gold-400">
                          <FiZoomIn className="w-7 h-7" />
                        </div>
                      ),
                    }}
                  />
                </div>

                <div className="mt-4 px-1">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-gold-400 block mb-0.5">
                    {plan.type}
                  </span>
                  <h3 className="text-base font-bold text-white group-hover:text-gold-300 transition-colors">
                    {plan.title}
                  </h3>
                </div>
              </div>
            ))}
          </Image.PreviewGroup>
        </div>
      </div>
    </section>
  );
};

export default FloorPlans;
