import { Link } from "react-router-dom";
import { FiArrowRight, FiPhone } from "react-icons/fi";
import { MaskHeading, Reveal } from "../Common/Luxe/Luxe";

/** Closing invitation: a private consultation, set quietly in the centre of the page */
const ContactCommon = ({
  eyebrow = "Private consultation",
  lines = ["Schedule a private"],
  accent = "site visit",
  lead = "Meet our specialists for a private tour, a walkthrough of 3 & 4 BHK floor plans, or a conversation about investing in a SWAM development.",
}) => (
  <section className="lx-section invite">
    <div className="invite-glow" aria-hidden="true" />
    <div className="lx-container lx-container-narrow invite-inner">
      <Reveal className="swam-eyebrow" y={12}>
        <span className="swam-eyebrow-rule" />
        {eyebrow}
        <span className="swam-eyebrow-rule" />
      </Reveal>
      <MaskHeading lines={lines} accent={accent} className="lx-h-lg" delay={0.08} />
      <Reveal as="p" className="lx-lead" delay={0.2}>
        {lead}
      </Reveal>
      <Reveal className="invite-actions" delay={0.3}>
        <Link to="/contact" className="swam-btn-primary px-8 py-4 text-xs sm:text-[12.5px] rounded-full group">
          <span>Book a site visit</span>
          <FiArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
        <a href="tel:+917927592000" className="swam-btn-secondary px-8 py-4 text-xs sm:text-[12.5px] rounded-full">
          <FiPhone className="w-4 h-4" />
          <span>+91 79 2759 2000</span>
        </a>
      </Reveal>
    </div>
  </section>
);

export default ContactCommon;
