"use client";

import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { PRODUCT_CATALOG } from "../../../lib/shop-pricing";

type HabitatId = "hoom" | "zizi" | "woom";

type HabitatInfo = {
  name: string;
  subtitle: string;
  scene: string;
  scenePosition: string;
  color: string;
  caption: string;
  productName: string;
  price: number | null;
  photos: string[];
  checkoutUrl: string | null;
};

const HABITATS: Record<HabitatId, HabitatInfo> = {
  hoom: {
    name: "HUM",
    subtitle: "CLOUD ISLAND",
    scene: "/hoom.webp",
    scenePosition: "50% 49%",
    color: "#9ca5e0",
    caption: "A quiet place, somewhere among the clouds.",
    productName: "HUM",
    price: PRODUCT_CATALOG.hoom.price,
    photos: [
      "/shop/hoom/hoom01.webp",
      "/shop/hoom/hoom02.webp",
      "/shop/hoom/hoom03.webp",
    ],
    checkoutUrl: null,
  },
  zizi: {
    name: "ZIZI",
    subtitle: "ZIZI · WORKING TITLE",
    scene: "/zizi.webp",
    scenePosition: "78% 53%",
    color: "#dca8cf",
    caption: "A new corner of the world is taking shape.",
    productName: "ZIZI OBJECTS",
    price: PRODUCT_CATALOG.zizi.price,
    photos: [
      "/shop/zizi/zizi01.webp",
      "/shop/zizi/zizi02.webp",
      "/shop/zizi/zizi03.webp",
    ],
    checkoutUrl: null,
  },
  woom: {
    name: "WOOM",
    subtitle: "WOOM · WORKING TITLE",
    scene: "/woom.webp",
    scenePosition: "28% 62%",
    color: "#a1d9e8",
    caption: "A new corner of the world is taking shape.",
    productName: "WOOM OBJECTS",
    price: PRODUCT_CATALOG.woom.price,
    photos: [
      "/shop/woom/woom01.webp",
      "/shop/woom/woom02.webp",
      "/shop/woom/woom03.webp",
    ],
    checkoutUrl: null,
  },
};

const HABITAT_LINKS: {
  id: HabitatId;
  label: string;
}[] = [
  { id: "hoom", label: "HUM" },
  { id: "zizi", label: "ZIZI" },
  { id: "woom", label: "WOOM" },
];


// Additional stories follow the established world-setting document.
// ZIZI's detailed ecology, behaviour, and final product specifications
// are intentionally left open rather than presented as established canon.
const OTHER_HABITAT_STORIES = {
  zizi: {
    archive: "002",
    openingLead: "LET IMAGINATION",
    openingAccent: "TAKE ROOT.",
    openingKorean: [
      "이름 붙이기 어려운 상상도 있어요.",
      "그 상상이 머무는 숲, Glow Grove를 만나보세요.",
    ],
    habitatName: ["GLOW", "GROVE"],
    habitatTagline: "상상이 자라나는 숲",
    habitatParagraphs: [
      "어..세계에는 현실에서 건너온 꿈과 기억, 상상의 파편들이 있어요. 서로 다른 조각들은 저마다의 모습으로 존재하며, 어떤 것은 숲의 풍경과 만나기도 합니다.",
      "Glow Grove는 상상과 연결된 지지의 서식지예요. 이 숲이 자라나는 구체적인 원리와 생태계는 아직 만들어 가는 중이에요. 지금은 그 가능성을 하나씩 기록하고 있습니다.",
    ],
    habitatLabel: "FOREST OF IMAGINATION",
    formedFrom: "IMAGINATION / DREAMS / POSSIBILITIES",
    moreName: ["MEET", "ZIZI"],
    moreTagline: "아직 다 알려지지 않은 숲의 주민",
    moreParagraphs: [
      "지지는 Glow Grove와 연결된 모어입니다. 다만 무엇을 먹고, 어떻게 움직이고, 숲에 어떤 영향을 주는지는 아직 확정되지 않았어요.",
      "어..세계에서는 모든 존재가 스스로를 설명할 필요가 없어요. 그래서 지지의 기록에도 아직 비어 있는 부분이 있습니다. 그 공간을 서둘러 채우기보다 조금씩 발견하려고 해요.",
    ],
    cycle: ["IMAGINE", "DISCOVER", "BECOME"],
    objectParagraph: "지지의 형태를 현실의 작은 오브제로 탐색하고 있어요. 식물과 함께 놓인 모습, 손에 쥔 형태, 표면의 질감을 현재 시제품 사진으로 기록했습니다. 최종 사용 방식은 아직 확정되지 않았어요.",
    objectNote: "* 제작 과정의 형태 및 식물 배치 테스트 사진입니다. 최종 제품의 용도·식물 적합성·사양은 변경될 수 있습니다.",
    manualTitle: ["HOW TO LIVE", "WITH ZIZI"],
    manualParagraph: "지지를 어떻게 곁에 둘지, 어떤 식물과 함께할 수 있을지 등 실제 사용 조건은 시험 후 안내할 예정입니다. 지금은 사양을 위한 기록 공간으로 남겨둘게요.",
    manualSpecialLabel: "INTENDED USE",
    manualSpecialValue: "용도 및 식물 적합성 확인 후 안내",
    habitatImageAlt: "지지의 서식지 Glow Grove 풍경",
    moreImageAlt: "Glow Grove 세계 속 지지와 주변 풍경",
    manualImageAlt: "지지 오브제 시제품 측면 사진",
    manualImageIndex: 2,
  },
  woom: {
    archive: "003",
    openingLead: "EVEN OLD FEELINGS",
    openingAccent: "LEAVE A LIGHT.",
    openingKorean: [
      "모든 감정이 같은 온도로 남지는 않아요.",
      "오래된 감정이 층층이 쌓인 Jelly Valley로 들어가 볼까요?",
    ],
    habitatName: ["JELLY", "VALLEY"],
    habitatTagline: "감정의 지층이 이룬 유동적인 협곡",
    habitatParagraphs: [
      "현실에서 흘러온 감정들이 오랜 시간 쌓이면 여러 겹의 층이 됩니다. 위쪽에는 아직 따뜻한 감정이 머무르지만 아래로 내려갈수록 오래된 감정은 차갑게 식어 가요.",
      "협곡의 끝에서는 차가워진 감정의 잔재가 녹아내려 Jello라는 흐름을 만듭니다. 젤리처럼 걸쭉한 이 강에는 별빛처럼 작은 감정의 조각들이 남아 있어요.",
    ],
    habitatLabel: "LAYERED VALLEY OF EMOTION",
    formedFrom: "EMOTIONS / STRATA / JELLO",
    moreName: ["MEET", "WOOM"],
    moreTagline: "감정에 남아 있는 온기로 빛나는 존재",
    moreParagraphs: [
      "움은 감정층에 남은 온기를 흡수해 자신의 에너지로 사용합니다. 그리고 몸에서 스스로 빛을 내어 깊은 협곡의 어둠을 밝혀요.",
      "젤리벨리의 차가운 층과 움의 따뜻한 빛은 서로 반대편에 있지 않습니다. 둘 다 이곳을 이루는 풍경의 일부예요. 어..세계에서는 어느 감정도 좋거나 나쁜 것으로 나누지 않으니까요.",
    ],
    cycle: ["WARMTH", "ABSORB", "GLOW"],
    objectParagraph: "감정의 온기를 빛으로 바꾸는 움의 모습을 현실의 오브제로 실험하고 있어요. 손에 쥔 형태, 점등된 모습, 외피와 빛의 관계를 현재 시제품 사진으로 기록했습니다.",
    objectNote: "* 점등 테스트를 포함한 제작 과정의 사진입니다. 광원·전원·발열·최종 판매 사양은 확인 후 안내할 예정입니다.",
    manualTitle: ["HOW TO LIVE", "WITH WOOM"],
    manualParagraph: "빛을 다루는 오브제인 만큼 전원 방식과 발열, 사용 환경에 대한 검증이 중요합니다. 실제 테스트와 안전 정보 확인이 끝난 뒤 정확하게 기록하겠습니다.",
    manualSpecialLabel: "LIGHT & POWER",
    manualSpecialValue: "광원·전원·발열 사양 확인 후 안내",
    habitatImageAlt: "감정이 층을 이루는 젤리벨리 서식지 풍경",
    moreImageAlt: "젤리벨리 안에서 빛나는 움의 서식지 이미지",
    manualImageAlt: "움의 빛과 외피를 보여주는 시제품 사진",
    manualImageIndex: 1,
  },
} as const;

