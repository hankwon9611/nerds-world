"use client";

import { useParams, useRouter } from "next/navigation";
import { useState } from "react";

type HabitatId = "hoom" | "zizi" | "woom";

type HabitatInfo = {
  name: string;
  subtitle: string;
  scene: string;
  scenePosition: string;
  sceneFit: "cover" | "contain";
  color: string;
  caption: string;
  productName: string;
  price: number | null;
  photos: string[];
  checkoutUrl: string | null;
};

/*
 * EDIT HERE LATER:
 * - HOOM artwork: public/hoom.webp
 * - ZIZI artwork: public/zizi.webp
 * - WOOM artwork: public/woom.webp
 * - Replace photos when real product photographs are ready.
 * - Set price and checkoutUrl ONLY when a real item is ready for sale.
 */
const HABITATS: Record<HabitatId, HabitatInfo> = {
  hoom: {
    name: "HOOM",
    subtitle: "CLOUD ISLAND",
    scene: "/hoom.webp",
    scenePosition: "50% 49%",
    sceneFit: "cover",
    color: "#9ca5e0",
    caption: "A quiet place, somewhere among the clouds.",
    productName: "HOOM OBJECTS",
    price: null,
    photos: [],
    checkoutUrl: null,
  },
  zizi: {
    name: "ZIZI",
    subtitle: "ZIZI HABITAT",
    scene: "/zizi.webp",
    scenePosition: "50% 50%",
    sceneFit: "contain",
    color: "#9fb9ae",
    caption: "A little world waiting to be discovered.",
    productName: "ZIZI OBJECTS",
    price: null,
    photos: [],
    checkoutUrl: null,
  },
  woom: {
    name: "WOOM",
    subtitle: "WOOM HABITAT",
    scene: "/woom.webp",
    scenePosition: "50% 50%",
    sceneFit: "contain",
    color: "#a5b0ee",
    caption: "A little world waiting to be discovered.",
    productName: "WOOM OBJECTS",
    price: null,
    photos: [],
    checkoutUrl: null,
  },
};

const HABITAT_LINKS: { id: HabitatId; label: string }[] = [
  { id: "hoom", label: "HOOM" },
  { id: "zizi", label: "ZIZI" },
  { id: "woom", label: "WOOM" },
];

