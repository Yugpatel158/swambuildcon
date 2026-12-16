export default function BrandLogo({
  className = "h-10 sm:h-11 w-auto object-contain",
  variant = "auto",
}) {
  if (variant === "light") {
    return (
      <img
        src="/brand/swam-logo-dark.png"
        alt="SWAM BUILDCON"
        width={964}
        height={271}
        className={`brand-logo-img ${className}`}
      />
    );
  }

  if (variant === "dark") {
    return (
      <img
        src="/brand/swam-logo-white.png"
        alt="SWAM BUILDCON"
        width={964}
        height={271}
        className={`brand-logo-img ${className}`}
      />
    );
  }

  return (
    <span className="brand-logo-auto inline-flex items-center">
      <img
        src="/brand/swam-logo-white.png"
        alt="SWAM BUILDCON"
        width={964}
        height={271}
        className={`brand-logo-on-dark ${className}`}
      />
      <img
        src="/brand/swam-logo-dark.png"
        alt="SWAM BUILDCON"
        width={964}
        height={271}
        className={`brand-logo-on-light ${className}`}
      />
    </span>
  );
}