export default function HabitatShopPage() {
  const router = useRouter();
  const params = useParams<{ habitat: string }>();
  const key = params.habitat as HabitatId;

  const habitat = Object.prototype.hasOwnProperty.call(
    HABITATS,
    key
  )
    ? HABITATS[key]
    : null;

  const [quantity, setQuantity] = useState(1);
  const [selectedPhoto, setSelectedPhoto] = useState(0);
  const [shopMenuOpen, setShopMenuOpen] = useState(false);
  /* SHOP -> WORLD: immediate navigation; no effects, wait, or landing flash. */
  const goToWorld = () => {
    delete document.documentElement.dataset.uhHoomArrival;
    delete document.documentElement.dataset.uhHabitatArrival;
    delete document.documentElement.dataset.uhSoftHabitatArrival;
    sessionStorage.setItem("entered", "true");
    window.scrollTo(0, 0);
    router.push("/");
  };

  const goToHabitat = (id: HabitatId) => {
    delete document.documentElement.dataset.uhHoomArrival;
    delete document.documentElement.dataset.uhHabitatArrival;
    setShopMenuOpen(false);
    setQuantity(1);
    setSelectedPhoto(0);
    router.push(`/shop/${id}`);
  };

  if (!habitat) {
    return (
      <main className="shop-not-found">
        <h1>We couldn't find this habitat.</h1>
        <button onClick={goToWorld} type="button">
          ← BACK TO WORLD
        </button>
        <style jsx>{`
          .shop-not-found {
            min-height: 100dvh;
            display: grid;
            place-content: center;
            gap: 20px;
            text-align: center;
            background: #161629;
            color: white;
            font: 16px Arial, sans-serif;
          }

          .shop-not-found button {
            color: white;
            background: none;
            border: 1px solid #bbb;
            padding: 14px 20px;
            cursor: pointer;
          }
        `}</style>
      </main>
    );
  }

  const canPurchase = habitat.price !== null;
  const totalPrice = (habitat.price ?? 0) * quantity;

  const mainPhoto =
    habitat.photos[selectedPhoto] ?? null;

  return (
    <main
      className={`habitat-shop${key === "hoom" ? " hum-shop" : ""}`}
      style={{ backgroundColor: habitat.color }}
    >
      {key === "hoom" ? (
        <section className="hum-hero" aria-label="훔 제품 상세 페이지">
          <div className="hum-stage">
            <img className="hum-art" src="/shop/hoom/redesign/hum-layout.png" alt="구름그룹 서식지와 훔의 실제 제품 사진" fetchPriority="high" />
            <div className="hum-wide-left" aria-hidden="true" />
            <div className="hum-wide-middle" aria-hidden="true">
              <img src="/shop/hoom/redesign/hum-habitat.png" alt="" />
            </div>
            <div className="hum-wide-right" aria-hidden="true" />
            <img className="hum-mobile-habitat" src="/shop/hoom/redesign/hum-habitat.png" alt="구름그룹 서식지" />
            <div className="hum-story-copy">
              <h1>구름그룹 (CLOUD CROWD)</h1>
              <span className="hum-copy-rule" aria-hidden="true" />
              <p>현실에서 흘러들어온 생각들은 구름이 되어 떠다닙니다. 비슷한 생각들이 모여 굳어지면 하나의 구름섬이 되고, 그 안에서 훔이가 살아갑니다.</p>
              <p>훔이가 소화한 생각의 잔재는 다시 공중으로 흩어져 새로운 생각이 되거나, 다른 생태계의 양분이 됩니다.</p>
            </div>
            <button type="button" className="hum-photo-hotspot" aria-label="훔 제품 사진 더 보기" onClick={() => document.getElementById("hoom-object-title")?.scrollIntoView({behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"})}>
              <img src="/shop/hoom/redesign/hum-product.png" alt="훔 시제품 사진" />
            </button>
            <section className="hum-purchase" aria-label="구매 정보">
              <div className="hum-purchase-heading"><span>구매 정보</span><i aria-hidden="true" /></div>
              <div className="hum-product-name"><span>Living Toy</span><h2>훔 (HUM)</h2></div>
              <p className="hum-price">{canPurchase ? `₩ ${habitat.price!.toLocaleString("ko-KR")}` : "가격 미정"}</p>
              <div className="hum-quantity" aria-label="수량">
                <button type="button" aria-label="수량 줄이기" disabled={quantity <= 1} onClick={() => setQuantity(v => Math.max(1, v - 1))}>−</button>
                <output aria-live="polite">{quantity}</output>
                <button type="button" aria-label="수량 늘리기" disabled={quantity >= 99} onClick={() => setQuantity(v => Math.min(99, v + 1))}>+</button>
              </div>
              <div className="hum-total" aria-live="polite"><span>Total</span><span>{canPurchase ? `₩ ${totalPrice.toLocaleString("ko-KR")}` : "—"}</span></div>
              <button type="button" className="hum-buy" disabled={!canPurchase} onClick={() => router.push(`/checkout?habitat=${key}&quantity=${quantity}`)}>Buy Now</button>
              <p className="hum-test-note">테스트 결제</p>
            </section>
          </div>
        </section>
      ) : (
<div className="shop-layout">
        {/*
          ATMOSPHERIC PANEL BACKDROP ONLY
          The original habitat image in the centre is rendered separately,
          at its original centre-column scale (as in V20). The full-bleed
          copy is heavily blurred and only serves as diffused ambient colour
          behind translucent side panels. It must NEVER define the hero crop.
        */}
        <div className="habitat-bleed" aria-hidden="true">
          <img
            src={habitat.scene}
            alt=""
            style={{ objectPosition: habitat.scenePosition }}
          />
        </div>

        {/* LEFT — PRODUCT PHOTOS */}
        <aside className="side-panel photos-panel">
          <div className="panel-inner">
            <div className="panel-number">
              01 / THE OBJECTS
            </div>

            <h2>
              PRODUCT
              <br />
              PHOTOS
            </h2>

            {habitat.photos.length > 0 && mainPhoto ? (
              <>
                <img
                  className="product-photo"
                  src={mainPhoto}
                  alt={`${habitat.productName} photo`}
                />

                <div className="photo-thumbnails">
                  {habitat.photos.map((photo, index) => (
                    <button
                      key={photo}
                      type="button"
                      aria-label={`Show product photo ${index + 1}`}
                      aria-pressed={selectedPhoto === index}
                      className={
                        selectedPhoto === index
                          ? "selected"
                          : ""
                      }
                      onClick={() => setSelectedPhoto(index)}
                    >
                      <img src={photo} alt="" />
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <div className="photo-placeholder">
                <span>
                  Photographs will live here.
                </span>
                <small>COMING SOON</small>
              </div>
            )}
          </div>
        </aside>

        {/* CENTER — HABITAT */}
        <section
          className="scene-panel"
          aria-label={`${habitat.name} habitat`}
        >
          {/*
            MAIN HERO — the original centre-column crop, restored from V20.
            Never replace it with the full-viewport cover image: that crops
            the lower portion of the HOOM architecture and character.
          */}
          <img
            className="habitat-scene"
            src={habitat.scene}
            alt={`${habitat.name} 서식지 비주얼`}
            style={{
              objectPosition: habitat.scenePosition,
            }}
          />

          <div className="scene-grain" aria-hidden="true" />

          <div className="scene-bottom">
            <span>UH.. / HABITAT</span>
            <h1>{habitat.name}</h1>
            <p>{habitat.caption}</p>
          </div>

          <div className="temporary-artwork">
            TEMPORARY WORLD PREVIEW
          </div>
        </section>

        {/* RIGHT — PURCHASE */}
        <aside className="side-panel purchase-panel">
          <div className="panel-inner">
            <div className="panel-number">
              02 / BRING IT HOME
            </div>

            <h2>{habitat.productName}</h2>
            <p className="subheading">
              {habitat.subtitle}
            </p>
            <p className="intro">
              A little piece of this world, for yours.
            </p>

            <div className="purchase-divider" />

            <div className="price-row">
              <span>PRICE</span>
              <strong>
                {habitat.price === null
                  ? "TO BE ANNOUNCED"
                  : `₩${habitat.price.toLocaleString("ko-KR")}`}
              </strong>
            </div>

            <div className="quantity-row">
              <span>QTY</span>
              <div className="quantity-control">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() =>
                    setQuantity(v => Math.max(1, v - 1))
                  }
                >
                  −
                </button>

                <output>{quantity}</output>

                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() =>
                    setQuantity(v => Math.min(99, v + 1))
                  }
                >
                  +
                </button>
              </div>
            </div>

            <div className="total-row" aria-live="polite">
              <span>TOTAL</span>
              <strong>₩{totalPrice.toLocaleString("ko-KR")}</strong>
            </div>

            <button
              className="purchase-button"
              type="button"
              disabled={!canPurchase}
              onClick={() => router.push(`/checkout?habitat=${key}&quantity=${quantity}`)}
            >
              CHECKOUT ↗
            </button>

            <p className="availability-note">
              임시 가격 ₩100,000 / 1개 · 카드 결제는 테스트 환경에서만 진행됩니다.
            </p>
          </div>
        </aside>
      </div>
      )}

      {/* HOOM STORY V1 — appended beneath the existing shop; ZIZI / WOOM unchanged. */}
      {key === "hoom" && (
        <div className="hoom-story" id="hoom-story">
          <section className="hoom-story-opening" aria-labelledby="hoom-story-title">
            <p className="hoom-story-eyebrow">UH.. ARCHIVE / 001</p>
            <h2 id="hoom-story-title">
              SOME THOUGHTS<br />
              <span>ARE MEANT TO FLOAT.</span>
            </h2>
            <p className="hoom-story-opening-copy">
              어디로 가야 할지 모르는 생각들도 있어요.<br />
              어..세계에서는 그런 생각들이 구름이 됩니다.
            </p>
            <div className="hoom-story-scroll-note">
              <span>KEEP EXPLORING</span>
              <span aria-hidden="true">↓</span>
            </div>
          </section>

          <section className="hoom-world-chapter hoom-chapter" aria-labelledby="cloud-crowd-title">
            <div className="hoom-chapter-visual hoom-world-visual">
              <img
                src="/main.webp"
                alt="어..세계에 떠 있는 구름섬과 주변 풍경"
                loading="lazy"
              />
              <span className="hoom-visual-label">01 / FLOATING ISLAND OF THOUGHTS</span>
            </div>
            <div className="hoom-chapter-copy">
              <p className="hoom-story-eyebrow">01 / THE HABITAT</p>
              <h2 id="cloud-crowd-title">CLOUD<br />CROWD<span className="hoom-period">.</span></h2>
              <p className="hoom-chapter-korean">떠다니는 생각들이 모여 이루어진 섬</p>
              <p>
                현실에서 흘러든 생각들은 구름처럼 떠다닙니다.
                정리되지 않은 생각, 말하지 못한 생각,
                스쳐 지나간 기묘한 상상까지. 그 모양과 크기는 모두 달라요.
              </p>
              <p>
                비슷한 성질의 생각들이 서로 가까워지면,
                조금씩 모이고 응집되어 하나의 구름섬이 됩니다.
                그 섬의 구멍은 훔이가 살아가는 자리예요.
              </p>
              <div className="hoom-small-fact">
                <span>FORMED FROM</span>
                <strong>THOUGHTS / CLOUDS / CLUSTERS</strong>
              </div>
            </div>
          </section>

          <section className="hoom-more-chapter hoom-chapter" aria-labelledby="meet-hoom-title">
            <div className="hoom-chapter-copy hoom-more-copy">
              <p className="hoom-story-eyebrow">02 / THE MORE</p>
              <h2 id="meet-hoom-title">MEET<br />HUM<span className="hoom-period">.</span></h2>
              <p className="hoom-chapter-korean">생각을 먹고, 또 다른 생각으로 돌려보내는 존재</p>
              <p>
                훔이는 응집되어 굳어진 구름섬을 먹고 소화합니다.
                소화된 생각의 잔재는 머리 위 굴뚝 모양의 구멍을 통해
                연기처럼 세상으로 흩어져요.
              </p>
              <p>
                그렇게 흩어진 조각들은 새로운 생각의 일부가 되거나,
                비가 되어 다른 생태계에 양분을 건넵니다.
                이곳에서 생각은 사라지는 대신 계속 순환합니다.
              </p>
              <div className="hoom-cycle-line" aria-label="훔이의 생각 순환 과정">
                <span>FLOAT</span>
                <i aria-hidden="true">→</i>
                <span>GATHER</span>
                <i aria-hidden="true">→</i>
                <span>RETURN</span>
              </div>
            </div>
            <div className="hoom-chapter-visual hoom-more-visual">
              <img src="/hoom.webp" alt="구름섬에 자리한 훔이와 주변 풍경" loading="lazy" />
              <span className="hoom-visual-label">02 / A RESIDENT OF CLOUD CROWD</span>
            </div>
          </section>

          <section className="hoom-object-chapter" aria-labelledby="hoom-object-title">
            <div className="hoom-object-heading">
              <p className="hoom-story-eyebrow">03 / FROM WORLD TO REALITY</p>
              <h2 id="hoom-object-title">A LITTLE PIECE<br />OF THE WORLD<span className="hoom-period">.</span></h2>
              <p>
                어..세계의 이야기를 현실에서도 가까이 만나볼 수 있도록,
                훔이의 형태를 실제 오브제로 탐색하고 있어요.
                아래는 현재 작업 중인 실물의 기록입니다.
              </p>
            </div>
            <div className="hoom-object-grid">
              <figure>
                <img src="/shop/hoom/hoom01.webp" alt="HOOM 오브제 시제품 첫 번째 사진" loading="lazy" />
                <figcaption>OBJECT STUDY / 01</figcaption>
              </figure>
              <figure>
                <img src="/shop/hoom/hoom02.webp" alt="HOOM 오브제 시제품 두 번째 사진" loading="lazy" />
                <figcaption>OBJECT STUDY / 02</figcaption>
              </figure>
              <figure>
                <img src="/shop/hoom/hoom03.webp" alt="HOOM 오브제 시제품 세 번째 사진" loading="lazy" />
                <figcaption>OBJECT STUDY / 03</figcaption>
              </figure>
            </div>
            <p className="hoom-object-note">* 위 사진은 제품 개발 과정의 실물 이미지이며, 최종 판매 사양과 다를 수 있습니다.</p>
          </section>

          <section className="hoom-manual-chapter" aria-labelledby="hoom-manual-title">
            <div className="hoom-manual-heading">
              <p className="hoom-story-eyebrow">04 / FIELD NOTES &amp; MANUAL</p>
              <h2 id="hoom-manual-title">HOW TO LIVE<br />WITH HUM<span className="hoom-period">.</span></h2>
              <p>
                우리가 함께 살아갈 오브제라면,
                정확한 사용법과 관리 방법도 필요하겠죠.
                이 부분은 제품 사양이 확정되는 대로 채워질 설명서의 자리입니다.
              </p>
            </div>
            <div className="hoom-manual-board">
              <div className="hoom-manual-image">
                <img src="/shop/hoom/hoom03.webp" alt="HOOM 시제품의 형태와 표면을 보여주는 사진" loading="lazy" />
                <span>PRODUCT REFERENCE / DEVELOPMENT STAGE</span>
              </div>
              <div className="hoom-manual-details">
                <p className="hoom-manual-status">SPECIFICATIONS / TO BE CONFIRMED</p>
                <dl>
                  <div><dt>PRODUCT NAME</dt><dd>HUM</dd></div>
                  <div><dt>DIMENSIONS</dt><dd>추후 확정</dd></div>
                  <div><dt>MATERIAL</dt><dd>추후 확정</dd></div>
                  <div><dt>WEIGHT</dt><dd>추후 확정</dd></div>
                  <div><dt>HOW TO USE</dt><dd>사용 방식 확인 후 안내</dd></div>
                  <div><dt>CARE &amp; SAFETY</dt><dd>관리·주의사항 확인 후 안내</dd></div>
                </dl>
                <p className="hoom-manual-disclaimer">
                  제품의 기능, 재질, 치수 및 안전 정보는 검증된 최종 사양에 따라 업데이트할 예정입니다.
                </p>
              </div>
            </div>
          </section>

          <footer className="hoom-story-footer">
            <p className="hoom-story-eyebrow">THE JOURNEY CONTINUES</p>
            <h2>WHERE TO NEXT?</h2>
            <p>다른 모어의 세계도 들여다볼까요?</p>
            <div className="hoom-story-footer-actions">
              <button type="button" onClick={() => goToHabitat("zizi")}>VISIT ZIZI ↗</button>
              <button type="button" onClick={() => goToHabitat("woom")}>VISIT WOOM ↗</button>
              <button type="button" onClick={goToWorld}>← BACK TO WORLD</button>
            </div>
          </footer>
        </div>
      )}


      {/* ZIZI & WOOM — same 4-chapter layout as HOOM, each with its own documented story. */}
      {(key === "zizi" || key === "woom") && (() => {
        const story = OTHER_HABITAT_STORIES[key];
        const photos = habitat.photos;
        return (
          <div className={`hoom-story uh-story-${key}`} id={`${key}-story`}>
            <section className="hoom-story-opening" aria-labelledby={`${key}-story-title`}>
              <p className="hoom-story-eyebrow">UH.. ARCHIVE / {story.archive}</p>
              <h2 id={`${key}-story-title`}>
                {story.openingLead}<br />
                <span>{story.openingAccent}</span>
              </h2>
              <p className="hoom-story-opening-copy">
                {story.openingKorean[0]}<br />
                {story.openingKorean[1]}
              </p>
              <div className="hoom-story-scroll-note">
                <span>KEEP EXPLORING</span>
                <span aria-hidden="true">↓</span>
              </div>
            </section>

            <section className="hoom-world-chapter hoom-chapter" aria-labelledby={`${key}-habitat-title`}>
              <div className="hoom-chapter-visual hoom-world-visual">
                <img src="/main.webp" alt={story.habitatImageAlt} loading="lazy" />
                <span className="hoom-visual-label">01 / {story.habitatLabel}</span>
              </div>
              <div className="hoom-chapter-copy">
                <p className="hoom-story-eyebrow">01 / THE HABITAT</p>
                <h2 id={`${key}-habitat-title`}>
                  {story.habitatName[0]}<br />{story.habitatName[1]}
                  <span className="hoom-period">.</span>
                </h2>
                <p className="hoom-chapter-korean">{story.habitatTagline}</p>
                {story.habitatParagraphs.map((paragraph, index) => (
                  <p key={`habitat-${index}`}>{paragraph}</p>
                ))}
                <div className="hoom-small-fact">
                  <span>FORMED FROM / ASSOCIATED WITH</span>
                  <strong>{story.formedFrom}</strong>
                </div>
              </div>
            </section>

            <section className="hoom-more-chapter hoom-chapter" aria-labelledby={`${key}-more-title`}>
              <div className="hoom-chapter-copy hoom-more-copy">
                <p className="hoom-story-eyebrow">02 / THE MORE</p>
                <h2 id={`${key}-more-title`}>
                  {story.moreName[0]}<br />{story.moreName[1]}
                  <span className="hoom-period">.</span>
                </h2>
                <p className="hoom-chapter-korean">{story.moreTagline}</p>
                {story.moreParagraphs.map((paragraph, index) => (
                  <p key={`more-${index}`}>{paragraph}</p>
                ))}
                <div className="hoom-cycle-line" aria-label={`${habitat.name} 이야기의 세 가지 키워드`}>
                  {story.cycle.map((word, index) => (
                    <span key={word} className="uh-cycle-fragment">
                      {index > 0 && <i aria-hidden="true">→</i>}
                      {word}
                    </span>
                  ))}
                </div>
              </div>
              <div className="hoom-chapter-visual hoom-more-visual">
                <img src={habitat.scene} alt={story.moreImageAlt} loading="lazy" />
                <span className="hoom-visual-label">02 / A RESIDENT OF {story.habitatName.join(" ")}</span>
              </div>
            </section>

            <section className="hoom-object-chapter" aria-labelledby={`${key}-object-title`}>
              <div className="hoom-object-heading">
                <p className="hoom-story-eyebrow">03 / FROM WORLD TO REALITY</p>
                <h2 id={`${key}-object-title`}>
                  A LITTLE PIECE<br />OF THE WORLD<span className="hoom-period">.</span>
                </h2>
                <p>{story.objectParagraph}</p>
              </div>
              <div className="hoom-object-grid">
                {photos.map((photo, index) => (
                  <figure key={photo}>
                    <img src={photo} alt={`${habitat.name} 오브제 시제품 사진 ${index + 1}`} loading="lazy" />
                    <figcaption>OBJECT STUDY / {String(index + 1).padStart(2, "0")}</figcaption>
                  </figure>
                ))}
              </div>
              <p className="hoom-object-note">{story.objectNote}</p>
            </section>

            <section className="hoom-manual-chapter" aria-labelledby={`${key}-manual-title`}>
              <div className="hoom-manual-heading">
                <p className="hoom-story-eyebrow">04 / FIELD NOTES &amp; MANUAL</p>
                <h2 id={`${key}-manual-title`}>
                  {story.manualTitle[0]}<br />{story.manualTitle[1]}
                  <span className="hoom-period">.</span>
                </h2>
                <p>{story.manualParagraph}</p>
              </div>
              <div className="hoom-manual-board">
                <div className="hoom-manual-image">
                  <img src={photos[story.manualImageIndex]} alt={story.manualImageAlt} loading="lazy" />
                  <span>PRODUCT REFERENCE / DEVELOPMENT STAGE</span>
                </div>
                <div className="hoom-manual-details">
                  <p className="hoom-manual-status">SPECIFICATIONS / TO BE CONFIRMED</p>
                  <dl>
                    <div><dt>PRODUCT NAME</dt><dd>{habitat.productName}</dd></div>
                    <div><dt>DIMENSIONS</dt><dd>추후 확정</dd></div>
                    <div><dt>MATERIAL</dt><dd>추후 확정</dd></div>
                    <div><dt>WEIGHT</dt><dd>추후 확정</dd></div>
                    <div><dt>{story.manualSpecialLabel}</dt><dd>{story.manualSpecialValue}</dd></div>
                    <div><dt>HOW TO USE</dt><dd>사용 방식 확인 후 안내</dd></div>
                    <div><dt>CARE &amp; SAFETY</dt><dd>관리·주의사항 확인 후 안내</dd></div>
                  </dl>
                  <p className="hoom-manual-disclaimer">
                    제품의 기능, 재질, 치수 및 안전 정보는 검증된 최종 사양에 따라 업데이트할 예정입니다.
                  </p>
                </div>
              </div>
            </section>

            <footer className="hoom-story-footer">
              <p className="hoom-story-eyebrow">THE JOURNEY CONTINUES</p>
              <h2>WHERE TO NEXT?</h2>
              <p>다른 모어의 세계도 들여다볼까요?</p>
              <div className="hoom-story-footer-actions">
                {HABITAT_LINKS.filter(link => link.id !== key).map(link => (
                  <button type="button" key={link.id} onClick={() => goToHabitat(link.id)}>
                    VISIT {link.label} ↗
                  </button>
                ))}
                <button type="button" onClick={goToWorld}>← BACK TO WORLD</button>
              </div>
            </footer>
          </div>
        );
      })()}

      {/* TOP NAVIGATION */}
      <header className="shop-header">
        <button
          className="back-world"
          onClick={goToWorld}
          type="button"
        >
          ← BACK TO WORLD
        </button>

        <div className="shop-switch-wrap">
          <button
            type="button"
            className="shop-switch"
            aria-expanded={shopMenuOpen}
            aria-controls="habitat-switcher"
            onClick={() =>
              setShopMenuOpen(value => !value)
            }
          >
            THE SHOP
            <span>{shopMenuOpen ? "−" : "+"}</span>
          </button>

          {shopMenuOpen && (
            <nav
              className="shop-switch-panel"
              id="habitat-switcher"
              aria-label="Choose habitat"
            >
              {HABITAT_LINKS.map(link => (
                <button
                  key={link.id}
                  type="button"
                  className={
                    key === link.id ? "current" : ""
                  }
                  onClick={() => goToHabitat(link.id)}
                >
                  {link.label}
                </button>
              ))}
            </nav>
          )}
        </div>
      </header>

      {/* Shop opens directly at its final composition. No second arrival zoom. */}

      {/* The 8px white page border comes from the browser's body margin. */}
      <style jsx global>{`
        html,
        body {
          margin: 0 !important;
          padding: 0 !important;
        }
        body {
          overflow-x: hidden;
        }
      `}</style>

      <style jsx>{`
        * {
          box-sizing: border-box;
        }

        .habitat-shop {
          min-height: 100dvh;
          margin: 0;
          padding: 0;
          width: 100%;
          color: #fff;
          font-family: Arial, sans-serif;
        }

        .shop-layout {
          position: relative;
          isolation: isolate;
          overflow: clip;
          display: grid;
          grid-template-columns:
            minmax(190px, 21%)
            minmax(0, 1fr)
            minmax(260px, 24%);
          min-height: 100dvh;
        }

        /* This spans the entire 3-column layout — behind the glass panels. */
        .habitat-bleed {
          position: absolute;
          inset: 0;
          z-index: 0;
          overflow: hidden;
          pointer-events: none;
        }

        .habitat-bleed img {
          display: block;
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          /* This is NOT the hero artwork: diffuse it into ambient colour. */
          filter: blur(30px) saturate(0.85) brightness(0.92);
          transform: scale(1.08);
          transform-origin: center;
        }

        .habitat-bleed::after {
          content: "";
          position: absolute;
          inset: 0;
          background: rgba(43, 37, 91, 0.12);
        }

        .side-panel {
          position: relative;
          z-index: 2;
          min-width: 0;
          isolation: isolate;
          background: transparent;
          border: 0;
        }

        /*
          Glass effect belongs to a pseudo-element, NOT the whole panel:
          the fade softens each inner edge without fading text or controls.
          Critically, there is still only ONE habitat image behind it.
        */
        .side-panel::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: 0;
          pointer-events: none;
          background: rgba(62, 56, 107, 0.62);
          backdrop-filter: blur(12px) saturate(0.9);
          -webkit-backdrop-filter: blur(12px) saturate(0.9);
        }

        .photos-panel::before {
          -webkit-mask-image: linear-gradient(to right, #000 0%, #000 85%, transparent 100%);
          mask-image: linear-gradient(to right, #000 0%, #000 85%, transparent 100%);
        }

        .purchase-panel::before {
          -webkit-mask-image: linear-gradient(to left, #000 0%, #000 85%, transparent 100%);
          mask-image: linear-gradient(to left, #000 0%, #000 85%, transparent 100%);
        }

        .panel-inner {
          position: sticky;
          z-index: 1;
          top: 0;
          min-height: 100dvh;
          padding:
            clamp(110px, 21vh, 230px)
            clamp(24px, 3vw, 55px)
            60px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .panel-number {
          font-size: 10px;
          letter-spacing: 0.2em;
          opacity: 0.75;
          margin-bottom: 18px;
        }

        .side-panel h2 {
          font-size: clamp(17px, 2vw, 26px);
          font-weight: 400;
          letter-spacing: 0.03em;
          line-height: 1.22;
          margin: 0 0 14px;
        }

        .photo-placeholder {
          min-height: 145px;
          max-width: 310px;
          margin-top: 12px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: flex-start;
          gap: 18px;
          border-top: 1px solid rgba(255,255,255,0.38);
          border-bottom: 1px solid rgba(255,255,255,0.25);
        }

        .photo-placeholder span {
          font-size: 13px;
          line-height: 1.6;
          opacity: 0.86;
        }

        .photo-placeholder small {
          font-size: 9px;
          letter-spacing: 0.18em;
          opacity: 0.7;
        }

        .product-photo {
          width: 100%;
          aspect-ratio: 1 / 1;
          object-fit: cover;
          object-position: center;
          margin-top: 14px;
        }

        .photo-thumbnails {
          display: flex;
          gap: 8px;
          margin-top: 12px;
        }

        .photo-thumbnails button {
          border: 1px solid transparent;
          padding: 0;
          cursor: pointer;
          background: none;
        }

        .photo-thumbnails button.selected {
          border-color: #fff;
        }

        .photo-thumbnails img {
          width: 48px;
          height: 48px;
          object-fit: cover;
          object-position: center;
          display: block;
        }

        .scene-panel {
          min-width: 0;
          min-height: 100dvh;
          position: relative;
          isolation: isolate;
          overflow: hidden;
          background: transparent;
          z-index: 1;
        }

        .habitat-scene {
          position: absolute;
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block; /* V22: restore the original centre-column framing */
          inset: 0;
          /* Keep the hero image at its final scale from the first frame. */
          /* Feather the sharp hero into the diffused glass-panel backdrop.
             Only the outer 5% of the central column is blended. */
          -webkit-mask-image: linear-gradient(to right,
            rgba(0,0,0,0.12) 0%, #000 5%, #000 95%, rgba(0,0,0,0.12) 100%);
          mask-image: linear-gradient(to right,
            rgba(0,0,0,0.12) 0%, #000 5%, #000 95%, rgba(0,0,0,0.12) 100%);
        }

        .scene-grain {
          position: absolute;
          inset: 0;
          pointer-events: none;
          background: linear-gradient(
            to top,
            rgba(15,17,50,0.48),
            transparent 28%
          );
          z-index: 1;
        }

        .scene-bottom {
          position: absolute;
          z-index: 2;
          left: clamp(18px, 3vw, 50px);
          right: 18px;
          bottom: clamp(28px, 6vh, 85px);
          text-shadow: 0 2px 18px rgba(22,15,54,0.65);
        }

        .scene-bottom span {
          display: block;
          font-size: 10px;
          letter-spacing: 0.2em;
          opacity: 0.88;
        }

        .scene-bottom h1 {
          font-size: clamp(30px, 4vw, 66px);
          font-weight: 400;
          letter-spacing: 0.13em;
          margin: 13px 0 9px;
        }

        .scene-bottom p {
          font-size: 12px;
          letter-spacing: 0.04em;
          margin: 0;
          line-height: 1.6;
        }

        .temporary-artwork {
          position: absolute;
          top: 88px;
          left: 22px;
          z-index: 2;
          font-size: 10px;
          letter-spacing: 0.16em;
          opacity: 0.8;
        }

        .subheading {
          font-size: 11px;
          letter-spacing: 0.16em;
          opacity: 0.8;
          margin: 0;
        }

        .intro {
          font-size: 12px;
          line-height: 1.7;
          opacity: 0.84;
          margin: 28px 0 0;
        }

        .purchase-divider {
          height: 1px;
          background: rgba(255,255,255,0.36);
          margin: 28px 0;
        }

        .price-row,
        .quantity-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 22px;
        }

        .price-row span,
        .quantity-row span {
          font-size: 10px;
          letter-spacing: 0.14em;
          opacity: 0.8;
        }

        .price-row strong {
          font-size: 12px;
          font-weight: 400;
          letter-spacing: 0.04em;
          text-align: right;
        }

        .quantity-control {
          display: flex;
          align-items: center;
          border: 1px solid rgba(255,255,255,0.35);
        }

        .quantity-control button {
          border: 0;
          background: none;
          color: white;
          font-size: 18px;
          width: 35px;
          height: 34px;
          cursor: pointer;
        }

        .quantity-control output {
          min-width: 28px;
          text-align: center;
          font-size: 12px;
        }

        .total-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          border-top: 1px solid rgba(255,255,255,.35);
          padding: 18px 0 7px;
          margin-top: 3px;
        }
        .total-row span {
          font-size: 10px;
          letter-spacing: .14em;
        }
        .total-row strong {
          font-size: 19px;
          font-weight: 400;
          font-variant-numeric: tabular-nums;
          white-space: nowrap;
        }

        .purchase-button {
          width: 100%;
          height: 44px;
          background: #fff;
          border: none;
          color: #1b2440;
          font-size: 11px;
          letter-spacing: 0.14em;
          cursor: pointer;
          margin-top: 11px;
        }

        .purchase-button:disabled {
          background: rgba(255,255,255,0.22);
          color: rgba(255,255,255,0.85);
          cursor: not-allowed;
        }

        .availability-note {
          font-size: 11px;
          line-height: 1.6;
          opacity: 0.8;
        }

        .shop-header {
          position: fixed;
          z-index: 50;
          inset: 0 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          padding: 27px clamp(20px, 3vw, 54px);
          pointer-events: none;
        }

        .shop-header button {
          pointer-events: auto;
          background: none;
          color: white;
          border: none;
          font: 12px Arial, sans-serif;
          letter-spacing: 0.08em;
          cursor: pointer;
          text-shadow: 0 1px 10px rgba(9,14,40,0.5);
        }

        .back-world {
          padding: 5px 0;
        }

        .shop-switch-wrap {
          position: relative;
          pointer-events: auto;
        }

        .shop-switch {
          padding: 5px 0;
        }

        .shop-switch span {
          margin-left: 12px;
        }

        .shop-switch-panel {
          position: absolute;
          top: 31px;
          right: 0;
          min-width: 190px;
          display: flex;
          flex-direction: column;
          padding: 12px 14px;
          background: rgba(24,25,52,0.9);
          border: 1px solid rgba(255,255,255,0.23);
          backdrop-filter: blur(12px);
        }

        .shop-switch-panel button {
          text-align: left;
          min-height: 38px;
          padding: 6px 4px;
        }

        .shop-switch-panel button.current {
          color: #e9d3f3;
        }

        .shop-switch-panel button:hover {
          color: #c5f3fc;
        }

        /* RETURN — transparent fade into the original world, then zoom out */
        .world-return-overlay {
          position: fixed;
          inset: 0;
          z-index: 100;
          overflow: hidden;
          background: #19132c;
          pointer-events: all;
          animation: worldReturnAppear 280ms ease both;
        }

        .world-return-image {
          position: absolute;
          top: 0;
          left: 0;
          display: block;
          max-width: none;
          object-fit: fill;
          transform-origin: 0 0;
          will-change: transform;
          transition: transform 1500ms cubic-bezier(0.22, 1, 0.36, 1);
        }

        .world-return-caption {
          position: absolute;
          bottom: 9%;
          left: 50%;
          transform: translateX(-50%);
          color: white;
          font: 10px Arial, sans-serif;
          letter-spacing: 0.22em;
          text-shadow: 0 2px 15px rgba(0, 0, 0, 0.7);
          white-space: nowrap;
          pointer-events: none;
        }

        @keyframes worldReturnAppear {
          from { opacity: 0; }
          to { opacity: 1; }
        }


        /* ZIZI + WOOM — the return journey matches the entrance framing. */
        .world-return-backfill {
          position: absolute;
          inset: -6%;
          background: url("/main.webp") center top / cover no-repeat;
          filter: blur(30px);
          opacity: .82;
          transform: scale(1.06);
        }
        .world-return-zizi,
        .world-return-woom {
          animation: none;
        }
        .world-return-zizi { background: #c994c7; }
        .world-return-woom { background: #8acbdf; }
        .world-return-zizi .world-return-image,
        .world-return-woom .world-return-image {
          transition-duration: 2350ms;
          transition-timing-function: cubic-bezier(.18,.62,.31,1);
        }
        .elemental-return-passage {
          position: absolute;
          inset: 0;
          overflow: hidden;
          isolation: isolate;
          pointer-events: none;
          --veil-rgb: 245,205,232;
          --glow-rgb: 255,221,242;
          --spark-rgb: 255,246,254;
        }
        .elemental-return-woom {
          --veil-rgb: 180,225,245;
          --glow-rgb: 200,246,255;
          --spark-rgb: 228,251,255;
        }
        .elemental-return-scene {
          position: absolute;
          inset: -4%;
          width: 108%;
          height: 108%;
          display: block;
          object-fit: cover;
          filter: saturate(1.07);
          animation: elementalReturnScene 3650ms ease-in-out both;
        }
        .elemental-return-zizi .elemental-return-scene { object-position: 78% 53%; }
        .elemental-return-woom .elemental-return-scene { object-position: 28% 62%; }
        .elemental-return-glow {
          position: absolute;
          inset: -18%;
          background: radial-gradient(ellipse 53% 49% at 51% 56%,
            rgba(var(--glow-rgb),.76), transparent 84%);
          mix-blend-mode: screen;
          filter: blur(15px);
          animation: elementalReturnGlow 3650ms ease-in-out both;
        }
        .elemental-return-haze {
          position: absolute;
          inset: -30%;
          filter: blur(37px);
        }
        .elemental-return-passage .return-haze-back {
          background:
            radial-gradient(ellipse 45% 35% at 23% 52%, rgba(var(--veil-rgb),.98), transparent 82%),
            radial-gradient(ellipse 44% 34% at 77% 60%, rgba(var(--glow-rgb),.87), transparent 84%),
            radial-gradient(ellipse 39% 31% at 52% 31%, rgba(var(--veil-rgb),.87), transparent 86%);
          animation: elementalReturnHazeBack 3650ms ease-in-out both;
        }
        .elemental-return-passage .return-haze-front {
          background:
            radial-gradient(ellipse 47% 36% at 16% 76%, rgba(var(--glow-rgb),.95), transparent 82%),
            radial-gradient(ellipse 43% 37% at 84% 73%, rgba(var(--veil-rgb),.92), transparent 83%);
          animation: elementalReturnHazeFront 3650ms ease-in-out both;
        }
        .elemental-return-sparks {
          position: absolute;
          inset: 0;
          pointer-events: none;
        }
        .elemental-return-sparks i {
          position: absolute;
          display: block;
          background: rgba(var(--spark-rgb),.97);
          box-shadow: 0 0 10px 3px rgba(var(--glow-rgb), .72);
          border-radius: 50%;
          opacity: 0;
          animation: elementalReturnSpark 2300ms ease-in-out both;
        }
        .elemental-return-woom .elemental-return-sparks i { border-radius: 24%; }
        @keyframes elementalReturnScene {
          0%, 21% { opacity: 1; transform: scale(1.02); }
          52% { opacity: .10; }
          70%,100% { opacity: 0; transform: scale(1.10); }
        }
        @keyframes elementalReturnGlow {
          0% { opacity: .12; }
          29% { opacity: .92; }
          65% { opacity: .22; }
          100% { opacity: 0; }
        }
        @keyframes elementalReturnHazeBack {
          0% { opacity: .25; transform: translate3d(0,8%,0) scale(1.06); }
          36% { opacity: 1; }
          62% { opacity: .87; }
          100% { opacity: 0; transform: translate3d(5%,-16%,0) scale(1.4); }
        }
        @keyframes elementalReturnHazeFront {
          0%, 13% { opacity: .10; transform: translate3d(0,18%,0) scale(1.08); }
          42% { opacity: .97; }
          65% { opacity: .62; }
          100% { opacity: 0; transform: translate3d(-6%,-18%,0) scale(1.50); }
        }
        @keyframes elementalReturnSpark {
          0% { opacity: 0; transform: translate3d(15px,-15px,0) scale(.5); }
          26%, 49% { opacity: .88; }
          100% { opacity: 0; transform: translate3d(-18px,32px,0) scale(1.2); }
        }

        /* Cross-route arrival cover: prevents a sudden scene jump/white flash. */
        .elemental-arrival-curtain {
          position: fixed;
          inset: 0;
          z-index: 110;
          pointer-events: none;
          overflow: hidden;
          visibility: hidden;
          opacity: 0;
          background: #b2c5db;
        }
        .elemental-arrival-zizi { background: #cba8cc; }
        .elemental-arrival-woom { background: #a2d3e2; }
        :global(html[data-uh-habitat-arrival="zizi"]) .elemental-arrival-zizi,
        :global(html[data-uh-habitat-arrival="clear-zizi"]) .elemental-arrival-zizi,
        :global(html[data-uh-habitat-arrival="woom"]) .elemental-arrival-woom,
        :global(html[data-uh-habitat-arrival="clear-woom"]) .elemental-arrival-woom {
          visibility: visible;
          opacity: 1;
        }
        :global(html[data-uh-habitat-arrival="clear-zizi"]) .elemental-arrival-zizi,
        :global(html[data-uh-habitat-arrival="clear-woom"]) .elemental-arrival-woom {
          animation: elementalArrivalClear 1750ms ease-in-out both;
        }
        .elemental-arrival-curtain img {
          position: absolute;
          inset: -4%;
          width: 108%;
          height: 108%;
          display: block;
          object-fit: cover;
        }
        .elemental-arrival-zizi img { object-position: 78% 53%; }
        .elemental-arrival-woom img { object-position: 28% 62%; }
        .elemental-arrival-light {
          position: absolute;
          inset: -20%;
          filter: blur(25px);
          mix-blend-mode: screen;
          background: radial-gradient(ellipse 47% 44% at 50% 56%, rgba(246,237,255,.40), transparent 85%);
        }
        .elemental-arrival-haze {
          position: absolute;
          inset: -23%;
          filter: blur(30px);
          background:
            radial-gradient(ellipse 43% 34% at 24% 70%, rgba(253,242,255,.63), transparent 84%),
            radial-gradient(ellipse 41% 33% at 78% 61%, rgba(206,237,253,.52), transparent 85%);
          animation: elementalArrivalHaze 1750ms ease-out both;
        }
        @keyframes elementalArrivalClear {
          0%, 15% { opacity: 1; }
          100% { opacity: 0; }
        }
        @keyframes elementalArrivalHaze {
          from { opacity: .73; transform: translate3d(0,1%,0) scale(1.07); }
          to { opacity: 0; transform: translate3d(0,-12%,0) scale(1.38); }
        }

        /* HOOM — the returning camera passes the same soft cloud banks. */
        .world-return-hoom {
          animation: none;
          background: #9fa6d9;
        }

        .world-return-hoom .world-return-image {
          transition-duration: 2250ms;
          transition-timing-function: cubic-bezier(.18, .62, .31, 1);
        }

        .hoom-return-passage {
          position: absolute;
          inset: 0;
          overflow: hidden;
          isolation: isolate;
          pointer-events: none;
        }

        .hoom-return-scene {
          position: absolute;
          inset: -3%;
          height: 106%;
          width: 106%;
          object-fit: cover;
          animation: hoomReturnScene 3650ms ease-in-out both;
        }

        .hoom-return-light {
          position: absolute;
          inset: -20%;
          background: radial-gradient(ellipse 52% 44% at 51% 55%, rgba(247,246,255,.82), transparent 83%);
          mix-blend-mode: screen;
          animation: hoomReturnLight 3650ms ease-in-out both;
        }

        .hoom-return-mist {
          position: absolute;
          inset: -26%;
          filter: blur(32px);
        }

        .hoom-return-mist-back {
          background:
            radial-gradient(ellipse 42% 31% at 25% 54%, rgba(242,234,255,.98), transparent 83%),
            radial-gradient(ellipse 40% 33% at 76% 62%, rgba(220,227,255,.94), transparent 83%),
            radial-gradient(ellipse 36% 31% at 54% 41%, rgba(245,242,255,.87), transparent 86%);
          animation: hoomReturnClouds 3650ms ease-in-out both;
        }

        .hoom-return-mist-front {
          background:
            radial-gradient(ellipse 45% 31% at 15% 74%, rgba(255,255,255,.98), transparent 80%),
            radial-gradient(ellipse 43% 37% at 87% 75%, rgba(247,246,255,.92), transparent 80%);
          animation: hoomReturnCloudsFront 3650ms ease-in-out both;
        }

        @keyframes hoomReturnScene {
          0%, 23% { opacity: 1; transform: scale(1.02); }
          52% { opacity: .06; }
          65%, 100% { opacity: 0; transform: scale(1.10); }
        }
        @keyframes hoomReturnLight {
          0% { opacity: .15; }
          29% { opacity: .75; }
          62% { opacity: .25; }
          100% { opacity: 0; }
        }
        @keyframes hoomReturnClouds {
          0% { opacity: .32; transform: translate3d(0,8%,0) scale(1.06); }
          32% { opacity: 1; }
          62% { opacity: .85; }
          100% { opacity: 0; transform: translate3d(5%,-15%,0) scale(1.37); }
        }
        @keyframes hoomReturnCloudsFront {
          0%, 11% { opacity: .18; transform: translate3d(0,16%,0) scale(1.05); }
          40% { opacity: .95; }
          65% { opacity: .58; }
          100% { opacity: 0; transform: translate3d(-5%,-20%,0) scale(1.48); }
        }

        /* HOOM — stay visually covered while the destination hydrates. */
        .hoom-arrival-curtain {
          position: fixed;
          inset: 0;
          z-index: 110;
          pointer-events: none;
          overflow: hidden;
          visibility: hidden;
          opacity: 0;
          background: #a3a9db;
        }

        :global(html[data-uh-hoom-arrival="1"]) .hoom-arrival-curtain,
        :global(html[data-uh-hoom-arrival="clear"]) .hoom-arrival-curtain {
          visibility: visible;
          opacity: 1;
        }

        :global(html[data-uh-hoom-arrival="clear"]) .hoom-arrival-curtain {
          animation: hoomArrivalClear 1750ms ease-in-out both;
        }

        .hoom-arrival-scene {
          position: absolute;
          inset: -3%;
          width: 106%;
          height: 106%;
          object-fit: cover;
          filter: saturate(1.06);
        }

        .hoom-arrival-clouds {
          position: absolute;
          inset: -20%;
          filter: blur(30px);
          background:
            radial-gradient(ellipse 40% 34% at 27% 67%, rgba(255,252,255,.94), transparent 84%),
            radial-gradient(ellipse 37% 34% at 73% 59%, rgba(241,239,255,.90), transparent 82%),
            radial-gradient(ellipse 34% 26% at 50% 42%, rgba(225,231,255,.66), transparent 84%);
          animation: hoomArrivalClouds 1750ms ease-out both;
        }

        @keyframes hoomArrivalClear {
          0%, 14% { opacity: 1; }
          100% { opacity: 0; }
        }
        @keyframes hoomArrivalClouds {
          from { opacity: .66; transform: translateY(0) scale(1.1); }
          to { opacity: 0; transform: translateY(-18%) scale(1.5); }
        }

        @keyframes sceneAppear {
          from {
            opacity: 0;
            transform: scale(1.025);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }


        /* ============================================
           HOOM STORY V1 — all new styles scoped below
           the existing three-column shop viewport.
           ============================================ */
        .hoom-story {
          --hoom-ink: #e9e8ff;
          --hoom-muted: rgba(226,226,252,.75);
          overflow: hidden;
          position: relative;
          z-index: 1;
          color: var(--hoom-ink);
          background: #111127;
        }
        .hoom-story h2, .hoom-story p, .hoom-story figure { margin-top: 0; }
        .hoom-story-eyebrow {
          color: #b3b5db;
          font-size: 10px;
          font-weight: 400;
          letter-spacing: .25em;
          line-height: 1.7;
        }
        .hoom-period { color: #bfc2f9; }
        .hoom-story-opening {
          min-height: min(81vh, 690px);
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          padding: 120px 6vw 100px;
          position: relative;
          text-align: center;
          background:
            radial-gradient(ellipse 58% 50% at 50% 85%, rgba(163,169,227,.24), transparent 78%),
            radial-gradient(ellipse 45% 30% at 75% 18%, rgba(175,132,213,.16), transparent 90%),
            #111127;
        }
        .hoom-story-opening::after {
          content: "";
          display: block;
          position: absolute;
          left: 9%;
          right: 9%;
          bottom: 0;
          height: 1px;
          background: rgba(211,211,245,.18);
        }
        .hoom-story-opening h2 {
          font-weight: 400;
          font-size: clamp(33px, 5.5vw, 85px);
          letter-spacing: -.035em;
          line-height: 1.09;
          margin: 25px 0 30px;
        }
        .hoom-story-opening h2 span { color: #aaaadb; }
        .hoom-story-opening-copy {
          line-height: 1.9;
          font-size: clamp(13px, 1.15vw, 16px);
          color: var(--hoom-muted);
          word-break: keep-all;
        }
        .hoom-story-scroll-note {
          position: absolute;
          bottom: 50px;
          left: 0;
          right: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 18px;
          font-size: 9px;
          letter-spacing: .19em;
          color: rgba(221,219,252,.66);
        }
        .hoom-story-scroll-note span:last-child { font-size: 18px; }
        .hoom-chapter {
          display: grid;
          grid-template-columns: 52% 48%;
          min-height: 700px;
          position: relative;
        }
        .hoom-chapter-visual {
          position: relative;
          overflow: hidden;
          min-height: 560px;
          background: #7c79b0;
        }
        .hoom-chapter-visual::after {
          content: "";
          position: absolute;
          inset: 0;
          pointer-events: none;
          background: linear-gradient(180deg, rgba(9,9,25,.17) 0%, transparent 35%, rgba(9,9,25,.26) 100%);
        }
        .hoom-chapter-visual img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .hoom-world-visual img { object-position: 48% 5%; }
        .hoom-more-visual img { object-position: 50% 42%; }
        .hoom-visual-label {
          position: absolute;
          z-index: 2;
          left: clamp(26px, 4vw, 70px);
          bottom: 38px;
          font-size: 10px;
          letter-spacing: .18em;
          text-shadow: 0 2px 12px rgba(0,0,0,.4);
        }
        .hoom-chapter-copy {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          justify-content: center;
          padding: clamp(80px, 9vw, 170px) clamp(38px, 6vw, 108px);
          background: linear-gradient(132deg, #242342 0%, #15152b 90%);
        }
        .hoom-chapter-copy h2 {
          font-size: clamp(49px, 6vw, 103px);
          font-weight: 400;
          line-height: .95;
          letter-spacing: -.05em;
          margin: 26px 0 23px;
        }
        .hoom-chapter-korean {
          font-size: clamp(15px, 1.4vw, 20px) !important;
          line-height: 1.55 !important;
          color: #f1eafa !important;
          margin-bottom: 32px !important;
        }
        .hoom-chapter-copy > p:not(.hoom-story-eyebrow):not(.hoom-chapter-korean) {
          color: var(--hoom-muted);
          font-size: 14px;
          line-height: 2.05;
          max-width: 490px;
          word-break: keep-all;
          margin-bottom: 19px;
        }
        .hoom-small-fact {
          margin-top: 30px;
          border-top: 1px solid rgba(255,255,255,.21);
          padding-top: 18px;
          display: flex;
          flex-direction: column;
          gap: 10px;
          width: 100%;
          max-width: 500px;
        }
        .hoom-small-fact span {
          font-size: 9px;
          letter-spacing: .17em;
          opacity: .65;
        }
        .hoom-small-fact strong {
          font-size: 11px;
          font-weight: 400;
          letter-spacing: .1em;
        }
        .hoom-more-chapter { grid-template-columns: 48% 52%; }
        .hoom-more-copy { background: linear-gradient(160deg, #211d3b, #13132a); }
        .hoom-cycle-line {
          width: 100%;
          max-width: 500px;
          display: flex;
          gap: 14px;
          align-items: center;
          justify-content: space-between;
          padding-top: 22px;
          margin-top: 20px;
          border-top: 1px solid rgba(255,255,255,.23);
          font-size: 10px;
          letter-spacing: .14em;
          color: #d5d0f2;
        }
        .hoom-cycle-line i { font-style: normal; opacity: .55; }
        .hoom-object-chapter {
          padding: clamp(85px, 10vw, 155px) clamp(30px, 7vw, 120px) 115px;
          background: linear-gradient(160deg, #d5d6e7, #a7aacb 75%, #a1a3c5);
          color: #24243e;
        }
        .hoom-object-chapter .hoom-story-eyebrow { color: #626282; }
        .hoom-object-chapter .hoom-period { color: #7379b0; }
        .hoom-object-heading {
          max-width: 900px;
          margin-bottom: clamp(45px, 6vw, 84px);
        }
        .hoom-object-heading h2 {
          font-weight: 400;
          letter-spacing: -.045em;
          font-size: clamp(36px, 5.5vw, 89px);
          line-height: 1.06;
          margin: 21px 0 25px;
        }
        .hoom-object-heading > p:last-child {
          font-size: 14px;
          line-height: 1.95;
          max-width: 610px;
          color: #494b68;
          word-break: keep-all;
        }
        .hoom-object-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: clamp(12px, 2vw, 34px);
        }
        .hoom-object-grid figure { margin: 0; min-width: 0; }
        .hoom-object-grid img {
          width: 100%;
          height: auto;
          aspect-ratio: 1;
          object-fit: cover;
          display: block;
          background: #e5e5e4;
        }
        .hoom-object-grid figcaption {
          font-size: 10px;
          letter-spacing: .16em;
          color: #4d4e70;
          margin-top: 16px;
        }
        .hoom-object-note {
          margin: 32px 0 0;
          font-size: 11px;
          line-height: 1.7;
          color: #4c506d;
        }
        .hoom-manual-chapter {
          padding: clamp(90px, 10vw, 160px) clamp(30px, 7vw, 120px);
          background: #18182f;
        }
        .hoom-manual-heading { max-width: 750px; margin-bottom: 58px; }
        .hoom-manual-heading h2 {
          font-weight: 400;
          font-size: clamp(40px, 5.4vw, 86px);
          line-height: 1.02;
          letter-spacing: -.045em;
          margin: 20px 0 28px;
        }
        .hoom-manual-heading > p:last-child {
          font-size: 14px;
          line-height: 1.95;
          color: var(--hoom-muted);
          max-width: 540px;
          word-break: keep-all;
        }
        .hoom-manual-board {
          display: grid;
          grid-template-columns: 46% 54%;
          background: rgba(255,255,255,.045);
          border: 1px solid rgba(255,255,255,.14);
        }
        .hoom-manual-image { position: relative; min-height: 530px; overflow: hidden; }
        .hoom-manual-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          position: absolute;
          inset: 0;
        }
        .hoom-manual-image span {
          position: absolute;
          left: 24px;
          bottom: 20px;
          font-size: 9px;
          letter-spacing: .12em;
          color: #fff;
          text-shadow: 0 1px 7px rgba(0,0,0,.65);
        }
        .hoom-manual-details { padding: clamp(30px, 4vw, 74px); }
        .hoom-manual-status { font-size: 10px; letter-spacing: .2em; opacity: .65; margin-bottom: 28px; }
        .hoom-manual-details dl { margin: 0; }
        .hoom-manual-details dl > div {
          display: grid;
          grid-template-columns: 42% minmax(0, 1fr);
          gap: 15px;
          border-top: 1px solid rgba(255,255,255,.18);
          padding: 18px 0;
        }
        .hoom-manual-details dt {
          font-size: 10px;
          letter-spacing: .1em;
          color: #bcb9db;
        }
        .hoom-manual-details dd {
          margin: 0;
          font-size: 13px;
          line-height: 1.45;
          word-break: keep-all;
        }
        .hoom-manual-disclaimer {
          margin-top: 24px;
          font-size: 11px;
          line-height: 1.8;
          color: rgba(221,219,252,.7);
          word-break: keep-all;
        }
        .hoom-story-footer {
          text-align: center;
          padding: 115px 30px 128px;
          background: radial-gradient(ellipse at 50% 0%, #333156, #111127 68%);
        }
        .hoom-story-footer h2 {
          font-size: clamp(39px, 6vw, 90px);
          letter-spacing: -.05em;
          font-weight: 400;
          margin: 20px 0 16px;
        }
        .hoom-story-footer > p:not(.hoom-story-eyebrow) { font-size: 14px; color: var(--hoom-muted); }
        .hoom-story-footer-actions {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 12px;
          margin-top: 42px;
        }
        .hoom-story-footer-actions button {
          background: transparent;
          border: 1px solid rgba(239,239,255,.45);
          color: #f5f3ff;
          padding: 16px 23px;
          min-width: 165px;
          font: 10px Arial, sans-serif;
          letter-spacing: .15em;
          cursor: pointer;
          transition: background .2s ease, color .2s ease;
        }
        .hoom-story-footer-actions button:hover,
        .hoom-story-footer-actions button:focus-visible { background: rgba(234,229,255,.17); }
        @media (max-width: 950px) {
          .hoom-chapter, .hoom-more-chapter { grid-template-columns: 1fr; }
          .hoom-chapter-visual { min-height: 65vw; }
          .hoom-world-chapter .hoom-chapter-visual { order: 2; }
          .hoom-world-chapter .hoom-chapter-copy { order: 1; }
          .hoom-more-chapter .hoom-chapter-copy { order: 1; }
          .hoom-more-chapter .hoom-chapter-visual { order: 2; }
          .hoom-chapter-copy { padding: 75px 6vw; }
          .hoom-manual-board { grid-template-columns: 1fr; }
          .hoom-manual-image { min-height: 70vw; }
        }
        @media (max-width: 540px) {
          .hoom-story-opening { min-height: 530px; padding: 110px 22px 100px; }
          .hoom-story-opening h2 { font-size: 34px; }
          .hoom-chapter-copy { padding: 80px 25px; }
          .hoom-chapter-copy h2 { font-size: 56px; }
          .hoom-chapter-visual { min-height: 400px; }
          .hoom-cycle-line { font-size: 9px; gap: 5px; }
          .hoom-object-chapter { padding: 78px 20px; }
          .hoom-object-grid { grid-template-columns: 1fr; gap: 40px; }
          .hoom-manual-chapter { padding: 78px 20px; }
          .hoom-manual-heading h2 { font-size: 48px; }
          .hoom-manual-details { padding: 30px 18px; }
          .hoom-manual-details dl > div { grid-template-columns: 40% 60%; gap: 8px; }
          .hoom-story-footer-actions button { width: 100%; max-width: 290px; }
        }


        /* ZIZI and WOOM use the same established section layout as HOOM.
           Only their habitat palette is adjusted; the top shop is untouched. */
        .uh-story-zizi {
          --hoom-ink: #fff0f7;
          --hoom-muted: rgba(255,232,246,.80);
        }
        .uh-story-zizi .hoom-story-opening {
          background:
            radial-gradient(ellipse 60% 52% at 70% 76%, rgba(227,142,206,.28), transparent 76%),
            radial-gradient(ellipse 41% 35% at 20% 24%, rgba(170,219,203,.12), transparent 88%),
            #221728;
        }
        .uh-story-zizi .hoom-story-opening h2 span,
        .uh-story-zizi .hoom-period { color: #f4bddd; }
        .uh-story-zizi .hoom-chapter-copy {
          background: linear-gradient(135deg, #31223c, #1c192d 93%);
        }
        .uh-story-zizi .hoom-more-copy {
          background: linear-gradient(165deg, #322039, #21172d);
        }
        .uh-story-zizi .hoom-chapter-visual { background: #aa87b6; }
        .uh-story-zizi .hoom-world-visual img { object-position: 79% 61%; }
        .uh-story-zizi .hoom-more-visual img { object-position: center 48%; }
        .uh-story-zizi .hoom-object-chapter {
          background: linear-gradient(158deg, #f0dce9, #d8bad5 78%, #caaacb);
          color: #342b3d;
        }
        .uh-story-zizi .hoom-object-heading > p:last-child,
        .uh-story-zizi .hoom-object-note { color: #635067; }
        .uh-story-zizi .hoom-manual-chapter { background: #261a31; }
        .uh-story-zizi .hoom-story-footer {
          background: radial-gradient(ellipse at 50% 0%, #523450, #221728 72%);
        }
        .uh-story-woom {
          --hoom-ink: #e9f5ff;
          --hoom-muted: rgba(215,238,250,.81);
        }
        .uh-story-woom .hoom-story-opening {
          background:
            radial-gradient(ellipse 52% 52% at 30% 78%, rgba(113,202,235,.25), transparent 80%),
            radial-gradient(ellipse 45% 35% at 78% 14%, rgba(165,137,220,.23), transparent 85%),
            #111a2e;
        }
        .uh-story-woom .hoom-story-opening h2 span,
        .uh-story-woom .hoom-period { color: #a5e3f3; }
        .uh-story-woom .hoom-chapter-copy {
          background: linear-gradient(130deg, #1a2947, #101d34 94%);
        }
        .uh-story-woom .hoom-more-copy {
          background: linear-gradient(165deg, #203453, #101e33);
        }
        .uh-story-woom .hoom-chapter-visual { background: #6a8db4; }
        .uh-story-woom .hoom-world-visual img { object-position: 25% 62%; }
        .uh-story-woom .hoom-more-visual img { object-position: center 52%; }
        .uh-story-woom .hoom-object-chapter {
          background: linear-gradient(158deg, #d8ecf2, #b8d4e5 78%, #b2bfdb);
          color: #25384b;
        }
        .uh-story-woom .hoom-object-heading > p:last-child,
        .uh-story-woom .hoom-object-note { color: #4b6570; }
        .uh-story-woom .hoom-manual-chapter { background: #132238; }
        .uh-story-woom .hoom-story-footer {
          background: radial-gradient(ellipse at 50% 0%, #29465d, #101b31 73%);
        }
        .uh-cycle-fragment { display: inline-flex; align-items: center; gap: 12px; }
        .uh-cycle-fragment i { font-style: normal; opacity: .6; }
        @media (max-width: 540px) {
          .uh-story-zizi .hoom-story-opening h2,
          .uh-story-woom .hoom-story-opening h2 { font-size: clamp(30px, 8vw, 38px); }
          .uh-cycle-fragment { gap: 4px; }
        }

        @media (max-width: 860px) {
          .shop-layout {
            grid-template-columns: 1fr 1fr;
          }

          /* The three columns become stacked: use the full hero without a side fade. */
          .habitat-bleed { display: none; }
          .habitat-scene {
            display: block;
            -webkit-mask-image: none;
            mask-image: none;
          }
          .scene-panel { background: #7585c9; }
          .side-panel { background: rgba(62, 56, 107, 0.96); }
          .side-panel::before { content: none; }

          .scene-panel {
            grid-column: 1 / -1;
            grid-row: 1;
            min-height: 70dvh;
          }

          .side-panel {
            grid-row: 2;
          }

          .panel-inner {
            min-height: 300px;
            padding: 45px 22px;
          }
        }

        @media (max-width: 540px) {
          .shop-layout {
            grid-template-columns: 1fr;
          }

          .scene-panel {
            grid-column: 1;
            min-height: 72dvh;
          }

          .photos-panel {
            grid-column: 1;
            grid-row: 2;
          }

          .purchase-panel {
            grid-column: 1;
            grid-row: 3;
          }

          .panel-inner {
            min-height: 270px;
          }

          .shop-header {
            padding: 18px;
          }

          .shop-header button {
            font-size: 10px;
          }

          .scene-bottom {
            bottom: 32px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .habitat-scene,
          .world-return-overlay {
            animation: none;
          }
          .world-return-image {
            transition: none;
          }
          .hoom-arrival-curtain, .hoom-arrival-clouds,
          .hoom-return-scene, .hoom-return-mist, .hoom-return-light,
          .elemental-arrival-curtain, .elemental-arrival-curtain *,
          .elemental-return-passage, .elemental-return-passage * {
            animation: none !important;
            transition: none !important;
          }
        }

        @font-face {
          font-family: "MaruBuri Light";
          src: local("MaruBuri Light"), local("MaruBuri-Light"), url("/fonts/MaruBuri-Light.otf") format("opentype");
          font-weight: 300;
          font-display: swap;
        }
        .hum-shop .shop-header { padding-top: 8px; padding-bottom: 0; }
        .hum-shop .shop-header button { font-size: 10px; }
        .hum-hero {
          width: 100%; min-height: 100dvh; background: #050508;
          display: grid; place-items: center; position: relative; isolation: isolate;
        }
        @media (min-width: 861px) and (aspect-ratio < 16/9) {
          .hum-hero::before {
            content: ""; position: absolute; inset: 0; z-index: -1;
            background: url("/shop/hoom/redesign/hum-layout.png") center / cover no-repeat;
            filter: blur(32px) grayscale(1) brightness(.45);
            clip-path: inset(0); pointer-events: none;
          }
        }
        .hum-stage {
          position: relative; width: min(100%, 177.777778dvh);
          aspect-ratio: 16 / 9; container-type: inline-size;
          font-family: "MaruBuri Light", "MaruBuri", "Noto Serif KR", serif;
          font-weight: 300; color: #f2eef6;
        }
        .hum-stage button { font: inherit; cursor: pointer; }
        .hum-stage button:disabled { opacity: .45; cursor: not-allowed; }
        .hum-stage button:focus-visible { outline: 2px solid #f2efff; outline-offset: 3px; }
        .hum-art { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
        .hum-mobile-habitat, .hum-wide-left, .hum-wide-middle, .hum-wide-right { display: none; }
        .hum-story-copy { position: absolute; left: 4.25%; top: 45.15%; width: 14.15%; }
        .hum-story-copy h1 { margin: 0; font-size: calc(var(--hum-unit, 1cqw) * 1.12); font-weight: 300; white-space: nowrap; }
        .hum-copy-rule { display: block; width: calc(var(--hum-unit, 1cqw) * 2.2); height: 1px; margin: calc(var(--hum-unit, 1cqw) * 1.15) auto; background: rgba(239,235,250,.75); }
        .hum-story-copy p { margin: 0 0 calc(var(--hum-unit, 1cqw) * .85); font-size: calc(var(--hum-unit, 1cqw) * .69); line-height: 1.48; color: #d6d4e8; word-break: keep-all; }
        .hum-photo-hotspot { position: absolute; left: 3.64%; top: 66.16%; width: 15.34%; aspect-ratio: 1; border-radius: 50%; border: 0; background: transparent; padding: 0; }
        .hum-photo-hotspot img { display: none; }
        .hum-purchase { position: absolute; left: 78.65%; top: 54.55%; width: 15.65%; display: flex; flex-direction: column; align-items: flex-start; color: #f4eff8; text-shadow: 0 1px 5px #171523a0; }
        .hum-purchase-heading { width: 100%; display: flex; align-items: center; gap: calc(var(--hum-unit, 1cqw) * .65); font-size: calc(var(--hum-unit, 1cqw) * .88); }
        .hum-purchase-heading i { flex: 1; height: 1px; background: #eee9f36b; }
        .hum-product-name { margin-top: calc(var(--hum-unit, 1cqw) * 1.65); }
        .hum-product-name > span { font-size: calc(var(--hum-unit, 1cqw) * .72); }
        .hum-product-name h2 { font-weight: 300; font-size: calc(var(--hum-unit, 1cqw) * 1.22); margin: calc(var(--hum-unit, 1cqw) * .42) 0 0; }
        .hum-price { font-size: calc(var(--hum-unit, 1cqw) * .86); margin: calc(var(--hum-unit, 1cqw) * 1.02) 0 calc(var(--hum-unit, 1cqw) * 1.25); }
        .hum-quantity { display: inline-flex; align-items: center; border: 1px solid #eee9f36b; border-radius: 999px; }
        .hum-quantity button { border: 0; background: transparent; color: inherit; width: calc(var(--hum-unit, 1cqw) * 1.9); height: calc(var(--hum-unit, 1cqw) * 1.75); font-size: calc(var(--hum-unit, 1cqw) * .94); padding: 0; }
        .hum-quantity output { min-width: calc(var(--hum-unit, 1cqw) * 1.8); text-align: center; font-size: calc(var(--hum-unit, 1cqw) * .83); }
        .hum-total { display: flex; justify-content: space-between; width: 100%; font-size: calc(var(--hum-unit, 1cqw) * .76); margin: calc(var(--hum-unit, 1cqw) * 1.02) 0 calc(var(--hum-unit, 1cqw) * .8); font-variant-numeric: tabular-nums; }
        .hum-buy { width: 100%; min-height: calc(var(--hum-unit, 1cqw) * 2.1); border: 1px solid #c4bbd7; border-radius: 999px; background: #b8afcc; color: #29263d; font-size: calc(var(--hum-unit, 1cqw) * .88) !important; transition: background .2s; }
        .hum-buy:hover:not(:disabled) { background: #d4cce4; }
        .hum-test-note { font-size: calc(var(--hum-unit, 1cqw) * .58); color: #eee9f4; margin: calc(var(--hum-unit, 1cqw) * .6) 0 0; align-self: center; }

        /* Wide desktops: the side artwork remains at its native aspect ratio.
           Only the central image is re-framed, never stretched. The original
           composite remains the exact reference at 16:9. Existing image files
           are reused; no new asset paths or checkout changes are required. */
        @media (min-width: 861px) and (aspect-ratio > 16/9) {
          .hum-stage {
            --hum-reference-width: 177.77777778dvh;
            --hum-unit: 1.77777778dvh;
            --hum-left-width: calc(var(--hum-reference-width) * 431 / 2048);
            --hum-right-width: calc(var(--hum-reference-width) * 533 / 2048);
            width: 100%; height: 100dvh; aspect-ratio: auto;
          }
          /* Retain the full composition as a fallback under the three slices. */
          .hum-art { object-fit: cover; opacity: 0; }
          .hum-wide-left, .hum-wide-middle, .hum-wide-right {
            display: block; position: absolute; top: 0; bottom: 0;
            pointer-events: none; background-repeat: no-repeat;
            background-image: url("/shop/hoom/redesign/hum-layout.png");
          }
          .hum-wide-left {
            left: 0; width: var(--hum-left-width);
            background-size: var(--hum-reference-width) 100%;
            background-position: left center;
          }
          .hum-wide-right {
            right: 0; width: var(--hum-right-width);
            background-size: var(--hum-reference-width) 100%;
            background-position: right center;
          }
          .hum-wide-middle {
            left: var(--hum-left-width); right: var(--hum-right-width);
            /* Extend the original atmospheric pixels above/below the picture. */
            background-size: 188.9298893% 100%;
            background-position: 44.70954357% center;
            overflow: hidden;
          }
          .hum-wide-middle img {
            position: absolute; top: 4.51388889%; left: 0;
            width: 100%; height: 90.97222222%; display: block;
            object-fit: cover; object-position: 50% 74%;
            border-radius: 16dvh 0 16dvh 0;
          }
          .hum-story-copy { left: calc(var(--hum-unit) * 4.25); width: calc(var(--hum-unit) * 14.15); }
          .hum-photo-hotspot { left: calc(var(--hum-unit) * 3.64); width: calc(var(--hum-unit) * 15.34); }
          .hum-purchase { left: auto; right: calc(var(--hum-unit) * 5.70); width: calc(var(--hum-unit) * 15.65); }
        }
        @media (max-width: 860px) {
          .hum-hero { min-height: 100dvh; padding: 68px 18px 36px; background: #111125; }
          .hum-stage { width: 100%; aspect-ratio: auto; display: flex; flex-direction: column; gap: 26px; max-width: 600px; }
          .hum-art { display: none; }
          .hum-mobile-habitat { display: block; width: 100%; aspect-ratio: 1.035; object-fit: contain; border-radius: 16% 0 16% 0; }
          .hum-story-copy, .hum-purchase, .hum-photo-hotspot { position: static; width: 100%; }
          .hum-story-copy { padding: 16px 8px 0; }
          .hum-story-copy h1 { font-size: 18px; white-space: normal; }
          .hum-copy-rule { width: 36px; margin: 17px 0; }
          .hum-story-copy p { font-size: 13px; line-height: 1.75; margin-bottom: 12px; }
          .hum-photo-hotspot { width: 44%; align-self: center; overflow: hidden; }
          .hum-photo-hotspot img { display: block; width: 100%; height: 100%; object-fit: cover; }
          .hum-purchase { background: #ffffff12; border-radius: 0 0 72px 0; padding: 24px; }
          .hum-purchase-heading { font-size: 15px; gap: 12px; }
          .hum-product-name { margin-top: 24px; }
          .hum-product-name > span { font-size: 12px; }
          .hum-product-name h2 { font-size: 23px; margin-top: 6px; }
          .hum-price { font-size: 16px; margin: 16px 0; }
          .hum-quantity button { width: 44px; height: 44px; font-size: 18px; }
          .hum-quantity output { min-width: 36px; font-size: 15px; }
          .hum-total { font-size: 14px; margin: 22px 0 16px; }
          .hum-buy { min-height: 44px; font-size: 15px !important; }
          .hum-test-note { font-size: 11px; margin-top: 12px; }
        }
      `}</style>
    </main>
  );
}
