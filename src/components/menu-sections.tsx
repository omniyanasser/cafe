import type { CSSProperties } from "react";
import { CAFE, PHOTO_FALLBACK, displayName, slug, type Category, type Item } from "@/data/menu";
import AddButton from "@/components/cart/add-button";

type Props = { categories: Category[]; photos: Set<string> };

/* Own photo → closest photo from PHOTO_FALLBACK → the category picture. */
function photoFor(item: Item, cat: Category, photos: Set<string>) {
  const own = slug(item.name);
  if (photos.has(own)) return `/menu/${own}.jpg`;
  const near = PHOTO_FALLBACK[item.name];
  if (near && photos.has(near)) return `/menu/${near}.jpg`;
  return `/menu/${cat.image}.jpg`;
}

export default function MenuSections({ categories, photos }: Props) {
  return (
    <div className="menu-list">
      {categories.map((cat, ci) => {
        const all = cat.groups.flatMap((g) => g.items);
        const from = Math.min(...all.map((it) => it.price));
        const style = { "--tint": cat.bg, "--tint-ink": cat.ink } as CSSProperties;
        return (
          <section key={cat.id} id={cat.id} className="menu-section" style={style} aria-labelledby={`${cat.id}-h`}>
            <header className="section-head">
              <div className="section-plate" aria-hidden="true">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/menu/${cat.image}.jpg`} alt="" loading="lazy" />
              </div>
              <div className="section-titles">
                <span className="section-num">{String(ci + 1).padStart(2, "0")}</span>
                <h2 id={`${cat.id}-h`}>{cat.title}</h2>
                <p className="section-meta">
                  {all.length} items · from {from} {CAFE.currency}
                </p>
              </div>
            </header>

            {cat.groups.map((g, gi) => (
              <div className="group" key={gi}>
                {g.title && <h3 className="group-title">{g.title}</h3>}
                <ul className="items">
                  {g.items.map((it) => {
                    const key = slug(it.name);
                    const photo = photoFor(it, cat, photos);
                    const name = displayName(it.name);
                    return (
                      <li
                        key={it.name}
                        className="card"
                        data-preview={photo}
                        data-name={name}
                        data-price={`${it.price} ${CAFE.currency}`}
                      >
                        <div className="card-media">
                          <button type="button" className="card-photo" aria-label={`View ${name} in 3D`}>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={photo} alt="" loading="lazy" />
                          </button>
                          {/* .item-end: taps here add to cart instead of opening the 3D view */}
                          <div className="card-add item-end">
                            <AddButton item={{ id: `${cat.id}:${key}`, name, price: it.price }} />
                          </div>
                        </div>
                        <div className="card-body">
                          <h4 className="card-name">{name}</h4>
                          <span className="card-price">
                            {it.price}
                            <small>{CAFE.currency}</small>
                          </span>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </section>
        );
      })}
    </div>
  );
}