export default function HabitatShopPage() {
  const router = useRouter();
  const params = useParams<{ habitat: string }>();
  const key = params.habitat as HabitatId;
  const habitat = Object.prototype.hasOwnProperty.call(HABITATS, key)
    ? HABITATS[key]
    : null;
  const [quantity, setQuantity] = useState(1);
  const [selectedPhoto, setSelectedPhoto] = useState(0);
  const [shopMenuOpen, setShopMenuOpen] = useState(false);

  const goToWorld = () => {
    sessionStorage.setItem("entered", "true");
    router.push("/");
  };

  const goToHabitat = (id: HabitatId) => {
    setShopMenuOpen(false);
    setQuantity(1);
    setSelectedPhoto(0);
    router.push(`/shop/${id}`);
  };

  if (!habitat) {
    return (
      <main className="shop-not-found">
        <h1>We couldn't find this habitat.</h1>
        <button onClick={goToWorld} type="button">← BACK TO WORLD</button>
        <style jsx>{`
          .shop-not-found { min-height: 100dvh; display: grid; place-content: center;
            gap: 20px; text-align: center; background: #161629; color: white;
            font: 16px Arial, sans-serif; }
          .shop-not-found button { color: white; background: none; border: 1px solid #bbb;
            padding: 14px 20px; cursor: pointer; }
        `}</style>
      </main>
    );
  }

  const canPurchase = habitat.price !== null && !!habitat.checkoutUrl;
  const mainPhoto = habitat.photos[selectedPhoto] ?? null;

  return (
    <main className="habitat-shop" style={{ backgroundColor: habitat.color }}>
      <div className="shop-layout">
        {/* LEFT / PRODUCT PHOTOS */}
        <aside className="side-panel photos-panel">
          <div className="panel-inner">
            <div className="panel-number">01 / THE OBJECTS</div>
            <h2>PRODUCT<br />PHOTOS</h2>
            {habitat.photos.length > 0 && mainPhoto ? (
              <>
                <img className="product-photo" src={mainPhoto} alt={`${habitat.productName} photo`} />
                <div className="photo-thumbnails">
                  {habitat.photos.map((photo, index) => (
                    <button
                      key={photo}
                      type="button"
                      aria-label={`Show product photo ${index + 1}`}
                      aria-pressed={selectedPhoto === index}
                      className={selectedPhoto === index ? "selected" : ""}
                      onClick={() => setSelectedPhoto(index)}
                    >
                      <img src={photo} alt="" />
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <div className="photo-placeholder">
                <span>Photographs will live here.</span>
                <small>COMING SOON</small>
              </div>
            )}
          </div>
        </aside>

        {/* CENTER / HABITAT IMAGE */}
        <section className="scene-panel" aria-label={`${habitat.name} habitat` }>
          {habitat.sceneFit === "contain" && (
            <img
              className="habitat-scene-backdrop"
              src={habitat.scene}
              alt=""
              aria-hidden="true"
            />
          )}
          <img
            className="habitat-scene"
            src={habitat.scene}
            alt={`${habitat.name} 서식지 비주얼`}
            style={{ objectPosition: habitat.scenePosition, objectFit: habitat.sceneFit }}
          />
          <div className="scene-grain" aria-hidden="true" />
          <div className="scene-bottom">
            <span>UH.. / HABITAT</span>
            <h1>{habitat.name}</h1>
            <p>{habitat.caption}</p>
          </div>
        </section>

        {/* RIGHT / PURCHASE INFORMATION */}
        <aside className="side-panel purchase-panel">
          <div className="panel-inner">
            <div className="panel-number">02 / BRING IT HOME</div>
            <h2>{habitat.productName}</h2>
            <p className="subheading">{habitat.subtitle}</p>
            <p className="intro">A little piece of this world, for yours.</p>
            <div className="purchase-divider" />
            <div className="price-row">
              <span>PRICE</span>
              <strong>{habitat.price === null ? "TO BE ANNOUNCED" : `₩${habitat.price.toLocaleString("ko-KR")}`}</strong>
            </div>
            <div className="quantity-row">
              <span>QTY</span>
              <div className="quantity-control">
                <button type="button" aria-label="Decrease quantity" onClick={() => setQuantity(v => Math.max(1, v - 1))}>−</button>
                <output>{quantity}</output>
                <button type="button" aria-label="Increase quantity" onClick={() => setQuantity(v => Math.min(99, v + 1))}>+</button>
              </div>
            </div>
            <button
              className="purchase-button"
              type="button"
              disabled={!canPurchase}
              onClick={() => {
                if (canPurchase && habitat.checkoutUrl) {
                  window.location.href = habitat.checkoutUrl;
                }
              }}
            >
              {canPurchase ? "PURCHASE" : "COMING SOON"}
            </button>
            <p className="availability-note">
              {canPurchase ? "You will be taken to checkout." : "상품 사진, 가격과 결제 기능은 준비 중이에요."}
            </p>
          </div>
        </aside>
      </div>

      {/* TOP NAVIGATION */}
      <header className="shop-header">
        <button className="back-world" onClick={goToWorld} type="button">← BACK TO WORLD</button>
        <div className="shop-switch-wrap">
          <button
            type="button"
            className="shop-switch"
            aria-expanded={shopMenuOpen}
            aria-controls="habitat-switcher"
            onClick={() => setShopMenuOpen(value => !value)}
          >
            THE SHOP <span>{shopMenuOpen ? "−" : "+"}</span>
          </button>
          {shopMenuOpen && (
            <nav className="shop-switch-panel" id="habitat-switcher" aria-label="Choose habitat">
              {HABITAT_LINKS.map(link => (
                <button
                  key={link.id}
                  type="button"
                  className={key === link.id ? "current" : ""}
                  onClick={() => goToHabitat(link.id)}
                >
                  {link.label}
                </button>
              ))}
            </nav>
          )}
        </div>
      </header>

      <style jsx>{`
        * { box-sizing: border-box; }
        .habitat-shop { min-height: 100dvh; color: #fff; font-family: Arial, sans-serif; }
        .shop-layout { display: grid; grid-template-columns: minmax(190px, 21%) minmax(0, 1fr) minmax(260px, 24%);
          min-height: 100dvh; }
        .side-panel { position: relative; z-index: 2; min-width: 0; background: rgba(32, 40, 78, .37);
          backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); }
        .photos-panel { border-right: 1px solid rgba(255,255,255,.17); }
        .purchase-panel { border-left: 1px solid rgba(255,255,255,.17); }
        .panel-inner { position: sticky; top: 0; min-height: 100dvh; padding: clamp(110px, 21vh, 230px) clamp(24px, 3vw, 55px) 60px;
          display: flex; flex-direction: column; justify-content: center; }
        .panel-number { font-size: 10px; letter-spacing: .2em; opacity: .75; margin-bottom: 18px; }
        .side-panel h2 { font-size: clamp(17px, 2vw, 26px); font-weight: 400; letter-spacing: .03em;
          line-height: 1.22; margin: 0 0 14px; }
        .photo-placeholder { min-height: 145px; max-width: 310px; margin-top: 12px;
          display: flex; flex-direction: column; justify-content: center; align-items: flex-start;
          gap: 18px; border-top: 1px solid rgba(255,255,255,.38);
          border-bottom: 1px solid rgba(255,255,255,.25); }
        .photo-placeholder span { font-size: 13px; line-height: 1.6; opacity: .86; }
        .photo-placeholder small { font-size: 9px; letter-spacing: .18em; opacity: .7; }
        .product-photo { width: 100%; aspect-ratio: 3 / 4; object-fit: cover; margin-top: 14px; }
        .photo-thumbnails { display: flex; gap: 8px; margin-top: 12px; }
        .photo-thumbnails button { border: 1px solid transparent; padding: 0; cursor: pointer; background: none; }
        .photo-thumbnails button.selected { border-color: #fff; }
        .photo-thumbnails img { width: 48px; height: 56px; object-fit: cover; display: block; }
        .scene-panel { min-width: 0; min-height: 100dvh; position: relative; isolation: isolate;
          overflow: hidden; background: #7585c9; }
        .habitat-scene-backdrop { position: absolute; inset: 0; width: 100%; height: 100%;
          display: block; object-fit: cover; filter: blur(36px) brightness(.68);
          transform: scale(1.13); opacity: .95; }
        .habitat-scene { position: absolute; width: 100%; height: 100%; object-fit: cover; display: block;
          inset: 0; animation: sceneAppear 900ms ease both; }
        .scene-grain { position: absolute; inset: 0; pointer-events: none;
          background: linear-gradient(to top, rgba(15,17,50,.48), transparent 28%);
          z-index: 1; }
        .scene-bottom { position: absolute; z-index: 2; left: clamp(18px, 3vw, 50px); right: 18px;
          bottom: clamp(28px, 6vh, 85px); text-shadow: 0 2px 18px rgba(22, 15, 54, .65); }
        .scene-bottom span { display: block; font-size: 10px; letter-spacing: .2em; opacity: .88; }
        .scene-bottom h1 { font-size: clamp(30px, 4vw, 66px); font-weight: 400;
          letter-spacing: .13em; margin: 13px 0 9px; }
        .scene-bottom p { font-size: 12px; letter-spacing: .04em; margin: 0; line-height: 1.6; }
        .temporary-artwork { position: absolute; top: 88px; left: 22px; z-index: 2;
          font-size: 10px; letter-spacing: .16em; opacity: .8; }
        .subheading { font-size: 11px; letter-spacing: .16em; opacity: .8; margin: 0; }
        .intro { font-size: 12px; line-height: 1.7; opacity: .84; margin: 28px 0 0; }
        .purchase-divider { height: 1px; background: rgba(255,255,255,.36); margin: 28px 0; }
        .price-row,.quantity-row { display: flex; align-items: center; justify-content: space-between;
          gap: 12px; margin-bottom: 22px; }
        .price-row span,.quantity-row span { font-size: 10px; letter-spacing: .14em; opacity: .8; }
        .price-row strong { font-size: 12px; font-weight: 400; letter-spacing: .04em; text-align: right; }
        .quantity-control { display: flex; align-items: center; border: 1px solid rgba(255,255,255,.35); }
        .quantity-control button { border: 0; background: none; color: white; font-size: 18px; width: 35px;
          height: 34px; cursor: pointer; }
        .quantity-control output { min-width: 28px; text-align: center; font-size: 12px; }
        .purchase-button { width: 100%; height: 44px; background: #fff; border: none; color: #1b2440;
          font-size: 11px; letter-spacing: .14em; cursor: pointer; margin-top: 11px; }
        .purchase-button:disabled { background: rgba(255,255,255,.22); color: rgba(255,255,255,.85); cursor: not-allowed; }
        .availability-note { font-size: 11px; line-height: 1.6; opacity: .8; }
        .shop-header { position: fixed; z-index: 50; inset: 0 0 auto; display: flex;
          justify-content: space-between; align-items: flex-start; padding: 27px clamp(20px, 3vw, 54px);
          pointer-events: none; }
        .shop-header button { pointer-events: auto; background: none; color: white; border: none;
          font: 12px Arial, sans-serif; letter-spacing: .08em; cursor: pointer;
          text-shadow: 0 1px 10px rgba(9,14,40,.5); }
        .back-world { padding: 5px 0; }
        .shop-switch-wrap { position: relative; pointer-events: auto; }
        .shop-switch { padding: 5px 0; }
        .shop-switch span { margin-left: 12px; }
        .shop-switch-panel { position: absolute; top: 31px; right: 0; min-width: 190px; display: flex;
          flex-direction: column; padding: 12px 14px; background: rgba(24, 25, 52, .9);
          border: 1px solid rgba(255,255,255,.23); backdrop-filter: blur(12px); }
        .shop-switch-panel button { text-align: left; min-height: 38px; padding: 6px 4px; }
        .shop-switch-panel button.current { color: #e9d3f3; }
        .shop-switch-panel button:hover { color: #c5f3fc; }
        @keyframes sceneAppear { from { opacity: 0; transform: scale(1.025); }
          to { opacity: 1; transform: scale(1); } }
        @media (max-width: 860px) {
          .shop-layout { grid-template-columns: 1fr 1fr; }
          .scene-panel { grid-column: 1 / -1; grid-row: 1; min-height: 70dvh; }
          .side-panel { grid-row: 2; }
          .panel-inner { min-height: 300px; padding: 45px 22px 45px; }
        }
        @media (max-width: 540px) {
          .shop-layout { grid-template-columns: 1fr; }
          .scene-panel { grid-column: 1; min-height: 72dvh; }
          .photos-panel { grid-column: 1; grid-row: 2; }
          .purchase-panel { grid-column: 1; grid-row: 3; }
          .panel-inner { min-height: 270px; }
          .shop-header { padding: 18px 18px; }
          .shop-header button { font-size: 10px; }
          .scene-bottom { bottom: 32px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .habitat-scene { animation: none; }
        }
      `}</style>
    </main>
  );
}
