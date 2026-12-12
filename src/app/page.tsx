import fs from "node:fs";
import path from "node:path";
import Hero, { type HeroCategory } from "@/components/hero";
import CategoryNav from "@/components/category-nav";
import MenuSections from "@/components/menu-sections";
import { CartProvider } from "@/components/cart/cart-context";
import CartDrawer from "@/components/cart/cart-drawer";
import CartBar from "@/components/cart/cart-bar";
import SideMenu from "@/components/side-menu";
import Photo3D from "@/components/photo-3d";
import { CAFE, MENU } from "@/data/menu";

/* Photos live in /public/menu, named after the item ("Ice Latte" ->
   ice-latte.jpg). Any item with a matching file gets a picture automatically. */
function availablePhotos(): Set<string> {
  try {
    const dir = path.join(process.cwd(), "public", "menu");
    return new Set(
      fs.readdirSync(dir).filter((f) => f.endsWith(".jpg")).map((f) => f.replace(/\.jpg$/, "")),
    );
  } catch {
    return new Set();
  }
}

export default function Home() {
  const heroCats: HeroCategory[] = MENU.map(({ id, heroLines, image, garnish, bg, ink }) => ({
    id,
    heroLines,
    image,
    garnish,
    bg,
    ink,
  }));
  const photos = availablePhotos();
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Nova Cafe 10th of Ramadan")}`;

  return (
    <CartProvider>
      <Hero categories={heroCats} />

      <main id="menu" className="menu">
        <div className="menu-intro">
          <span className="kicker">Nova Café · {CAFE.city}</span>
          <h2 className="menu-heading">The Menu</h2>
          <p className="menu-sub">
            Coffee, matcha, shakes, desserts &amp; fresh plates — all prices in Egyptian pounds.
          </p>
        </div>

        <CategoryNav items={MENU.map((c) => ({ id: c.id, title: c.title }))} />
        <MenuSections categories={MENU} photos={photos} />
      </main>

      <footer className="footer" id="contact">
        <div className="footer-card">
          <span className="logo-crop footer-logo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.webp" alt="Nova" />
          </span>
          <div className="footer-info">
            <p className="footer-place">
              <span>{CAFE.city}</span>
              <span lang="ar" dir="rtl" className="ar">{CAFE.cityAr}</span>
            </p>
            <div className="footer-actions">
              <a className="btn btn-solid" href={`tel:${CAFE.phone}`}>
                Call {CAFE.phone}
              </a>
              <a className="btn" href={`https://wa.me/${CAFE.phoneIntl}`} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
              <a className="btn" href={mapsUrl} target="_blank" rel="noopener noreferrer">
                Directions
              </a>
            </div>
          </div>
        </div>
        <p className="copyright">© {new Date().getFullYear()} Nova Café · {CAFE.city}</p>
      </footer>

      <CartBar phone={CAFE.phone} currency={CAFE.currency} />
      <SideMenu
        categories={MENU.map((c) => ({
          id: c.id,
          title: c.title,
          image: c.image,
          count: c.groups.reduce((n, g) => n + g.items.length, 0),
        }))}
        phone={CAFE.phone}
        whatsapp={CAFE.phoneIntl}
        city={CAFE.city}
        cityAr={CAFE.cityAr}
        mapsUrl={mapsUrl}
      />
      <Photo3D />
      <CartDrawer whatsapp={CAFE.phoneIntl} currency={CAFE.currency} tables={CAFE.tables} cafeName={CAFE.name} />
    </CartProvider>
  );
}
