import { brandLogo } from '../../lib/content';

// What the case-study index and each case study share (a module of its own, so neither page chunk imports the other).

/** The brand's mark in its ring, or the first letter when the logo map (lib/content BRAND_LOGOS) has none. */
export function BrandMark({ brand, size = 44 }: { brand: string; size?: number }) {
  const logo = brandLogo(brand);
  return (
    <span className="cs-mark" style={{ width: size, height: size }} aria-hidden>
      {logo ? <img src={logo} alt="" width={size} height={size} loading="lazy" decoding="async" /> : <span>{brand.charAt(0)}</span>}
    </span>
  );
}
