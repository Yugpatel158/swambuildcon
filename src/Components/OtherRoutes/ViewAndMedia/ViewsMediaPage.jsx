import { useCallback, useState } from "react";
import CommonHeader from "../CommonHeader/CommonHeader";
import Lightbox from "../../Common/Luxe/Lightbox";
import { Reveal } from "../../Common/Luxe/Luxe";
import "./ViewsMedia.css";

/* Images only, shown whole at their natural proportions; mixed across the developments */
const PHOTOS = [
  "/Images/gallery/symphony-01.jpg",
  "/Images/gallery/hights-03.jpg",
  "/Images/SignteImages/1.jpeg",
  "/Images/gallery/symphony-04.jpg",
  "/Images/gallery/hights-04.jpg",
  "/Images/gallery/symphony-02.jpg",
  "/Img/Shypram HightsDHRUVIN SIR_page-0010.jpg",
  "/Images/gallery/symphony-03.jpg",
  "/Images/gallery/hights-01.jpg",
  "/Images/SignteImages/2.jpeg",
  "/Images/gallery/symphony-05.jpg",
  "/Images/gallery/hights-05.jpg",
  "/Images/gallery/symphony-06.jpg",
  "/Img/Shypram HightsDHRUVIN SIR_page-0014.jpg",
  "/Images/gallery/symphony-07.jpg",
  "/Images/gallery/hights-02.jpg",
];

const ViewsMediaPage = () => {
  const [shown, setShown] = useState(null);
  const close = useCallback(() => setShown(null), []);

  return (
    <>
      <CommonHeader
        title="A closer look at"
        accent="SWAM living"
        intro="Elevations, interiors and amenities from across our developments in Ahmedabad."
        backgroundImage="/Images/gallery/hights-03.jpg"
        pageName="Gallery"
        breadcrumb={[
          { name: "Home", path: "/" },
          { name: "Gallery", path: "/gallery" },
        ]}
      />

      <section className="lx-section lx-section-tight" aria-label="Gallery">
        <div className="lx-container">
          <div className="gallery-masonry">
            {PHOTOS.map((src, i) => (
              <Reveal key={src} className="gallery-cell" y={24} delay={(i % 3) * 0.08}>
                <button type="button" className="gallery-item" onClick={() => setShown(i)} aria-label={`Open image ${i + 1} of ${PHOTOS.length}`}>
                  <img src={src} alt="" loading="lazy" decoding="async" />
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Lightbox images={PHOTOS} index={shown} onIndex={setShown} onClose={close} title="SWAM" />
    </>
  );
};

export default ViewsMediaPage;
