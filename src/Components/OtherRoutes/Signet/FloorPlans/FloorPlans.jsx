import { useCallback, useState } from "react";
import { AnimatePresence, LayoutGroup, motion as Motion } from "framer-motion";
import { FiMaximize2 } from "react-icons/fi";
import Lightbox from "../../../Common/Luxe/Lightbox";
import { MaskHeading, Reveal } from "../../../Common/Luxe/Luxe";
import { EASE } from "../../../Common/Luxe/ease";

const P = "/Images/FloorPlansImage/paper/";

const GROUPS = [
  {
    id: "residences",
    label: "Residences",
    plans: [
      { img: `${P}3BHKFloorPlanTypeA.jpg`, title: "3 BHK · Type A", type: "Residence" },
      { img: `${P}3BHKFloorPlanTypeB.jpg`, title: "3 BHK · Type B", type: "Residence" },
      { img: `${P}3BHKFloorPlanTypeC.jpg`, title: "3 BHK · Type C", type: "Residence" },
      { img: `${P}4BHKFloorPlan.jpg`, title: "4 BHK", type: "Premium residence" },
      { img: `${P}4BHKSectionPlan.jpg`, title: "4 BHK · Section", type: "Sectional view" },
    ],
  },
  {
    id: "site",
    label: "Site plans",
    plans: [
      { img: `${P}groudFloorPlan.jpg`, title: "Ground floor", type: "Master plan" },
      { img: `${P}FirstFloorPlan.jpg`, title: "First floor", type: "Level one" },
      { img: `${P}TypicalFloorPlan.jpg`, title: "Typical floor", type: "Standard level" },
    ],
  },
];

/** Plan viewer: choose a set, pick a plan, enlarge it */
const FloorPlans = () => {
  const [groupId, setGroupId] = useState(GROUPS[0].id);
  const [active, setActive] = useState(0);
  const [shown, setShown] = useState(null);
  const close = useCallback(() => setShown(null), []);
  const group = GROUPS.find((g) => g.id === groupId);
  const plan = group.plans[active];

  const chooseGroup = (id) => {
    setGroupId(id);
    setActive(0);
  };

  return (
    <section className="lx-section" aria-label="Signet floor plans">
      <div className="lx-container">
        <div className="plans-head">
          <div className="lx-heading">
            <Reveal className="swam-eyebrow" y={12}>
              <span className="swam-eyebrow-rule" />
              Architectural layouts
            </Reveal>
            <MaskHeading as="h2" className="lx-h lx-h-md" lines={["Masterfully crafted"]} accent="floor plans" />
          </div>

          <Reveal delay={0.15}>
            <LayoutGroup id="plan-groups">
              <div className="segmented" role="tablist" aria-label="Plan sets">
                {GROUPS.map((g) => {
                  const on = g.id === groupId;
                  return (
                    <button
                      key={g.id}
                      type="button"
                      role="tab"
                      aria-selected={on}
                      className={`segmented-option ${on ? "is-active" : ""}`}
                      onClick={() => chooseGroup(g.id)}
                    >
                      {on && (
                        <Motion.span
                          layoutId="plans-thumb"
                          className="segmented-thumb"
                          transition={{ type: "spring", stiffness: 380, damping: 34 }}
                        />
                      )}
                      <span className="segmented-label">{g.label}</span>
                      <span className="segmented-count">{String(g.plans.length).padStart(2, "0")}</span>
                    </button>
                  );
                })}
              </div>
            </LayoutGroup>
          </Reveal>
        </div>

        <Reveal className="plans" delay={0.1}>
          <LayoutGroup id={`plan-list-${groupId}`}>
            <ol className="plans-list" key={groupId}>
              {group.plans.map((p, i) => {
                const on = i === active;
                return (
                  <li key={p.img}>
                    <button
                      type="button"
                      className={`plans-item ${on ? "is-active" : ""}`}
                      aria-pressed={on}
                      onClick={() => setActive(i)}
                    >
                      {on && (
                        <Motion.span
                          layoutId="plans-item-glow"
                          className="plans-item-glow"
                          transition={{ type: "spring", stiffness: 320, damping: 32 }}
                        />
                      )}
                      <span className="lx-num">{String(i + 1).padStart(2, "0")}</span>
                      <span className="plans-item-text">
                        <span className="plans-item-title">{p.title}</span>
                        <span className="lx-label">{p.type}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </LayoutGroup>

          <div className="plans-stage lx-glass">
            <button type="button" className="plans-sheet" onClick={() => setShown(active)} aria-label={`Enlarge ${plan.title}`}>
              <AnimatePresence mode="wait" initial={false}>
                <Motion.img
                  key={plan.img}
                  src={plan.img}
                  alt={`${plan.title} floor plan`}
                  className="plans-img"
                  loading="lazy"
                  initial={{ opacity: 0, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.01 }}
                  transition={{ duration: 0.5, ease: EASE }}
                />
              </AnimatePresence>
              <span className="mosaic-zoom plans-zoom" aria-hidden="true">
                <FiMaximize2 className="w-4 h-4" />
              </span>
            </button>
            <div className="plans-meta">
              <span className="plans-meta-title">{plan.title}</span>
              <span className="lx-label">
                {String(active + 1).padStart(2, "0")} / {String(group.plans.length).padStart(2, "0")}
              </span>
            </div>
          </div>
        </Reveal>
      </div>

      <Lightbox
        images={group.plans.map((p) => p.img)}
        index={shown}
        onIndex={setShown}
        onClose={close}
        title="Signet floor plans"
      />
    </section>
  );
};

export default FloorPlans;
