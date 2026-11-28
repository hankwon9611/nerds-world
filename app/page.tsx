
"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

// Use the same file for the preloaded portal and the world playback.
const WORLD_VIDEO_SRC = "/uh-world-main-loop.mp4";

/* =========================================
   UH.. RADIO — PLAYLIST
========================================= */

const PLAYLIST = [
  {
    title: "Alright Okay",
    artist: "Mild Wild",
    file: "/music/01.mp3",
  },
  {
    title: "Slow Wait",
    artist: "Portrayal",
    file: "/music/02.mp3",
  },
  {
    title: "It's Not Your Eyes",
    artist: "Benjimanji",
    file: "/music/03.mp3",
  },
];

/* =========================================
   UH.. TV — MOVIES
========================================= */

const MOVIES = [
  {
    title: "Little Forest",
    korean: "리틀 포레스트",
    year: "2018",
    note: "잠시 쉬어가도, 다시 시작할 수 있으니까.",
    poster:
      "https://m.media-amazon.com/images/M/MV5BMjlkY2ZmZjYtNGIyZS00NTU4LThiZGMtZTU0ZGMzNWJiNjA1XkEyXkFqcGc%40._V1_.jpg",
  },
  {
    title: "Paterson",
    korean: "패터슨",
    year: "2016",
    note: "평범한 하루에도 시가 숨어 있으니까.",
    poster:
      "https://m.media-amazon.com/images/M/MV5BMGIyMTNiZTgtOGY1Ni00ODdlLWI4ZjktZDdjZWNlMjk0ZjZlXkEyXkFqcGc%40._V1_.jpg",
  },
  {
    title: "Amélie",
    korean: "아멜리에",
    year: "2001",
    note: "조금 엉뚱한 마음이 세상을 바꾸기도 하니까.",
    poster:
      "https://all.web.img.acsta.net/r_2500_x/img/cd/0d/cd0ddb47610684d7333907dab1dea999.jpg",
  },
];

/* =========================================
   UH.. BOOKS — THE ROOM'S LITTLE LIBRARY
   Cover graphics are temporary CSS artwork, not official book jackets.
   Change the book list below without touching the landing or other features.
========================================= */

const BOOKS = [
  {
    title: "모모",
    english: "MOMO",
    author: "미하엘 엔데",
    mood: "TIME / LISTENING",
    line: "다른 사람의 속도 말고, 나의 시간을 살고 싶을 때.",
    about: "시간을 훔치는 세계 속에서도 누군가의 이야기를 오래 들어주는 아이. 바쁜 일상에 잊었던 시간을 다시 떠올리게 하는 이야기.",
    accent: "#e6caa2",
    cover: "https://t1.daumcdn.net/brunch/service/user/dCpO/image/lKintfFybi-Bwa-96irOX43-Z2A.jpg",
    coverBackup: "https://image.yes24.com/goods/125711161/XL",
    coverStart: "#424e53",
    coverEnd: "#8f9790",
    motif: "◌",
    url: "https://bir.co.kr/book/143309/",
  },
  {
    title: "여름은 오래 그곳에 남아",
    english: "SUMMER STAYS",
    author: "마쓰이에 마사시",
    mood: "SPACE / SUMMER",
    line: "좋은 공간과 좋은 일을 만드는 태도를 천천히 생각하고 싶을 때.",
    about: "건축 설계사무소 사람들과 한 계절의 풍경. 화려한 사건보다 작업의 리듬, 공간의 결, 함께 보내는 시간에 마음이 머무는 소설.",
    accent: "#e9c3a4",
    cover: "https://www.gimmyoung.com/filestore/book/gyfile/BOOK/BOOKCOVER/BC002732/450_BC002732.jpg",
    coverBackup: "https://image.yes24.com/goods/110424003/XL",
    coverStart: "#83917d",
    coverEnd: "#cad0ad",
    motif: "⌂",
    url: "https://gimmyoung.com/book/books/view/book/4151",
  },
  {
    title: "우리가 빛의 속도로 갈 수 없다면",
    english: "IF WE CANNOT GO AT THE SPEED OF LIGHT",
    author: "김초엽",
    mood: "IMAGINATION / DISTANCE",
    line: "낯선 존재와 서로 다른 세계를 상상해보고 싶은 밤.",
    about: "과학적 상상력으로 익숙한 세계를 살짝 비틀어, 멀리 있는 마음과 서로 다른 존재들이 어떤 방식으로 이어지는지 질문하는 소설집.",
    accent: "#c3cef4",
    cover: "https://image.yes24.com/goods/74261416/XL",
    coverBackup: "https://t1.daumcdn.net/brunch/service/user/6MBC/image/2telH0kHEVmpvtjsUY6XskSo72Q.png",
    coverStart: "#364b71",
    coverEnd: "#7785a8",
    motif: "✦",
    url: "https://www.yes24.com/product/goods/74261416",
  },
  {
    title: "긴긴밤",
    english: "THE LONG, LONG NIGHT",
    author: "루리",
    mood: "FRIENDSHIP / JOURNEY",
    line: "모습도 속도도 달라도, 나란히 걸을 수 있다는 걸 기억하고 싶을 때.",
    about: "서로 다른 존재들이 아주 긴 여행을 함께한다. 누군가를 있는 그대로 곁에 둔다는 것이 어떤 일인지 조용히 생각하게 하는 이야기.",
    accent: "#d4d9d4",
    cover: "https://image.yes24.com/goods/97255028/XL",
    coverBackup: "https://media.nowinseoul.com/2026/03/%EA%B8%B4%EA%B8%B4%EB%B0%A4-001.png",
    coverStart: "#464d67",
    coverEnd: "#a1a8ad",
    motif: "☾",
    url: "https://www.ypbooks.co.kr/books/202308236565133275",
  },
  {
    title: "어린 왕자",
    english: "THE LITTLE PRINCE",
    author: "앙투안 드 생텍쥐페리",
    mood: "WONDER / GROWING UP",
    line: "매일 보던 것들이 조금 다르게 보였으면 하는 날.",
    about: "작은 별에서 온 여행자가 만나는 여러 세계와 사람들. 당연해 보이는 규칙을 잠시 낯설게 보게 하는 오래된 이야기.",
    accent: "#f1d99c",
    cover: "https://image.aladin.co.kr/product/91/48/cover500/8954603092_3.jpg",
    coverBackup: "https://image.yes24.com/goods/2543067/XL",
    coverStart: "#5a7892",
    coverEnd: "#b4b0bf",
    motif: "☆",
    url: "https://www.yes24.com/product/goods/348984",
  },
];

/* =========================================
   UH.. PLANTS — LITTLE GREENHOUSE
   Flower meanings are traditional associations, which vary by source.
   Botanical care notes follow RHS / NC State guidance.
   Photo attributions are shown in the interface.
========================================= */

const PLANTS = [
  {
    id: "hoya",
    name: "호야",
    english: "Hoya",
    latin: "Hoya carnosa",
    meaning: "아름다운 사랑",
    meaningEn: "BEAUTIFUL LOVE",
    nickname: "THE SLOW FRIEND",
    line: "Love that stays.",
    note: "서두르지 않아도 괜찮아. 오래 머무는 마음은 천천히 자라니까.",
    light: "밝은 간접광",
    water: "흙이 마르면 충분히",
    difficulty: "쉬움–보통",
    tip: "배수가 좋은 흙과 화분을 좋아해. 물이 고인 채로 두지 말아줘.",
    photo: "https://upload.wikimedia.org/wikipedia/commons/e/e5/Hoya_carnosa0.jpg",
    photoAlt: "두툼하고 광택 있는 호야 카르노사의 잎",
    photographer: "MPF",
    license: "CC BY 2.5",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Hoya_carnosa0.jpg",
  },
  {
    id: "pothos",
    name: "스킨답서스",
    english: "Pothos",
    latin: "Epipremnum aureum",
    meaning: "우아한 심성",
    meaningEn: "A GRACEFUL HEART",
    nickname: "THE EASYGOING FRIEND",
    line: "Grow at your own pace.",
    note: "누군가와 속도를 맞출 필요는 없어. 너만의 방향으로 자라면 돼.",
    light: "밝은 간접광 · 반그늘",
    water: "겉흙 2cm 정도가 마르면",
    difficulty: "쉬움",
    tip: "직사광선은 잎을 상하게 할 수 있어. 물을 너무 자주 주지 않는 게 좋아.",
    photo: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Epipremnum_aureum_%28Golden_pothos%29.jpg/600px-Epipremnum_aureum_%28Golden_pothos%29.jpg",
    photoAlt: "초록 잎이 풍성한 스킨답서스",
    photographer: "Filo gèn'",
    license: "CC BY-SA 4.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Epipremnum_aureum_(Golden_pothos).jpg",
  },
  {
    id: "lavender",
    name: "라벤더",
    english: "Lavender",
    latin: "Lavandula angustifolia",
    meaning: "기다림",
    meaningEn: "PATIENCE",
    nickname: "THE PATIENT FRIEND",
    line: "Good things take time.",
    note: "모든 순간에 답이 필요한 건 아니야. 어떤 마음은 기다리는 동안 피어나니까.",
    light: "햇빛 충분히 · 직사광선",
    water: "흙이 마른 뒤 · 배수 중요",
    difficulty: "보통 · 햇빛 필수",
    tip: "실내의 어두운 자리는 피하고, 햇빛과 통풍이 좋은 곳에 두어줘.",
    photo: "https://upload.wikimedia.org/wikipedia/commons/9/93/Lavandula-angustifolia-flowering.JPG",
    photoAlt: "보라색 꽃이 피어난 라벤더",
    photographer: "Sten Porse",
    license: "CC BY-SA 3.0",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Lavandula-angustifolia-flowering.JPG",
  },
];

/* =========================================
   HABITATS — 세 서식지
========================================= */

type Habitat = "cloud" | "forest" | "glacier";

/*
  The world image has a fixed artwork coordinate system (1920 x 1578).
  These are the CAMERA FOCUS POINTS, not the SVG hover boundaries.
  Adjust x/y and scale here later to tune each entrance.
*/
const HABITAT_CAMERA: Record<Habitat, {
  slug: "hoom" | "zizi" | "woom";
  name: string;
  x: number;
  y: number;
  scale: number;
}> = {
  cloud:   { slug: "hoom", name: "HOOM", x: 955,  y: 250, scale: 2.05 },
  forest:  { slug: "zizi", name: "ZIZI", x: 1245, y: 830, scale: 2.18 },
  glacier: { slug: "woom", name: "WOOM", x: 680,  y: 845, scale: 2.12 },
};


const HABITATS: {
  id: Habitat;
  label: string;
  path: string;
}[] = [
  {
    id: "cloud",
    label: "HOOM",
    path:
      "M580 0 H1340 L1370 80 L1300 150 L1245 194 L1190 270 L1130 340 L1098 425 L1045 510 L945 505 L890 407 L826 320 L770 240 L690 206 L620 165 L570 70 Z",
  },
  {
    id: "forest",
    label: "ZIZI",
    path:
      "M1190 380 L1280 365 L1370 440 L1460 585 L1500 780 L1520 1010 L1470 1185 L1380 1275 L1290 1260 L1210 1380 L1100 1470 L1030 1380 L1000 1170 L985 1020 L1035 840 L1050 670 L1130 520 Z",
  },
  {
    id: "glacier",
    label: "WOOM",
    path:
      "M630 250 L735 295 L807 460 L860 550 L825 660 L760 730 L840 815 L955 930 L1010 1110 L1000 1330 L945 1490 L770 1485 L650 1320 L545 1190 L455 1040 L440 785 L480 575 L555 410 Z",
  },
];

const CLOUD_STARS = [
  [688, 76, 2],
  [802, 174, 2.8],
  [974, 90, 2],
  [1150, 244, 2.5],
  [1010, 335, 3.5],
  [902, 290, 1.8],
  [761, 48, 2],
  [1236, 74, 2.2],
];

const FOREST_LIGHTS = [
  [1222, 505, 3],
  [1314, 610, 4],
  [1390, 745, 3],
  [1260, 780, 4],
  [1148, 900, 2.5],
  [1360, 924, 3],
  [1295, 1040, 4],
  [1130, 1082, 3],
  [1440, 1093, 2.5],
  [1198, 1220, 3],
  [1076, 1163, 3],
  [1350, 1144, 3],
  [1420, 842, 3.8],
  [1250, 1330, 2.6],
  [1108, 740, 2.3],
  [1170, 612, 2.3],
];

const ICE_STARS = [
  [533, 555, 4],
  [612, 698, 4],
  [760, 610, 3],
  [696, 820, 3.5],
  [540, 956, 3],
  [832, 1026, 4],
  [740, 1170, 3.5],
  [892, 1222, 3],
  [642, 1340, 2.8],
];

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds)) return "0:00";

  const minutes = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);

  return `${minutes}:${String(secs).padStart(2, "0")}`;
}

export default function Page() {
  const router = useRouter();

  const audioRef = useRef<HTMLAudioElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const worldImageRef = useRef<HTMLImageElement>(null);
  const portalVideoRef = useRef<HTMLVideoElement>(null);
  const mainVideoRef = useRef<HTMLVideoElement>(null);
  const enterWhenReadyRef = useRef(false);
  const portalTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const roomMediaPreloadRef = useRef<HTMLImageElement[]>([]);
  const habitatTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const habitatTravelLockRef = useRef(false);

  // A measured, atmospheric trip for every habitat (HOOM stays untouched).
  const HOOM_PASSAGE_MS = 3900;
  const OTHER_PASSAGE_MS = 3800;


  /* LANDING / MAIN */
  const [showGlow, setShowGlow] = useState(false);
  const [landingReady, setLandingReady] = useState(false);
  const [expanding, setExpanding] = useState(false);
  const [opened, setOpened] = useState(false);
  const [portalVideoReady, setPortalVideoReady] = useState(false);
  const [mainVideoReady, setMainVideoReady] = useState(false);
  const [portalLoading, setPortalLoading] = useState(false);
  const [showMessage, setShowMessage] = useState(false);

  /* NAVIGATION */
  const [showMenu, setShowMenu] = useState(false);
  const [showPlay, setShowPlay] = useState(false);
  const [showShop, setShowShop] = useState(false);

  /* HABITATS */
  const [activeHabitat, setActiveHabitat] =
    useState<Habitat | null>(null);

  const [selectedHabitat, setSelectedHabitat] =
    useState<Habitat | null>(null);

  /* THREE HABITATS — CINEMATIC ENTRANCE */
  const [travelHabitat, setTravelHabitat] = useState<Habitat | null>(null);
  const [travelZoomed, setTravelZoomed] = useState(false);
  const [travelFrame, setTravelFrame] = useState<{
    top: number;
    left: number;
    width: number;
    height: number;
    dx: number;
    dy: number;
    scale: number;
  } | null>(null);

  /* RADIO */
  const [showRadio, setShowRadio] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const [audioError, setAudioError] = useState("");

  /* TV */
  const [showTV, setShowTV] = useState(false);

  /* BOOKS — shelf in the lower-right corner of MY ROOM */
  const [showBooks, setShowBooks] = useState(false);
  const [bookIndex, setBookIndex] = useState(0);

  /* PLANTS — fourth room interaction */
  const [showPlants, setShowPlants] = useState(false);
  const [plantIndex, setPlantIndex] = useState(0);


  /* =========================================
     SESSION
     Keep current navigation behavior: sessionStorage entered = world.
     Popup flash protection below is intentionally independent.
  ========================================= */

  useEffect(() => {
    const entered =
      sessionStorage.getItem("entered") === "true";

    const cameFromGame =
      localStorage.getItem("skipLanding") === "true";

    if (cameFromGame) {
      localStorage.removeItem("skipLanding");
      sessionStorage.setItem("entered", "true");
    }

    if (entered || cameFromGame) {
      setOpened(true);
    }
  }, []);

  // V18 — Warm up the world video while the visitor is still in MY ROOM.
  // The portal player remains mounted during the entire zoom handoff.
  useEffect(() => {
    const portal = portalVideoRef.current;
    if (!portal) return;
    portal.load();
    void portal.play().catch(() => {
      // On browsers that postpone playback, the user's portal click retries it.
    });
  }, []);

  useEffect(() => () => {
    if (portalTimerRef.current) clearTimeout(portalTimerRef.current);
  }, []);

  // Load room media ahead of interactions. Images loaded through Image() share the
  // browser cache with poster <img> elements and the printed-CD CSS background.
  // External movie hosts can still be slow or restrict hotlinking; preloading
  // avoids waiting until a popup is clicked to begin those requests.
  useEffect(() => {
    const sources = ["/radio-cd-printed.webp", BOOKS[0].cover, ...MOVIES.map((movie) => movie.poster)];
    const images = sources.map((src) => {
      const item = new window.Image();
      item.decoding = "async";
      item.src = src;
      // Decode proactively so the first visible frame does less image work.
      if (typeof item.decode === "function") {
        void item.decode().catch(() => {});
      }
      return item;
    });
    // Keep references alive throughout the component mount.
    roomMediaPreloadRef.current = images;
    // The retro font is otherwise first used only when a popup mounts.
    // Warm it here to avoid a first-click font swap on slower connections.
    if (document.fonts && typeof document.fonts.load === "function") {
      void document.fonts.load('800 18px "Handjet"', "UH.. RADIO TV BOOKS").catch(() => {});
    }
    return () => { roomMediaPreloadRef.current = []; };
  }, []);

  // Preload destination scenery to prevent a flash during the scene reveal.
  useEffect(() => {
    if (!opened) return;
    ["/hoom.webp", "/zizi.webp", "/woom.webp"].forEach((src) => {
      const scene = new window.Image();
      scene.src = src;
    });
  }, [opened]);

  /* LANDING FIRST PAINT
     Wait until the actual landing image is decoded before mounting the
     interactive SVG glow layer. Prevents four lights flashing on a blank
     background while /landing.webp is still loading.
  */
  useEffect(() => {
    if (opened) return;

    let cancelled = false;
    const landingImage = new window.Image();
    landingImage.decoding = "async";

    const finishLoading = () => {
      const decode =
        typeof landingImage.decode === "function"
          ? landingImage.decode().catch(() => {})
          : Promise.resolve();

      void decode.then(() => {
        if (!cancelled && landingImage.naturalWidth > 0) {
          setLandingReady(true);
        }
      });
    };

    landingImage.addEventListener("load", finishLoading);
    landingImage.src = "/landing.webp";

    if (landingImage.complete && landingImage.naturalWidth > 0) {
      finishLoading();
    }

    return () => {
      cancelled = true;
      landingImage.removeEventListener("load", finishLoading);
    };
  }, [opened]);

  /* LANDING GLOW — delay begins only after landing artwork is ready */
  useEffect(() => {
    if (opened || !landingReady) return;

    const timer = setTimeout(() => {
      setShowGlow(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, [opened, landingReady]);

  /* SCROLL LOCK */
  useEffect(() => {
    if (!opened) {
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
    } else {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    }

    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [opened]);

  /* ESC — CLOSE POPUPS */
  useEffect(() => {
    if (!showRadio && !showTV && !showBooks && !showPlants && !selectedHabitat) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setShowRadio(false);
        setShowTV(false);
        setShowBooks(false);
        setShowPlants(false);
        setSelectedHabitat(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [showRadio, showTV, showBooks, showPlants, selectedHabitat]);

  /* BOOKS — arrow keys for the mini library */
  useEffect(() => {
    if (!showBooks) return;
    const onBookArrow = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        setBookIndex((index) => (index + 1) % BOOKS.length);
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setBookIndex((index) => (index - 1 + BOOKS.length) % BOOKS.length);
      }
    };
    window.addEventListener("keydown", onBookArrow);
    return () => window.removeEventListener("keydown", onBookArrow);
  }, [showBooks]);

  /* PLANTS — arrow keys move through the greenhouse collection. */
  useEffect(() => {
    if (!showPlants) return;
    const onPlantArrow = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        setPlantIndex((index) => (index + 1) % PLANTS.length);
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setPlantIndex((index) => (index - 1 + PLANTS.length) % PLANTS.length);
      }
    };
    window.addEventListener("keydown", onPlantArrow);
    return () => window.removeEventListener("keydown", onPlantArrow);
  }, [showPlants]);

  /* NAVIGATION — OUTSIDE CLICK */
  useEffect(() => {
    if (!showMenu) return;

    const onOutsideClick = (event: PointerEvent) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node)
      ) {
        setShowMenu(false);
        setShowPlay(false);
        setShowShop(false);
      }
    };

    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setShowMenu(false);
        setShowPlay(false);
        setShowShop(false);
      }
    };

    document.addEventListener("pointerdown", onOutsideClick);
    document.addEventListener("keydown", onEscape);

    return () => {
      document.removeEventListener("pointerdown", onOutsideClick);
      document.removeEventListener("keydown", onEscape);
    };
  }, [showMenu]);

  /*
    MAIN WORLD -> HABITAT DETAIL
    Only clicking a habitat in the illustration triggers a camera approach.
    THE SHOP menu still navigates immediately (no long animation).
  */
  const selectHabitat = (habitat: Habitat) => {
    if (habitatTravelLockRef.current) return;
    const camera = HABITAT_CAMERA[habitat];
    const destination = `/shop/${camera.slug}`;
    const image = worldImageRef.current;

    sessionStorage.setItem("entered", "true");

    // Keep navigation functional on reduced-motion devices or if the image
    // has not loaded yet.
    if (
      !image ||
      !image.complete ||
      !image.naturalWidth ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      router.push(destination);
      return;
    }

    const rect = image.getBoundingClientRect();
    if (!rect.width || !rect.height) {
      router.push(destination);
      return;
    }

    // HOOM: keep the moving artwork BEYOND every viewport edge.
    // Without this, centering the cloud (near the source image's top edge)
    // pushes the artwork down and exposes a hard horizontal line above it.
    const frameBleed = 36;
    // ZIZI/WOOM use restrained magnification. The layered atmosphere,
    // not excessive image scaling, creates the sense of entering a place.
    const baseScale = habitat === "cloud"
      ? (window.innerWidth < 700 ? 1.55 : 1.43)
      : habitat === "forest" ? 1.72 : 1.68;
    const scale = Math.max(
      baseScale,
      (window.innerWidth + frameBleed * 2) / rect.width,
      (window.innerHeight + frameBleed * 2) / rect.height
    );
    const focusX = rect.width * camera.x / 1920;
    const focusY = rect.height * camera.y / 1578;

    // Camera framing: favor the cloud's focal point, but never allow the
    // upper/side edges of the source image to enter the visible viewport.
    const requestedLeft = window.innerWidth / 2 - focusX * scale;
    const requestedTop = window.innerHeight / 2 - focusY * scale;
    // Always cover the entire viewport, for both arrival AND return.
    const framedLeft = Math.min(
      -frameBleed,
      Math.max(window.innerWidth + frameBleed - rect.width * scale, requestedLeft)
    );
    const framedTop = Math.min(
      -frameBleed,
      Math.max(window.innerHeight + frameBleed - rect.height * scale, requestedTop)
    );

    habitatTravelLockRef.current = true;
    setShowMenu(false);
    setShowPlay(false);
    setShowShop(false);
    setActiveHabitat(null);
    setTravelHabitat(habitat);
    setTravelZoomed(false);
    setTravelFrame({
      top: rect.top,
      left: rect.left,
      width: rect.width,
      height: rect.height,
      dx: framedLeft - rect.left,
      dy: framedTop - rect.top,
      scale,
    });

    // V19: The *existing playing main video* now becomes the traveling
    // artwork, so the same decoded frame continues through the approach.
    // Allow its fixed-position starting geometry to paint before scaling.
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setTravelZoomed(true));
    });

    if (habitatTimeoutRef.current) clearTimeout(habitatTimeoutRef.current);
    habitatTimeoutRef.current = setTimeout(() => {
      if (habitat === "cloud") {
        // Preserve the existing HOOM handoff unchanged.
        document.documentElement.dataset.uhHoomArrival = "1";
      } else {
        // Keep the pink/blue scene over the route change until the shop mounts.
        document.documentElement.dataset.uhHabitatArrival = camera.slug;
      }
      router.push(destination);
    }, habitat === "cloud" ? HOOM_PASSAGE_MS : OTHER_PASSAGE_MS);
  };

  useEffect(() => {
    return () => {
      if (habitatTimeoutRef.current) clearTimeout(habitatTimeoutRef.current);
    };
  }, []);

  const goToPage = (path: string) => {
    delete document.documentElement.dataset.uhHoomArrival;
    delete document.documentElement.dataset.uhHabitatArrival;
    setShowMenu(false);
    setShowPlay(false);
    setShowShop(false);
    sessionStorage.setItem("entered", "true");
    router.push(path);
  };

  /* =========================================
     PORTAL FUNCTIONS
  ========================================= */

  // Begin the original three-second circular reveal only after the
  // preloaded portal video has a decoded frame. This avoids a still-image flash.
  const startPortalTransition = () => {
    if (expanding || opened) return;
    enterWhenReadyRef.current = false;
    setPortalLoading(false);

    setShowRadio(false);
    setShowTV(false);
    setShowBooks(false);
    setShowPlants(false);
    setShowMenu(false);
    setShowPlay(false);
    setShowShop(false);
    setSelectedHabitat(null);
    setActiveHabitat(null);
    setMainVideoReady(false);

    // The actual moving video is already mounted inside .portal-main.
    const portalPlayer = portalVideoRef.current;
    if (portalPlayer) void portalPlayer.play().catch(() => {});
    setExpanding(true);
    sessionStorage.setItem("entered", "true");

    if (portalTimerRef.current) clearTimeout(portalTimerRef.current);
    portalTimerRef.current = setTimeout(() => {
      setOpened(true);
      setExpanding(false);
      // Do NOT remove the portal here. It stays over the new page until
      // the main player's first real video frame is displayed.
    }, 3000);
  };

  const handlePortalVideoLoaded = () => {
    setPortalVideoReady(true);
    if (enterWhenReadyRef.current) {
      startPortalTransition();
    }
  };

  const handleEnterMain = () => {
    if (expanding || opened || enterWhenReadyRef.current) return;
    const portalPlayer = portalVideoRef.current;

    // readyState >= 2 means there is actual decoded frame data available.
    if (portalPlayer && portalPlayer.readyState >= 2) {
      startPortalTransition();
      return;
    }

    enterWhenReadyRef.current = true;
    setPortalLoading(true);
    if (portalPlayer) {
      portalPlayer.preload = "auto";
      portalPlayer.load();
      void portalPlayer.play().catch(() => {});
    }
  };

  // Set 'ready' only after the browser has delivered a visible video frame.
  // Merely loading metadata would be too early and expose the fallback image.
  const handleMainVideoPlaying = () => {
    const player = mainVideoRef.current;
    if (!player || player.readyState < 2) return;
    if (typeof player.requestVideoFrameCallback === "function") {
      player.requestVideoFrameCallback(() => {
        requestAnimationFrame(() => setMainVideoReady(true));
      });
    } else {
      requestAnimationFrame(() => setMainVideoReady(true));
    }
  };

  const handleBackToLanding = () => {
    if (habitatTimeoutRef.current) clearTimeout(habitatTimeoutRef.current);
    habitatTravelLockRef.current = false;
    setTravelHabitat(null);
    setTravelZoomed(false);
    setTravelFrame(null);
    delete document.documentElement.dataset.uhHoomArrival;
    delete document.documentElement.dataset.uhHabitatArrival;
    sessionStorage.removeItem("entered");

    if (portalTimerRef.current) clearTimeout(portalTimerRef.current);
    enterWhenReadyRef.current = false;
    setOpened(false);
    setExpanding(false);
    setMainVideoReady(false);
    setPortalLoading(false);
    setShowGlow(false);
    setShowMessage(false);
    setShowRadio(false);
    setShowTV(false);
    setShowBooks(false);
    setShowPlants(false);
    setShowMenu(false);
    setShowPlay(false);
    setShowShop(false);
    setSelectedHabitat(null);
    setActiveHabitat(null);

    window.scrollTo(0, 0);
  };

  /* =========================================
     RADIO FUNCTIONS
  ========================================= */

  const playTrack = async (index: number) => {
    const audio = audioRef.current;
    if (!audio) return;

    const nextIndex =
      (index + PLAYLIST.length) % PLAYLIST.length;

    const nextFile = PLAYLIST[nextIndex].file;

    setAudioError("");

    if (
      nextIndex !== trackIndex ||
      !audio.getAttribute("src")
    ) {
      audio.src = nextFile;
      audio.load();

      setTrackIndex(nextIndex);
      setCurrentTime(0);
      setDuration(0);
    }

    audio.volume = volume;

    try {
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
      setAudioError(
        "음원 파일을 확인해 주세요. public/music 폴더에 MP3가 필요해요."
      );
    }
  };

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      await playTrack(trackIndex);
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  const skipTrack = (direction: number) => {
    void playTrack(trackIndex + direction);
  };

  const handleSeek = (value: number) => {
    const audio = audioRef.current;
    if (!audio || !duration) return;

    audio.currentTime = value;
    setCurrentTime(value);
  };

  const handleVolume = (value: number) => {
    setVolume(value);

    if (audioRef.current) {
      audioRef.current.volume = value;
    }
  };

  return (
    <>
      {/* Load the room backdrop before overlay lights can appear. */}
      <link rel="preload" as="image" href="/landing.webp" fetchPriority="high" />
      {/* Start connection and image requests BEFORE the first RADIO / TV click. */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link rel="preload" as="image" href="/radio-cd-printed.webp" fetchPriority="high" />
      <link rel="preconnect" href="https://upload.wikimedia.org" />
      <link rel="preconnect" href="https://m.media-amazon.com" />
      <link rel="preconnect" href="https://all.web.img.acsta.net" />
      {/* Open-source Handjet with horizontal-bar dot-matrix texture; scoped to UH.. FM only. */}
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Handjet:ELGR,ELSH,wght@1,4.5,400;1,4.5,500;1,4.5,600;1,4.5,700;1,4.5,800;1,4.5,900&display=swap"
      />
      {/* =====================================
          AUDIO
      ===================================== */}

      <audio
        ref={audioRef}
        preload="none"
        onTimeUpdate={(e) =>
          setCurrentTime(e.currentTarget.currentTime)
        }
        onLoadedMetadata={(e) =>
          setDuration(
            Number.isFinite(e.currentTarget.duration)
              ? e.currentTarget.duration
              : 0
          )
        }
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => skipTrack(1)}
        onError={() => {
          setIsPlaying(false);
          setAudioError("음악 파일을 불러오지 못했어요.");
        }}
      />

      {/* =====================================
          LANDING — MY ROOM
      ===================================== */}

      {!opened && (
        <div className="landing-wrap">
          <div className="landing-base" />

          {landingReady && showGlow && <div className="landing-glow" />}

          {landingReady && !expanding && (
            <svg
              className="landing-hotspots"
              viewBox="0 0 2048 1152"
              preserveAspectRatio="xMidYMid slice"
            >
              {/* Feathery, outline-free light; clickable hitboxes stay exactly as they were. */}
              <defs>
                <filter id="room-hover-soft-glow" x="-60%" y="-60%" width="220%" height="220%">
                  <feGaussianBlur stdDeviation="13" />
                </filter>
                <radialGradient id="room-hover-tv-light">
                  <stop offset="0%" stopColor="#e9e1ff" stopOpacity="0.48" />
                  <stop offset="35%" stopColor="#d9d5ff" stopOpacity="0.26" />
                  <stop offset="70%" stopColor="#d6d0ff" stopOpacity="0.08" />
                  <stop offset="100%" stopColor="#d6d0ff" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="room-hover-radio-light">
                  <stop offset="0%" stopColor="#d5efff" stopOpacity="0.46" />
                  <stop offset="38%" stopColor="#c8e6ff" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#c8e6ff" stopOpacity="0" />
                </radialGradient>
                <radialGradient id="room-hover-books-light">
                  <stop offset="0%" stopColor="#ffe1ac" stopOpacity="0.48" />
                  <stop offset="38%" stopColor="#ffdaad" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#ffdaad" stopOpacity="0" />
                </radialGradient>
                {/* Subtle green-white light belongs to the plants at the window. */}
                <radialGradient id="room-hover-plants-light">
                  <stop offset="0%" stopColor="#efffd7" stopOpacity="0.62" />
                  <stop offset="34%" stopColor="#c8efc9" stopOpacity="0.36" />
                  <stop offset="72%" stopColor="#a3d6ca" stopOpacity="0.10" />
                  <stop offset="100%" stopColor="#a3d6ca" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* RADIO */}
              <g className="room-hover-target">
                <ellipse
                  className="room-hover-aura"
                  cx="1180" cy="911" rx="112" ry="94"
                  fill="url(#room-hover-radio-light)"
                  filter="url(#room-hover-soft-glow)"
                  pointerEvents="none"
                />
              <rect
                className="interactive-hotspot"
                x="1119"
                y="863"
                width="122"
                height="93"
                fill="transparent"
                role="button"
                tabIndex={0}
                aria-label="Open radio"
                onClick={() => { setShowTV(false); setShowBooks(false); setShowPlants(false); setShowRadio(true); }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setShowTV(false); setShowBooks(false); setShowPlants(false); setShowRadio(true);
                  }
                }}
              />
              </g>

              {/* TV */}
              <g className="room-hover-target">
                <ellipse
                  className="room-hover-aura"
                  cx="783" cy="420" rx="155" ry="140"
                  fill="url(#room-hover-tv-light)"
                  filter="url(#room-hover-soft-glow)"
                  pointerEvents="none"
                />
              <rect
                className="interactive-hotspot"
                x="683"
                y="337"
                width="200"
                height="165"
                rx="14"
                fill="transparent"
                role="button"
                tabIndex={0}
                aria-label="Open movie recommendations"
                onClick={() => { setShowRadio(false); setShowBooks(false); setShowPlants(false); setShowTV(true); }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setShowRadio(false); setShowBooks(false); setShowPlants(false); setShowTV(true);
                  }
                }}
              />
              </g>

              {/* BOOKS — the stacked dark books beside the bed and in front of
                  the record player. SVG coordinates use the 2048x1152 room art.
                  No hover text or native SVG tooltip — click / keyboard only. */}
              <g className="room-hover-target">
                <ellipse
                  className="room-hover-aura"
                  cx="1648" cy="836" rx="112" ry="112"
                  fill="url(#room-hover-books-light)"
                  filter="url(#room-hover-soft-glow)"
                  pointerEvents="none"
                />
              <polygon
                className="interactive-hotspot books-hotspot"
                points="1602,789 1688,780 1705,801 1705,856 1686,888 1595,878 1593,823"
                fill="transparent"
                role="button"
                tabIndex={0}
                aria-label="Open UH Books recommendations"
                onClick={() => {
                  setShowRadio(false);
                  setShowTV(false);
                  setShowPlants(false);
                  setShowBooks(true);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setShowRadio(false);
                    setShowTV(false);
                    setShowPlants(false);
                    setShowBooks(true);
                  }
                }}
              />
              </g>

              {/* PLANTS — both actual potted plants on the windowsill.
                  Coordinates align to the original 2048 × 1152 landing image;
                  preserveAspectRatio="xMidYMid slice" matches background-size: cover.
                  Separate leaf/pot outlines share ONE accessible interactive area. */}
              <g className="room-hover-target room-plants-target">
                <ellipse
                  className="room-hover-aura"
                  cx="1362" cy="395" rx="67" ry="74"
                  fill="url(#room-hover-plants-light)"
                  filter="url(#room-hover-soft-glow)"
                  pointerEvents="none"
                />
                <ellipse
                  className="room-hover-aura"
                  cx="1441" cy="395" rx="79" ry="83"
                  fill="url(#room-hover-plants-light)"
                  filter="url(#room-hover-soft-glow)"
                  pointerEvents="none"
                />
                <g className="room-plants-sparkles" pointerEvents="none" aria-hidden="true">
                  <path className="plants-sparkle plants-sparkle-one" d="M1341 357 v-11 M1335.5 351.5 h11" />
                  <path className="plants-sparkle plants-sparkle-two" d="M1446 332 v-13 M1439.5 325.5 h13" />
                  <path className="plants-sparkle plants-sparkle-three" d="M1481 382 v-9 M1476.5 377.5 h9" />
                  <circle className="plants-sparkle plants-sparkle-four" cx="1400" cy="374" r="2" />
                </g>
                <path
                  className="interactive-hotspot plants-hotspot"
                  d="M1325 369 L1335 358 L1350 346 L1375 350 L1394 361 L1404 379 L1401 416 L1388 443 L1338 440 L1326 416 Z M1397 365 L1408 341 L1424 332 L1442 345 L1460 360 L1482 380 L1481 406 L1475 445 L1402 443 L1398 409 Z"
                  fill="transparent"
                  role="button"
                  tabIndex={0}
                  aria-label="Open UH Plants at the windowsill"
                  onClick={() => {
                    setShowRadio(false);
                    setShowTV(false);
                    setShowBooks(false);
                    setShowPlants(true);
                  }}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setShowRadio(false);
                      setShowTV(false);
                      setShowBooks(false);
                      setShowPlants(true);
                    }
                  }}
                />
              </g>
            </svg>
          )}

          {/* PORTAL — only interactive after landing image is visible */}
          {landingReady && !expanding && (
            <button
              type="button"
              className={`click-area ${portalLoading ? "click-area-loading" : ""}`}
              onClick={handleEnterMain}
              aria-busy={portalLoading}
              aria-label="Enter main page"
            />
          )}

        </div>
      )}

      {/* V18: Video-first portal. Its player is already mounted and warming up
          while the landing room is visible. Keep it over the main page until
          the new world player has drawn its first moving frame. */}
      {(!opened || !mainVideoReady) && (
        <div
          className={`portal ${expanding || opened ? "portal--expanding" : ""}`}
          aria-hidden="true"
        >
          <div className="portal-main">
            <video
              ref={portalVideoRef}
              className="portal-world-video"
              src={WORLD_VIDEO_SRC}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              onLoadedData={handlePortalVideoLoaded}
              onCanPlay={() => setPortalVideoReady(true)}
              onError={() => {
                // Preserve the ability to enter even if the video fails to load:
                // .portal-main retains the original static image as a fallback.
                if (enterWhenReadyRef.current) startPortalTransition();
              }}
              style={{ opacity: portalVideoReady ? 1 : 0 }}
              disablePictureInPicture
              aria-hidden="true"
            />
          </div>
        </div>
      )}

      {/* =====================================
          MAIN — UH.. WORLD
      ===================================== */}

      {opened && (
        <main className="main">
          <div
            className="world-art"
            data-active={activeHabitat ?? ""}
          >
            {/* Keep the original image for layout, zoom geometry and video fallback. */}
            <img
              ref={worldImageRef}
              src="/main.webp"
              alt="어쩜쩜의 구름, 숲, 빙하 서식지"
            />

            {/* V19: Reuse this SAME playing video for the habitat zoom.
                Never replace it with /main.webp or mount a second player. */}
            <video
              ref={mainVideoRef}
              className={`world-video${travelHabitat ? ` is-traveling ${travelHabitat === "cloud" ? "is-hoom" : travelHabitat === "forest" ? "is-zizi" : "is-woom"}` : ""}${travelZoomed ? " is-moving" : ""}`}
              style={travelHabitat && travelFrame ? {
                left: travelFrame.left,
                top: travelFrame.top,
                width: travelFrame.width,
                height: travelFrame.height,
                transform: travelZoomed
                  ? `translate3d(${travelFrame.dx}px, ${travelFrame.dy}px, 0) scale(${travelFrame.scale})`
                  : "translate3d(0, 0, 0) scale(1)",
              } : undefined}
              src={WORLD_VIDEO_SRC}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              onLoadedMetadata={() => {
                // Start near the portal's current point in the same 8s loop.
                const portalPlayer = portalVideoRef.current;
                const mainPlayer = mainVideoRef.current;
                if (portalPlayer && mainPlayer && Number.isFinite(portalPlayer.currentTime)) {
                  try { mainPlayer.currentTime = portalPlayer.currentTime; } catch { /* harmless */ }
                }
              }}
              onLoadedData={() => {
                const mainPlayer = mainVideoRef.current;
                if (mainPlayer) void mainPlayer.play().catch(() => {});
              }}
              onPlaying={handleMainVideoPlaying}
              aria-hidden="true"
              disablePictureInPicture
            />

            {/* =================================
                HABITAT LIFE — ANIMATIONS
            ================================= */}

            <svg
              className="habitat-life"
              viewBox="0 0 1920 1578"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <radialGradient id="cloud-vapor">
                  <stop
                    offset="0%"
                    stopColor="#ffffff"
                    stopOpacity="0.57"
                  />
                  <stop
                    offset="55%"
                    stopColor="#eff3ff"
                    stopOpacity="0.25"
                  />
                  <stop
                    offset="100%"
                    stopColor="#ffffff"
                    stopOpacity="0"
                  />
                </radialGradient>

                <radialGradient id="forest-soft">
                  <stop
                    offset="0%"
                    stopColor="#ffe5f2"
                    stopOpacity="0.40"
                  />
                  <stop
                    offset="65%"
                    stopColor="#ffbadb"
                    stopOpacity="0.12"
                  />
                  <stop
                    offset="100%"
                    stopColor="#ffcbe6"
                    stopOpacity="0"
                  />
                </radialGradient>

                <radialGradient id="glacier-soft">
                  <stop
                    offset="0%"
                    stopColor="#c8ffff"
                    stopOpacity="0.41"
                  />
                  <stop
                    offset="60%"
                    stopColor="#b0eaff"
                    stopOpacity="0.13"
                  />
                  <stop
                    offset="100%"
                    stopColor="#b0eaff"
                    stopOpacity="0"
                  />
                </radialGradient>

                <linearGradient
                  id="ice-flash"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop
                    offset="0%"
                    stopColor="#d5fbff"
                    stopOpacity="0"
                  />
                  <stop
                    offset="40%"
                    stopColor="#efffff"
                    stopOpacity="0.17"
                  />
                  <stop
                    offset="51%"
                    stopColor="#ffffff"
                    stopOpacity="0.9"
                  />
                  <stop
                    offset="62%"
                    stopColor="#c9faff"
                    stopOpacity="0.19"
                  />
                  <stop
                    offset="100%"
                    stopColor="#d5fbff"
                    stopOpacity="0"
                  />
                </linearGradient>

                <radialGradient id="soft-mask">
                  <stop
                    offset="0%"
                    stopColor="#ffffff"
                    stopOpacity="1"
                  />
                  <stop
                    offset="65%"
                    stopColor="#ffffff"
                    stopOpacity="0.65"
                  />
                  <stop
                    offset="100%"
                    stopColor="#ffffff"
                    stopOpacity="0"
                  />
                </radialGradient>

                <mask id="cloud-mask" maskUnits="userSpaceOnUse" maskContentUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1578">
                  <ellipse
                    cx="951"
                    cy="202"
                    rx="400"
                    ry="342"
                    fill="url(#soft-mask)"
                  />
                </mask>

                <mask id="forest-mask" maskUnits="userSpaceOnUse" maskContentUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1578">
                  <ellipse
                    cx="1224"
                    cy="857"
                    rx="325"
                    ry="590"
                    fill="url(#soft-mask)"
                  />
                </mask>

                <mask id="glacier-mask" maskUnits="userSpaceOnUse" maskContentUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1578">
                  <ellipse
                    cx="710"
                    cy="853"
                    rx="365"
                    ry="620"
                    fill="url(#soft-mask)"
                  />
                </mask>

                <filter
                  id="mist-blur"
                  x="-40%"
                  y="-40%"
                  width="180%"
                  height="180%"
                >
                  <feGaussianBlur stdDeviation="24" />
                </filter>

                <filter
                  id="light-halo"
                  x="-300%"
                  y="-300%"
                  width="700%"
                  height="700%"
                >
                  <feGaussianBlur stdDeviation="8" />
                </filter>
              </defs>

              {/* CLOUD */}
              <g className="cloud-life" mask="url(#cloud-mask)">

                  <ellipse
                    cx="900"
                    cy="115"
                    rx="350"
                    ry="118"
                    fill="url(#cloud-vapor)"
                    filter="url(#mist-blur)"
                    className="cloud-mist"
                  />

                  <ellipse
                    cx="1040"
                    cy="280"
                    rx="220"
                    ry="110"
                    fill="url(#cloud-vapor)"
                    filter="url(#mist-blur)"
                    className="cloud-mist cloud-mist-two"
                  />

                  <ellipse
                    cx="740"
                    cy="100"
                    rx="180"
                    ry="70"
                    fill="url(#cloud-vapor)"
                    filter="url(#mist-blur)"
                    className="cloud-mist cloud-mist-three"
                  />

                {CLOUD_STARS.map(([x, y, r], i) => (
                  <g
                    key={i}
                    transform={`translate(${x} ${y})`}
                  >
                    <circle
                      r={r * 5}
                      fill="#efffff"
                      opacity="0.5"
                      filter="url(#light-halo)"
                      className="cloud-twinkle"
                      style={{
                        animationDelay: `${i * -0.69}s`,
                      }}
                    />
                    <circle
                      r={r}
                      fill="#ffffff"
                      className="cloud-twinkle"
                      style={{
                        animationDelay: `${i * -0.69}s`,
                      }}
                    />
                  </g>
                ))}
              </g>

              {/* FOREST */}
              <g className="forest-life" mask="url(#forest-mask)">

                  <ellipse
                    cx="1300"
                    cy="870"
                    rx="350"
                    ry="460"
                    fill="url(#forest-soft)"
                    className="forest-breath"
                  />

                  <ellipse
                    cx="1180"
                    cy="1050"
                    rx="150"
                    ry="230"
                    fill="url(#forest-soft)"
                    className="forest-breath forest-breath-delay"
                  />

                  {FOREST_LIGHTS.map(([x, y, r], i) => (
                    <g
                      key={i}
                      transform={`translate(${x} ${y})`}
                    >
                      <circle
                        r={r * 4.3}
                        fill="#ffeac8"
                        filter="url(#light-halo)"
                        className="forest-mote-halo"
                        style={{
                          animationDelay: `${i * -0.53}s`,
                        }}
                      />
                      <circle
                        r={r}
                        fill={
                          i % 3 === 0
                            ? "#fff5c8"
                            : "#fff0f8"
                        }
                        className="forest-mote"
                        style={{
                          animationDelay: `${i * -0.53}s`,
                          animationDuration: `${
                            3.6 + (i % 4) * 0.75
                          }s`,
                        }}
                      />
                    </g>
                  ))}
              </g>

              {/* GLACIER */}
              <g className="glacier-life" mask="url(#glacier-mask)">

                  <ellipse
                    cx="690"
                    cy="895"
                    rx="255"
                    ry="430"
                    fill="url(#glacier-soft)"
                    className="glacier-breath"
                  />

                  <path
                    d="M465 806 C540 770 616 773 695 832 S811 928 865 890"
                    className="ice-ribbon"
                    stroke="url(#ice-flash)"
                  />

                  <path
                    d="M500 1012 C590 964 716 1040 822 1100 S913 1175 970 1135"
                    className="ice-ribbon ice-ribbon-delay"
                    stroke="url(#ice-flash)"
                  />

                  <path
                    d="M505 638 C583 590 644 598 708 630 S783 705 826 688"
                    className="ice-ribbon ice-ribbon-last"
                    stroke="url(#ice-flash)"
                  />

                  {ICE_STARS.map(([x, y, r], i) => (
                    <g
                      key={i}
                      transform={`translate(${x} ${y})`}
                      className="ice-star"
                      style={{
                        animationDelay: `${i * -0.71}s`,
                      }}
                    >
                      <circle
                        r={r * 4}
                        fill="#d0ffff"
                        opacity="0.4"
                        filter="url(#light-halo)"
                      />
                      <path
                        d={`M${-r * 2.5} 0 H${
                          r * 2.5
                        } M0 ${-r * 2.5} V${r * 2.5}`}
                        stroke="#e9ffff"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                      />
                    </g>
                  ))}
              </g>
            </svg>

            {/* =================================
                HABITAT CLICK AREAS
            ================================= */}

            <svg
              className="habitat-map"
              viewBox="0 0 1920 1578"
              preserveAspectRatio="none"
              aria-label="어쩜쩜 세 서식지"
            >
              {HABITATS.map((habitat) => (
                <g
                  key={habitat.id}
                  className="habitat-area"
                  onMouseEnter={() =>
                    setActiveHabitat(habitat.id)
                  }
                  onMouseLeave={() =>
                    setActiveHabitat(null)
                  }
                  onFocus={() =>
                    setActiveHabitat(habitat.id)
                  }
                  onBlur={() =>
                    setActiveHabitat(null)
                  }
                  onClick={() => selectHabitat(habitat.id)}
                  onKeyDown={(event) => {
                    if (
                      event.key === "Enter" ||
                      event.key === " "
                    ) {
                      event.preventDefault();
                      selectHabitat(habitat.id);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={`${habitat.label} 서식지 살펴보기`}
                >
                  <path
                    className="habitat-hit"
                    d={habitat.path}
                  />
                </g>
              ))}
            </svg>

            {/* HABITAT LABEL */}
            {activeHabitat && !selectedHabitat && (
              <div
                className={`habitat-label habitat-label-${activeHabitat}`}
              >
                <span>HABITAT</span>
                <strong>
                  {activeHabitat === "cloud" ? "HOOM" : activeHabitat === "forest" ? "ZIZI" : "WOOM"}
                </strong>
              </div>
            )}
          </div>

          {/* CENTRAL PORTAL MESSAGE */}
          <button
            type="button"
            className="center-click-area"
            onClick={() => setShowMessage(true)}
            aria-label="Open message"
          />

          {/* =================================
              HAMBURGER NAVIGATION
          ================================= */}

          <div className="world-menu" ref={menuRef}>
            <button
              type="button"
              className="world-menu-toggle"
              aria-label={
                showMenu
                  ? "Close navigation"
                  : "Open navigation"
              }
              aria-expanded={showMenu}
              aria-controls="world-menu-panel"
              onClick={() => {
                setShowMenu((value) => !value);
                if (showMenu) {
                  setShowPlay(false);
                  setShowShop(false);
                }
              }}
            >
              <span />
              <span />
              <span />
            </button>

            {showMenu && (
              <nav
                id="world-menu-panel"
                className="world-menu-panel"
                aria-label="Main navigation"
              >
                <p className="world-menu-caption">
                  UH.. / NAVIGATION
                </p>

                <button
                  type="button"
                  className="world-menu-link"
                  onClick={handleBackToLanding}
                >
                  MY ROOM
                </button>

                <button
                  type="button"
                  className="world-menu-link"
                  onClick={() => goToPage("/about")}
                >
                  OUR STORY
                </button>

                <button
                  type="button"
                  className="world-menu-link world-play-toggle"
                  onClick={() =>
                    setShowPlay((value) => !value)
                  }
                  aria-expanded={showPlay}
                  aria-controls="world-play-options"
                >
                  <span>PLAY</span>
                  <span className="world-play-mark">
                    {showPlay ? "−" : "+"}
                  </span>
                </button>

                {showPlay && (
                  <div
                    className="world-play-options"
                    id="world-play-options"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        goToPage("/game-hoom")
                      }
                    >
                      HOOM
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        goToPage("/game")
                      }
                    >
                      WOOM
                    </button>
                  </div>
                )}

                <button
                  type="button"
                  className="world-menu-link world-play-toggle"
                  onClick={() => setShowShop((value) => !value)}
                  aria-expanded={showShop}
                  aria-controls="world-shop-options"
                >
                  <span>THE SHOP</span>
                  <span className="world-play-mark">{showShop ? "−" : "+"}</span>
                </button>

                {showShop && (
                  <div className="world-play-options" id="world-shop-options">
                    <button type="button" onClick={() => goToPage("/shop/hoom")}>HOOM</button>
                    <button type="button" onClick={() => goToPage("/shop/zizi")}>ZIZI</button>
                    <button type="button" onClick={() => goToPage("/shop/woom")}>WOOM</button>
                  </div>
                )}

                <p className="world-menu-footer">
                  A WORLD TO BE YOURSELF.
                </p>
              </nav>
            )}
          </div>
        </main>
      )}

      {/* =====================================
          HABITAT CAMERA TRAVEL
          Click on any habitat: zoom in, then go to its SHOP page.
          MY ROOM / THE SHOP / games / radio / TV stay unchanged.
      ===================================== */}
      {travelHabitat && travelFrame && (
        <div
          className={`habitat-travel ${travelHabitat === "cloud" ? "is-hoom" : travelHabitat === "forest" ? "is-zizi" : "is-woom"} ${travelZoomed ? "is-moving" : ""}`}
          role="dialog"
          aria-modal="true"
          aria-label={`Entering ${HABITAT_CAMERA[travelHabitat].name}`}
        >
          {/* V19: The live .world-video remains mounted inside .world-art.
              It is positioned fixed and enlarged above the page (z-index 116).
              This overlay (z-index 117) only adds fog/light/destination art. */}
          <div className="habitat-travel-vignette" aria-hidden="true" />
          {travelHabitat === "cloud" && (
            <div className={`hoom-passage ${travelZoomed ? "is-moving" : ""}`} aria-hidden="true">
              {/* The final scene is revealed THROUGH the fog, not by enlarging the pixels. */}
              <img className="hoom-passage-scene" src="/hoom.webp" alt="" />
              <div className="hoom-passage-light" />
              <div className="hoom-passage-mist mist-back" />
              <div className="hoom-passage-mist mist-center" />
              <div className="hoom-passage-mist mist-front" />
            </div>
          )}
          {travelHabitat !== "cloud" && (
            <div
              className={`elemental-passage ${travelHabitat === "forest" ? "elemental-zizi" : "elemental-woom"} ${travelZoomed ? "is-moving" : ""}`}
              aria-hidden="true"
            >
              <img
                className="elemental-passage-scene"
                src={travelHabitat === "forest" ? "/zizi.webp" : "/woom.webp"}
                alt=""
              />
              <div className="elemental-passage-glow" />
              <div className="elemental-passage-haze haze-far" />
              <div className="elemental-passage-haze haze-near" />
              <div className="elemental-passage-sparks">
                {Array.from({ length: 15 }, (_, index) => (
                  <i
                    key={index}
                    style={{
                      left: `${9 + ((index * 41) % 81)}%`,
                      top: `${10 + ((index * 29) % 77)}%`,
                      animationDelay: `${(index % 6) * 0.17}s`,
                      width: `${2 + (index % 3)}px`,
                      height: `${2 + (index % 3)}px`,
                    }}
                  />
                ))}
              </div>
            </div>
          )}
          <div className={`habitat-travel-name ${travelZoomed ? "is-visible" : ""}`}>
            <span>ENTERING</span>
            <strong>{HABITAT_CAMERA[travelHabitat].name}</strong>
          </div>
        </div>
      )}

      {/* =====================================
          HABITAT PREVIEW
      ===================================== */}

      {selectedHabitat && (
        <div
          className="habitat-preview-backdrop"
          onClick={() => setSelectedHabitat(null)}
        >
          <section
            className="habitat-preview"
            role="dialog"
            aria-modal="true"
            aria-label="서식지 안내"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="habitat-preview-close"
              onClick={() => setSelectedHabitat(null)}
              aria-label="닫기"
            >
              ×
            </button>

            <span>UH.. / HABITAT</span>

            <h2>
              {selectedHabitat.toUpperCase()}
            </h2>

            <p>
              이곳으로 들어가는 길은 다음 단계에서 연결할게.
            </p>
          </section>
        </div>
      )}

      {/* =====================================
          MESSAGE
      ===================================== */}

      {showMessage && (
        <div
          className="message-overlay"
          onClick={() => setShowMessage(false)}
        >
          <img
            src="/message1.png"
            alt="message"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      {/* =====================================
          UH.. RADIO PLAYER
      ===================================== */}

      {/* Popups remain in the DOM for media preloading, but inline display:none prevents first-paint flashes before CSS loads. */}
      <div
        className={`radio-overlay ${showRadio ? "" : "is-idle"}`}
        style={{ display: showRadio && !opened ? undefined : "none" }}
        aria-hidden={!showRadio || opened}
        inert={!showRadio}
        onClick={() => setShowRadio(false)}
      >
          <section
            className="radio-window"
            role="dialog"
            aria-modal="true"
            aria-labelledby="uh-fm-title"
            onClick={(event) => event.stopPropagation()}
          >
            <header className="radio-titlebar">
              <div className="radio-titlebar-brand">
                <span className="radio-titlebar-indicator" aria-hidden="true" />
                <span id="uh-fm-title">UH.. FM</span>
                <span className="radio-titlebar-file">/ PERSONAL RADIO · 001</span>
              </div>
              <button
                type="button"
                className="radio-close"
                onClick={() => setShowRadio(false)}
                aria-label="Close radio"
              >
                ×
              </button>
            </header>

            <div className="radio-editorial-strip" aria-hidden="true">
              <span>A LITTLE SOUND FOR YOU</span>
              <span>AN INTERNET ROOM / EST. 2026</span>
            </div>

            <div className="radio-body">
              <div className="radio-left">
                <div className="radio-hero-topline">
                  <span>THE MONTHLY DISC</span>
                  <span>VOL. 001</span>
                </div>

                <div className="radio-cd-stage">
                  {/* A second, deliberately overlapping old desktop window houses the disc. */}
                  <div className="radio-disc-window" aria-hidden="true">
                    <div className="radio-disc-window-bar">
                      <span><span className="radio-disc-window-icon">◈</span> CD_PLAYER.EXE</span>
                      <span className="radio-disc-window-buttons">_ □ ×</span>
                    </div>
                    <div className="radio-disc-surface">
                      <div className={`radio-disc ${isPlaying ? "is-playing" : ""}`}>
                        <div className="radio-disc-groove" />
                        <div className="radio-disc-center" />
                      </div>
                    </div>
                  </div>
                  <div className="radio-sleeve" aria-hidden="true">
                    <div className="radio-sleeve-band">UH.. / ARCHIVE NO. 001</div>
                    <div className="radio-sleeve-graphic">
                      <span className="radio-graphic-sun" />
                      <span className="radio-graphic-horizon" />
                      <span className="radio-graphic-mini-star">✳</span>
                    </div>
                    <div className="radio-sleeve-name">A ROOM<br />OF MY OWN</div>
                    <div className="radio-sleeve-footer">SOUND FOR SLOW AFTERNOONS · UH.. FM</div>
                  </div>
                  <div className="radio-stage-stamp" aria-hidden="true">STEREO<br />33⅓ RPM</div>
                </div>

                <div className="radio-now">
                  <div className="radio-kicker">
                    <span className={`radio-playing-light ${isPlaying ? "on" : ""}`} />
                    {isPlaying ? "ON AIR" : "NOW SELECTED"} — {String(trackIndex + 1).padStart(2, "0")} / 03
                  </div>
                  <strong>{PLAYLIST[trackIndex].title}</strong>
                  <span>{PLAYLIST[trackIndex].artist}</span>
                </div>
                <div className="radio-progress">
                  <input
                    type="range"
                    min={0}
                    max={duration || 1}
                    step={0.1}
                    value={Math.min(currentTime, duration || 1)}
                    onChange={(event) => handleSeek(Number(event.target.value))}
                    aria-label="Seek audio"
                  />
                  <div className="radio-times">
                    <span>{formatTime(currentTime)}</span>
                    <span>{formatTime(duration)}</span>
                  </div>
                </div>
                <div className="radio-controls">
                  <button type="button" onClick={() => skipTrack(-1)} aria-label="Previous track">◀◀</button>
                  <button
                    type="button"
                    className="radio-play"
                    onClick={togglePlay}
                    aria-label={isPlaying ? "Pause" : "Play"}
                  >
                    {isPlaying ? "Ⅱ  PAUSE" : "▶  PLAY"}
                  </button>
                  <button type="button" onClick={() => skipTrack(1)} aria-label="Next track">▶▶</button>
                </div>
                <div className="radio-volume">
                  <span>VOL</span>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.01}
                    value={volume}
                    onChange={(event) => handleVolume(Number(event.target.value))}
                    aria-label="Volume"
                  />
                  <span>{Math.round(volume * 100)}%</span>
                </div>
              </div>

              <div className="radio-right">
                <div className="radio-right-heading">
                  <span>UH.. RADIO PRESENTS</span>
                  <h2>Good things<br /><em>take time.</em></h2>
                  <p>Three little songs to keep you company.</p>
                </div>
                <div className="radio-list-heading">
                  <span>THIS MONTH&apos;S SELECTION</span>
                  <span>03 TRACKS</span>
                </div>
                <div className="radio-track-list">
                  {PLAYLIST.map((track, index) => (
                    <button
                      type="button"
                      key={track.file}
                      className={`radio-track ${index === trackIndex ? "active" : ""}`}
                      aria-current={index === trackIndex ? "true" : undefined}
                      onClick={() => void playTrack(index)}
                    >
                      <span className="radio-track-number">{String(index + 1).padStart(2, "0")}</span>
                      <span className="radio-track-info">
                        <strong>{track.title}</strong>
                        <small>{track.artist}</small>
                      </span>
                      <span className="radio-track-icon">{index === trackIndex && isPlaying ? "Ⅱ" : "↗"}</span>
                    </button>
                  ))}
                </div>
                <div className="radio-message">
                  <span>✳  A NOTE FROM THE ROOM</span>
                  <p>Somewhere to be, without having to be anything.</p>
                </div>
                {audioError && <p className="radio-error" role="alert">{audioError}</p>}
                <div className="radio-right-bottom">
                  <span>UH.. WORLD / COLLECTION 001</span>
                  <span>♥ MADE FOR QUIET MOMENTS</span>
                </div>
              </div>
            </div>
          </section>
        </div>


      {/* =====================================
          UH.. TV — PRIVATE SCREENING
          Same grayscale desktop language as UH.. FM.
          Original three film recommendations and posters are unchanged.
      ===================================== */}

      {/* Mounted from the start: first click reveals an already-warmed media window. */}
      <div
        className={`tv-overlay ${showTV ? "" : "is-idle"}`}
        style={{ display: showTV && !opened ? undefined : "none" }}
        aria-hidden={!showTV || opened}
        inert={!showTV}
        onClick={() => setShowTV(false)}
      >
          <section
            className="tv-window"
            role="dialog"
            aria-modal="true"
            aria-labelledby="uh-tv-title"
            onClick={(event) => event.stopPropagation()}
          >
            <header className="tv-titlebar">
              <div className="tv-titlebar-brand">
                <span className="tv-titlebar-indicator" aria-hidden="true" />
                <span id="uh-tv-title">UH.. TV</span>
                <span className="tv-titlebar-file">/ FILM_ARCHIVE.EXE · 001</span>
              </div>
              <button
                type="button"
                className="tv-close"
                onClick={() => setShowTV(false)}
                aria-label="Close TV"
              >
                ×
              </button>
            </header>

            <div className="tv-editorial-strip">
              <span>CHANNEL 001 / FILMS FOR THE HEART</span>
              <span>AN INTERNET ROOM · EST. 2026</span>
            </div>

            <div className="tv-content">
              <div className="tv-intro">
                <div>
                  <span className="tv-eyebrow">UH.. WORLD PRESENTS / THE PRIVATE SCREENING</span>
                  <h2>Stay for <em>a while.</em></h2>
                  <p>오늘 밤, 잠깐 쉬어가도 괜찮아.</p>
                </div>
                <div className="tv-intro-counter" aria-label="3 movie recommendations">
                  <span>TONIGHT&apos;S COMFORT FILMS</span>
                  <strong>03 <small>/ PICKS</small></strong>
                </div>
              </div>

              <div className="tv-movie-browser">
                {/* One featured film on the left, two smaller archive cards on the right. */}
                <article className="tv-feature">
                  <div className="tv-panel-title">
                    <span>NOW ON SCREEN</span>
                    <span>FILM 01 / 03</span>
                  </div>
                  <div className="tv-feature-body">
                    <div className="tv-feature-poster-shell">
                      <div className="tv-poster-filebar">
                        <span>POSTER_01.JPG</span><span>□ ×</span>
                      </div>
                      <div className="tv-feature-poster">
                        <img
                          src={MOVIES[0].poster}
                          alt={`${MOVIES[0].korean} 영화 포스터`}
                          loading="eager"
                          decoding="async"
                        />
                      </div>
                    </div>
                    <div className="tv-feature-details">
                      <span className="tv-film-index">01 / FEATURE FILM</span>
                      <h3>{MOVIES[0].title}</h3>
                      <span className="tv-film-meta">{MOVIES[0].korean} · {MOVIES[0].year}</span>
                      <div className="tv-film-divider" />
                      <span className="tv-note-label">A NOTE FROM THE ROOM</span>
                      <p>{MOVIES[0].note}</p>
                      <span className="tv-film-signature">UH.. FILM COLLECTION / 001</span>
                    </div>
                  </div>
                </article>

                <div className="tv-side-films">
                  <div className="tv-panel-title">
                    <span>ALSO IN THE ARCHIVE</span>
                    <span>02 FILMS</span>
                  </div>
                  {MOVIES.slice(1).map((movie, index) => (
                    <article className="tv-mini-film" key={movie.title}>
                      <div className="tv-mini-poster-shell">
                        <span className="tv-mini-poster-index">0{index + 2}</span>
                        <img
                          src={movie.poster}
                          alt={`${movie.korean} 영화 포스터`}
                          loading="eager"
                          decoding="async"
                        />
                      </div>
                      <div className="tv-mini-details">
                        <span className="tv-film-index">0{index + 2} / 03 · {movie.year}</span>
                        <h3>{movie.title}</h3>
                        <span className="tv-film-meta">{movie.korean}</span>
                        <div className="tv-film-divider" />
                        <p>{movie.note}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>

              <div className="tv-footerbar">
                <span>CURATED WITH LOVE, UH..</span>
                <span><span className="tv-status-dot" aria-hidden="true" /> UH.. BROADCASTING SYSTEM / STANDBY</span>
              </div>
            </div>
          </section>
        </div>


      {/* =====================================
          UH.. BOOKS — THE LITTLE LIBRARY / GRAYSCALE ARCHIVE
          Same old-desktop language as UH.. FM and UH.. TV.
          The five original titles, their text and links are untouched.
      ===================================== */}

      {/* Mounted from the start: first click reveals an already-warmed media window. */}
      <div
        className={`books-overlay ${showBooks ? "" : "is-idle"}`}
        style={{ display: showBooks && !opened ? undefined : "none" }}
        aria-hidden={!showBooks || opened}
        inert={!showBooks}
        onClick={() => setShowBooks(false)}
      >
          <section
            className="books-window"
            role="dialog"
            aria-modal="true"
            aria-labelledby="uh-books-title"
            onClick={(e) => e.stopPropagation()}
          >
            <header className="books-titlebar">
              <div className="books-titlebar-brand">
                <span className="books-titlebar-indicator" aria-hidden="true" />
                <span id="uh-books-title">UH.. BOOKS</span>
                <span className="books-titlebar-file">/ LITTLE_LIBRARY.EXE · 001</span>
              </div>
              <button
                type="button"
                className="books-close"
                onClick={() => setShowBooks(false)}
                aria-label="Close books"
              >×</button>
            </header>

            <div className="books-editorial-strip">
              <span>RECOMMENDED READING / YOUR PERSONAL SHELF</span>
              <span>AN INTERNET ROOM · EST. 2026</span>
            </div>

            <div className="books-content">
              <div className="books-intro">
                <div>
                  <span className="books-eyebrow">UH.. WORLD PRESENTS / FIVE LITTLE STORIES</span>
                  <h2>A little <em>library.</em></h2>
                  <p>어쩌다 손이 가는 책 다섯 권.</p>
                </div>
                <div className="books-intro-counter">
                  <span>THE ROOM&apos;S COLLECTION</span>
                  <strong>05 <small>/ BOOKS</small></strong>
                </div>
              </div>

              <div className="books-feature" key={bookIndex}>
                <div className="books-display-window">
                  <div className="books-display-window-bar">
                    <span>BOOK_COVER_0{bookIndex + 1}.IMG</span>
                    <span>□ ×</span>
                  </div>
                  <div className="books-display">
                    <div className="books-cover-shadow" />
                    <div className="books-cover books-cover-real">
                      <img
                        className="books-cover-photo"
                        src={BOOKS[bookIndex].cover}
                        alt={`${BOOKS[bookIndex].title} 실제 출간 표지`}
                        loading="eager"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={(event) => {
                          const image = event.currentTarget;
                          // If a book-cover host denies a direct image request,
                          // try a second verified bookstore / publisher source.
                          if (image.dataset.fallback !== "1") {
                            image.dataset.fallback = "1";
                            image.src = BOOKS[bookIndex].coverBackup;
                          } else {
                            image.style.opacity = "0";
                          }
                        }}
                      />
                    </div>
                    <p className="books-cover-caption">ORIGINAL BOOK COVER / 출간된 책의 실제 표지</p>
                  </div>
                </div>

                <div className="books-info">
                  <div className="books-info-topline">
                    <span>BOOK FILE 0{bookIndex + 1} / 0{BOOKS.length}</span>
                    <span>{BOOKS[bookIndex].mood}</span>
                  </div>
                  <span className="books-detail-label">NOW READING / SELECTED 0{bookIndex + 1}</span>
                  <h3>{BOOKS[bookIndex].title}</h3>
                  <p className="books-author">{BOOKS[bookIndex].author} / {BOOKS[bookIndex].english}</p>
                  <div className="books-rule" />
                  <span className="books-detail-label">A NOTE FROM THE ROOM</span>
                  <p className="books-why">“{BOOKS[bookIndex].line}”</p>
                  <p className="books-description">{BOOKS[bookIndex].about}</p>
                  <a
                    href={BOOKS[bookIndex].url}
                    className="books-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >책 자세히 보기 <span aria-hidden="true">↗</span></a>
                  <div className="books-info-bottom">UH.. WORLD / THE LITTLE LIBRARY</div>
                </div>
              </div>

              <footer className="books-footer">
                <div className="books-dots" aria-label="Select a book">
                  {BOOKS.map((book, i) => (
                    <button
                      key={book.title}
                      type="button"
                      className={bookIndex === i ? "books-dot active" : "books-dot"}
                      aria-label={`View ${book.title}`}
                      aria-pressed={bookIndex === i}
                      onClick={() => setBookIndex(i)}
                    >{String(i + 1).padStart(2, "0")}</button>
                  ))}
                </div>
                <div className="books-nav">
                  <button type="button"
                    onClick={() => setBookIndex(i => (i - 1 + BOOKS.length) % BOOKS.length)}
                    aria-label="Previous book">←</button>
                  <span>{String(bookIndex + 1).padStart(2, "0")} / {String(BOOKS.length).padStart(2, "0")}</span>
                  <button type="button"
                    onClick={() => setBookIndex(i => (i + 1) % BOOKS.length)}
                    aria-label="Next book">→</button>
                </div>
              </footer>
            </div>
          </section>
        </div>


      {/* =====================================
          UH.. PLANTS — LITTLE GREENHOUSE
          A fourth MY ROOM popup, visually paired with RADIO / TV / BOOKS.
          It stays mounted to reduce first-open layout/font work.
      ===================================== */}
      <div
        className={`plants-overlay ${showPlants ? "" : "is-idle"}`}
        style={{ display: showPlants && !opened ? undefined : "none" }}
        aria-hidden={!showPlants || opened}
        inert={!showPlants}
        onClick={() => setShowPlants(false)}
      >
        <section
          className="plants-window"
          role="dialog"
          aria-modal="true"
          aria-labelledby="uh-plants-title"
          onClick={(event) => event.stopPropagation()}
        >
          <header className="plants-titlebar">
            <div className="plants-titlebar-brand">
              <span className="plants-titlebar-indicator" aria-hidden="true" />
              <span id="uh-plants-title">UH.. PLANTS</span>
              <span className="plants-titlebar-file">/ LITTLE_GREENHOUSE.EXE</span>
            </div>
            <button type="button" className="plants-close" onClick={() => setShowPlants(false)} aria-label="Close plants">×</button>
          </header>

          <div className="plants-editorial-strip">
            <span>THE ROOM&apos;S LITTLE GREENHOUSE</span>
            <span>BOTANICAL ARCHIVE / 001–003</span>
          </div>

          <div className="plants-content">
            <div className="plants-intro">
              <div>
                <span className="plants-eyebrow">A LITTLE THING TO GROW / VOL. 001</span>
                <h2>Some things <em>grow slowly.</em></h2>
                <p>Three little green friends, each with a different way of growing.</p>
              </div>
              <div className="plants-intro-stamp" aria-hidden="true">
                <span>UH.. GREENHOUSE</span>
                <strong>03</strong>
                <span>FRIENDS INSIDE</span>
              </div>
            </div>

            <div className="plants-feature">
              <div className="plants-photo-window">
                <div className="plants-photo-window-bar">
                  <span>PLANT_SCAN_00{plantIndex + 1}.IMG</span>
                  <span>□ ×</span>
                </div>
                <div className="plants-photo-stage">
                  <img
                    key={PLANTS[plantIndex].id}
                    src={PLANTS[plantIndex].photo}
                    alt={PLANTS[plantIndex].photoAlt}
                    loading="eager"
                    decoding="async"
                  />
                  <div className="plants-photo-scan" aria-hidden="true" />
                  <span className="plants-photo-counter">FIG. 0{plantIndex + 1} / 0{PLANTS.length}</span>
                </div>
                <div className="plants-photo-credit">
                  <span>BOTANICAL REFERENCE</span>
                  <a href={PLANTS[plantIndex].creditUrl} target="_blank" rel="noopener noreferrer">
                    PHOTO: {PLANTS[plantIndex].photographer} / {PLANTS[plantIndex].license} ↗
                  </a>
                </div>
              </div>

              <div className="plants-detail">
                <div className="plants-detail-topline">
                  <span>PLANT FILE 0{plantIndex + 1} / 0{PLANTS.length}</span>
                  <span>{PLANTS[plantIndex].nickname}</span>
                </div>
                <h3>{PLANTS[plantIndex].english}<span> / {PLANTS[plantIndex].name}</span></h3>
                <p className="plants-latin">{PLANTS[plantIndex].latin}</p>
                <div className="plants-rule" />
                <div className="plants-meaning">
                  <span>FLOWER MEANING / 꽃말</span>
                  <strong>{PLANTS[plantIndex].meaning}</strong>
                  <small>{PLANTS[plantIndex].meaningEn}</small>
                </div>
                <div className="plants-quote">
                  <span>✳ A NOTE FROM THE ROOM</span>
                  <strong>“{PLANTS[plantIndex].line}”</strong>
                  <p>{PLANTS[plantIndex].note}</p>
                </div>
                <div className="plants-care-heading">HOW TO TAKE CARE OF YOUR FRIEND</div>
                <div className="plants-care-grid">
                  <div><span>LIGHT</span><strong>{PLANTS[plantIndex].light}</strong></div>
                  <div><span>WATER</span><strong>{PLANTS[plantIndex].water}</strong></div>
                  <div><span>DIFFICULTY</span><strong>{PLANTS[plantIndex].difficulty}</strong></div>
                </div>
                <p className="plants-care-tip">TIP / {PLANTS[plantIndex].tip}</p>
              </div>
            </div>

            <div className="plants-chooser-heading">
              <span>FIND YOUR LITTLE FRIEND</span>
              <span>SELECT A PLANT ↘</span>
            </div>
            <div className="plants-chooser" role="group" aria-label="Select a plant">
              {PLANTS.map((plant, index) => (
                <button
                  key={plant.id}
                  type="button"
                  className={`plants-choice ${plantIndex === index ? "active" : ""}`}
                  aria-pressed={plantIndex === index}
                  onClick={() => setPlantIndex(index)}
                >
                  <span className="plants-choice-number">0{index + 1}</span>
                  <span className="plants-choice-label"><strong>{plant.english}</strong><small>{plant.name}</small></span>
                  <span className="plants-choice-mark" aria-hidden="true">{plantIndex === index ? "●" : "○"}</span>
                </button>
              ))}
            </div>

            <div className="plants-footer">
              <div className="plants-footer-message">
                <strong>You don&apos;t have to bloom every day.</strong>
                <span>꽃말은 지역·자료에 따라 다르게 전해질 수 있어요.</span>
              </div>
              <div className="plants-nav">
                <button type="button" aria-label="Previous plant" onClick={() => setPlantIndex(i => (i - 1 + PLANTS.length) % PLANTS.length)}>←</button>
                <span>{String(plantIndex + 1).padStart(2, "0")} / {String(PLANTS.length).padStart(2, "0")}</span>
                <button type="button" aria-label="Next plant" onClick={() => setPlantIndex(i => (i + 1) % PLANTS.length)}>→</button>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* =====================================
          GLOBAL STYLES
      ===================================== */}

      <style jsx global>{`
        html,
        body {
          margin: 0;
          padding: 0;
          width: 100%;
          min-height: 100%;
        }

        button {
          appearance: none;
          border: 0;
          padding: 0;
          background: transparent;
        }

        /* LANDING */
        .landing-wrap {
          position: fixed;
          inset: 0;
          width: 100%;
          height: 100vh;
          height: 100dvh;
          background: black;
          overflow: hidden;
          z-index: 1;
        }

        .landing-base,
        .landing-glow {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
        }

        .landing-base {
          background-image: url("/landing.webp");
          z-index: 1;
        }

        .landing-glow {
          background-image: url("/landing2.webp");
          z-index: 2;
          animation: breathe 3.8s ease-in-out infinite;
          pointer-events: none;
        }

        .landing-hotspots {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          z-index: 11;
          pointer-events: none;
        }

        .interactive-hotspot {
          pointer-events: all;
          cursor: url("/radio-cursor.png") 13 2, pointer;
          /* Avoid the browser's square SVG focus/tap flash on mouse click. */
          outline: none;
          -webkit-tap-highlight-color: transparent;
        }
        /* Keyboard users still get the existing soft aura via :focus-within. */
        .interactive-hotspot:focus,
        .interactive-hotspot:active {
          outline: none;
        }

        /* MY ROOM — soft light from the objects; never draw a rectangular outline. */
        .room-hover-aura {
          opacity: 0;
          pointer-events: none;
          mix-blend-mode: screen;
          transition: opacity 420ms ease-in-out;
        }

        .room-hover-target:hover .room-hover-aura,
        .room-hover-target:focus-within .room-hover-aura {
          opacity: 0.85;
        }

        /* PLANTS — no rectangle, no floating badge, just a tiny living shimmer
           on the two actual pots on the windowsill. */
        .room-plants-target .room-hover-aura {
          opacity: 0;
          transition: opacity 380ms ease-in-out;
        }
        .room-plants-target:hover .room-hover-aura,
        .room-plants-target:focus-within .room-hover-aura {
          opacity: .95;
        }
        .room-plants-sparkles {
          opacity: 0;
          transition: opacity 250ms ease-in-out;
          mix-blend-mode: screen;
        }
        .room-plants-target:hover .room-plants-sparkles,
        .room-plants-target:focus-within .room-plants-sparkles {
          opacity: 1;
        }
        .plants-sparkle {
          fill: #f2ffe1;
          stroke: #f2ffe1;
          stroke-width: 1.8;
          stroke-linecap: round;
          filter: drop-shadow(0 0 4px rgba(233,255,196,.9));
          transform-box: fill-box;
          transform-origin: center;
          animation: roomPlantSparkle 2.5s ease-in-out infinite;
        }
        .plants-sparkle-two { animation-delay: -.8s; }
        .plants-sparkle-three { animation-delay: -1.65s; }
        .plants-sparkle-four { animation-delay: -.42s; stroke-width: 0; }
        @keyframes roomPlantSparkle {
          0%, 100% { opacity: .25; transform: scale(.75); }
          48% { opacity: 1; transform: scale(1.13); }
        }

        @media (prefers-reduced-motion: reduce) {
          .room-hover-aura, .room-plants-sparkles {
            transition: none;
          }
          .plants-sparkle { animation: none; }
        }

        .click-area {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 200px;
          height: 200px;
          transform: translate(-50%, -50%);
          border-radius: 50%;
          cursor: url("/radio-cursor.png") 13 2, pointer;
          z-index: 10;
          touch-action: manipulation;
        }

        .portal {
          position: fixed;
          inset: 0;
          width: 100%;
          height: 100vh;
          height: 100dvh;
          overflow: hidden;
          clip-path: circle(0% at 50% 70%);
          visibility: hidden;
          pointer-events: none;
          z-index: 30;
        }
        .portal--expanding {
          visibility: visible;
          animation: open 3s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }
        .portal-main {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          background-image: url("/main.webp");
          background-size: cover;
          background-position: center top;
          background-repeat: no-repeat;
        }
        .portal-world-video {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
          object-position: center top;
          pointer-events: none;
          transition: none;
        }
        .click-area-loading { cursor: progress; }

        /* MAIN */
        .main {
          position: relative;
          width: 100%;
          min-height: 100vh;
          background: black;
        }

        .main img {
          display: block;
          width: 100%;
          height: auto;
        }

        /* HABITAT WORLD */
        .world-art {
          position: relative;
          width: 100%;
          line-height: 0;
        }

        /* Exact same frame as /main.webp; silent 8-second video overlays it. */
        .world-video {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          display: block;
          object-fit: fill;
          pointer-events: none;
          z-index: 1;
        }

        /* V19: Zoom the actual already-playing movie, not a stale still.
           Fixed positioning prevents layout shifts; original image is used
           ONLY for layout and hit-area geometry. No extra video decoder. */
        .world-video.is-traveling {
          position: fixed;
          inset: auto;
          z-index: 116;
          transform-origin: 0 0;
          will-change: transform, filter;
          transition: transform 3550ms cubic-bezier(.18, .62, .31, 1), filter 2450ms ease;
        }
        .world-video.is-traveling.is-hoom {
          transition: transform 3600ms cubic-bezier(.18, .62, .31, 1), filter 2800ms ease;
        }
        .world-video.is-traveling.is-hoom.is-moving {
          filter: blur(2px) saturate(1.12);
        }
        .world-video.is-traveling.is-zizi.is-moving {
          filter: blur(2px) saturate(1.13);
        }
        .world-video.is-traveling.is-woom.is-moving {
          filter: blur(2px) saturate(1.05);
        }

        .habitat-life,
        .habitat-map {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
        }

        .habitat-life {
          z-index: 13;
          pointer-events: none;
          overflow: visible;
          isolation: isolate;
        }

        .habitat-map {
          z-index: 15;
          overflow: visible;
        }

        .habitat-area {
          cursor: url("/radio-cursor.png") 13 2, pointer;
          outline: none;
        }

        .habitat-hit {
          fill: transparent;
          pointer-events: all;
        }

        /* HABITAT VISUAL EFFECTS */
        .cloud-life,
        .forest-life,
        .glacier-life {
          opacity: 0.13;
          transition: opacity 650ms ease;
          mix-blend-mode: screen;
        }

        .world-art[data-active="cloud"] .cloud-life,
        .world-art[data-active="forest"] .forest-life,
        .world-art[data-active="glacier"] .glacier-life {
          opacity: 1;
        }

        /* CLOUD */
        .cloud-mist {
          opacity: 0.25;
          transform-box: fill-box;
          transform-origin: center;
          animation: cloudDrift 8s ease-in-out infinite alternate;
        }

        .cloud-mist-two {
          animation-duration: 10s;
          animation-delay: -4s;
        }

        .cloud-mist-three {
          animation-duration: 7s;
          animation-delay: -2s;
        }

        .world-art[data-active="cloud"] .cloud-mist {
          opacity: 0.9;
        }

        .cloud-twinkle {
          transform-box: fill-box;
          transform-origin: center;
          animation: cloudTwinkle 3.8s ease-in-out infinite;
        }

        /* FOREST */
        .forest-breath {
          opacity: 0.35;
          transform-box: fill-box;
          transform-origin: center;
          animation: forestBreath 5.6s ease-in-out infinite alternate;
        }

        .forest-breath-delay {
          animation-delay: -2.9s;
        }

        .forest-mote,
        .forest-mote-halo {
          transform-box: fill-box;
          transform-origin: center;
          animation: forestFloat 4.8s ease-in-out infinite;
        }

        .forest-mote-halo {
          opacity: 0.9;
        }

        /* GLACIER */
        .glacier-breath {
          animation: forestBreath 6s ease-in-out infinite alternate;
        }

        .ice-ribbon {
          stroke-width: 7;
          stroke-linecap: round;
          stroke-dasharray: 70 650;
          stroke-dashoffset: 720;
          fill: none;
          filter: blur(2px);
          opacity: 0.9;
          animation: iceSweep 5.6s linear infinite;
        }

        .ice-ribbon-delay {
          animation-delay: -2.4s;
        }

        .ice-ribbon-last {
          animation-delay: -4s;
        }

        .ice-star {
          transform-box: fill-box;
          transform-origin: center;
          animation: cloudTwinkle 4.1s ease-in-out infinite;
        }

        /* HABITAT LABEL */
        .habitat-label {
          position: absolute;
          z-index: 18;
          pointer-events: none;
          padding: 7px 3px;
          color: #fff;
          background: transparent;
          text-shadow:
            0 2px 12px #151326,
            0 1px 5px #151326;
          font-family: Arial, sans-serif;
          letter-spacing: 0.1em;
          display: flex;
          flex-direction: column;
          gap: 5px;
          line-height: 1.2;
          animation: habitatLabelIn 420ms ease-out;
        }

        .habitat-label span {
          color: #bbb7d5;
          font-size: 8px;
        }

        .habitat-label strong {
          font-weight: 400;
          font-size: 13px;
        }

        .habitat-label-cloud {
          left: 60%;
          top: 18%;
        }

        .habitat-label-forest {
          left: 75%;
          top: 49%;
        }

        .habitat-label-glacier {
          left: 27%;
          top: 49%;
        }

        .habitat-area:focus-visible .habitat-hit {
          stroke: rgba(255,255,255,0.65);
          stroke-width: 3px;
        }

        /* THREE HABITATS — CINEMATIC CAMERA APPROACH */
        .habitat-travel {
          position: fixed;
          inset: 0;
          z-index: 117;
          /* Keep transparent: live movie zooms immediately underneath. */
          background: transparent;
          overflow: hidden;
          isolation: isolate;
        }

        .habitat-travel-vignette {
          position: absolute;
          inset: 0;
          pointer-events: none;
          background: radial-gradient(circle at center, transparent 26%, rgba(15, 8, 42, .60) 100%);
          opacity: .12;
          animation: habitatVignette 1550ms ease forwards;
        }

        .habitat-travel-name {
          position: absolute;
          left: 50%;
          bottom: 10%;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 9px;
          transform: translate(-50%, 15px);
          opacity: 0;
          transition: opacity 700ms ease 460ms, transform 700ms ease 460ms;
          pointer-events: none;
          font-family: Arial, sans-serif;
          color: white;
          text-shadow: 0 2px 28px #100c27;
        }

        .habitat-travel-name.is-visible {
          opacity: 1;
          transform: translate(-50%, 0);
        }

        .habitat-travel-name span {
          font-size: 9px;
          letter-spacing: .25em;
        }

        .habitat-travel-name strong {
          font-size: clamp(30px, 6vw, 65px);
          font-weight: 400;
          letter-spacing: .15em;
        }

        @keyframes habitatVignette {
          from { opacity: .12; }
          to { opacity: .68; }
        }

        /* =====================================================
           HOOM ONLY — 3.9s atmospheric camera passage.
           No new assets. ZIZI / WOOM still use their existing animation.
           1) slow move  2) fog occlusion  3) detailed scene revelation
        ===================================================== */
        .habitat-travel.is-hoom .habitat-travel-vignette,
        .habitat-travel.is-hoom .habitat-travel-name {
          display: none;
        }

        .hoom-passage {
          position: absolute;
          inset: 0;
          overflow: hidden;
          z-index: 2;
          pointer-events: none;
          isolation: isolate;
        }

        .hoom-passage-scene {
          position: absolute;
          inset: -3%;
          width: 106%;
          height: 106%;
          display: block;
          object-fit: cover;
          opacity: 0;
          transform: scale(1.01) translate3d(0, 0, 0);
          filter: blur(5px) saturate(1.08);
          will-change: opacity, transform;
        }

        .hoom-passage.is-moving .hoom-passage-scene {
          animation: hoomSceneEmerge 3900ms ease-in-out both;
        }

        .hoom-passage-light {
          position: absolute;
          inset: -20%;
          z-index: 2;
          background: radial-gradient(ellipse 56% 53% at 51% 61%,
            rgba(246,239,255,.80) 0%, rgba(212,215,251,.34) 44%, transparent 84%);
          mix-blend-mode: screen;
          opacity: 0;
        }

        .hoom-passage.is-moving .hoom-passage-light {
          animation: hoomLightBloom 3900ms ease-in-out both;
        }

        .hoom-passage-mist {
          position: absolute;
          z-index: 3;
          inset: -28%;
          opacity: 0;
          pointer-events: none;
          will-change: transform, opacity;
        }

        .mist-back {
          background:
            radial-gradient(ellipse 35% 27% at 20% 60%, rgba(240,229,255,.88), transparent 90%),
            radial-gradient(ellipse 39% 25% at 70% 43%, rgba(205,219,255,.88), transparent 87%),
            radial-gradient(ellipse 35% 29% at 58% 75%, rgba(248,240,255,.80), transparent 88%);
          filter: blur(25px);
          transform: translate3d(-6%, 11%, 0) scale(1.08);
        }

        .mist-center {
          z-index: 4;
          background:
            radial-gradient(ellipse 40% 32% at 30% 57%, rgba(255,250,255,.96), transparent 80%),
            radial-gradient(ellipse 39% 37% at 73% 62%, rgba(238,237,255,.93), transparent 82%),
            radial-gradient(ellipse 36% 27% at 52% 31%, rgba(228,229,255,.78), transparent 85%);
          filter: blur(34px);
          transform: translate3d(8%, 16%, 0) scale(1.12);
        }

        .mist-front {
          z-index: 5;
          background:
            radial-gradient(ellipse 45% 30% at 14% 74%, rgba(255,255,255,.98), transparent 79%),
            radial-gradient(ellipse 41% 35% at 82% 70%, rgba(244,243,255,.93), transparent 81%),
            radial-gradient(ellipse 35% 28% at 49% 60%, rgba(248,248,255,.82), transparent 85%);
          filter: blur(36px);
          transform: translate3d(0, 28%, 0) scale(1.2);
        }

        .hoom-passage.is-moving .mist-back {
          animation: hoomMistFar 3900ms ease-in-out both;
        }
        .hoom-passage.is-moving .mist-center {
          animation: hoomMistMiddle 3900ms ease-in-out both;
        }
        .hoom-passage.is-moving .mist-front {
          animation: hoomMistNear 3900ms ease-in-out both;
        }

        @keyframes hoomSceneEmerge {
          0%, 46% { opacity: 0; transform: scale(1.01) translateY(0); filter: blur(5px); }
          66% { opacity: .48; transform: scale(1.03) translateY(0); filter: blur(3px); }
          86%, 100% { opacity: 1; transform: scale(1.055) translateY(0); filter: blur(0); }
        }
        @keyframes hoomLightBloom {
          0%, 24% { opacity: 0; }
          55% { opacity: .6; }
          76% { opacity: .3; }
          100% { opacity: .12; }
        }
        @keyframes hoomMistFar {
          0%, 12% { opacity: 0; transform: translate3d(-6%, 11%, 0) scale(1.08); }
          50% { opacity: .88; }
          75% { opacity: .72; }
          100% { opacity: .32; transform: translate3d(3%, -6%, 0) scale(1.3); }
        }
        @keyframes hoomMistMiddle {
          0%, 23% { opacity: 0; transform: translate3d(8%, 16%, 0) scale(1.12); }
          60% { opacity: 1; }
          77% { opacity: .93; }
          100% { opacity: .43; transform: translate3d(-4%, -11%, 0) scale(1.45); }
        }
        @keyframes hoomMistNear {
          0%, 32% { opacity: 0; transform: translate3d(0, 28%, 0) scale(1.2); }
          59% { opacity: .98; }
          80% { opacity: .78; }
          100% { opacity: .32; transform: translate3d(2%, -7%, 0) scale(1.65); }
        }


        /* =====================================================
           ZIZI + WOOM — immersive atmosphere, no extra art assets.
           A slow world-camera approach blends under a full-bleed
           destination image. Haze/light hide the scene switch.
        ===================================================== */
        .habitat-travel.is-zizi .habitat-travel-vignette,
        .habitat-travel.is-woom .habitat-travel-vignette,
        .habitat-travel.is-zizi .habitat-travel-name,
        .habitat-travel.is-woom .habitat-travel-name {
          display: none;
        }
        .elemental-passage {
          position: absolute;
          inset: 0;
          z-index: 2;
          pointer-events: none;
          isolation: isolate;
          overflow: hidden;
          --veil-rgb: 245, 205, 232;
          --glow-rgb: 255, 221, 242;
          --spark-rgb: 255, 246, 254;
        }
        .elemental-woom {
          --veil-rgb: 180, 225, 245;
          --glow-rgb: 200, 246, 255;
          --spark-rgb: 228, 251, 255;
        }
        .elemental-passage-scene {
          position: absolute;
          inset: -4%;
          height: 108%;
          width: 108%;
          display: block;
          object-fit: cover;
          opacity: 0;
          filter: blur(7px) saturate(1.07);
          transform: scale(1.01);
          will-change: transform, opacity;
        }
        .elemental-zizi .elemental-passage-scene { object-position: 78% 53%; }
        .elemental-woom .elemental-passage-scene { object-position: 28% 62%; }
        .elemental-passage.is-moving .elemental-passage-scene {
          animation: elementalSceneReveal 3800ms ease-in-out both;
        }
        .elemental-passage-glow {
          position: absolute;
          z-index: 2;
          inset: -18%;
          background: radial-gradient(ellipse 50% 49% at 53% 56%,
            rgba(var(--glow-rgb), .78),
            rgba(var(--veil-rgb), .30) 45%, transparent 83%);
          opacity: 0;
          mix-blend-mode: screen;
          filter: blur(14px);
        }
        .elemental-passage.is-moving .elemental-passage-glow {
          animation: elementalGlow 3800ms ease-in-out both;
        }
        .elemental-passage-haze {
          position: absolute;
          z-index: 3;
          inset: -30%;
          opacity: 0;
          will-change: opacity, transform;
        }
        .elemental-passage .haze-far {
          background:
            radial-gradient(ellipse 43% 31% at 18% 59%, rgba(var(--veil-rgb),.94), transparent 81%),
            radial-gradient(ellipse 44% 33% at 76% 42%, rgba(var(--glow-rgb),.82), transparent 82%),
            radial-gradient(ellipse 37% 31% at 56% 83%, rgba(var(--veil-rgb),.86), transparent 86%);
          filter: blur(30px);
          transform: translate3d(-7%,12%,0) scale(1.09);
        }
        .elemental-passage .haze-near {
          z-index: 5;
          background:
            radial-gradient(ellipse 47% 38% at 19% 74%, rgba(var(--glow-rgb),.94), transparent 82%),
            radial-gradient(ellipse 44% 40% at 81% 63%, rgba(var(--veil-rgb),.91), transparent 83%),
            radial-gradient(ellipse 36% 31% at 48% 40%, rgba(var(--glow-rgb),.78), transparent 88%);
          filter: blur(37px);
          transform: translate3d(6%,20%,0) scale(1.10);
        }
        .elemental-passage.is-moving .haze-far {
          animation: elementalHazeFar 3800ms ease-in-out both;
        }
        .elemental-passage.is-moving .haze-near {
          animation: elementalHazeNear 3800ms ease-in-out both;
        }
        .elemental-passage-sparks {
          position: absolute;
          inset: 0;
          z-index: 4;
          pointer-events: none;
        }
        .elemental-passage-sparks i {
          display: block;
          position: absolute;
          border-radius: 50%;
          background: rgba(var(--spark-rgb), .97);
          box-shadow: 0 0 9px 3px rgba(var(--glow-rgb), .63);
          opacity: 0;
        }
        .elemental-passage.is-moving .elemental-passage-sparks i {
          animation: elementalSpark 2300ms ease-in-out both;
        }
        .elemental-woom .elemental-passage-sparks i {
          border-radius: 24%;
          transform: rotate(45deg);
          box-shadow: 0 0 14px 3px rgba(190, 243, 255, .80);
        }
        @keyframes elementalSceneReveal {
          0%, 43% { opacity: 0; filter: blur(7px); transform: scale(1.01); }
          65% { opacity: .55; filter: blur(3px); transform: scale(1.025); }
          87%, 100% { opacity: 1; filter: blur(0); transform: scale(1.045); }
        }
        @keyframes elementalGlow {
          0%, 24% { opacity: 0; }
          52% { opacity: .92; }
          75% { opacity: .37; }
          100% { opacity: .09; }
        }
        @keyframes elementalHazeFar {
          0%, 14% { opacity: 0; transform: translate3d(-7%,12%,0) scale(1.09); }
          53% { opacity: .94; }
          78% { opacity: .73; }
          100% { opacity: .17; transform: translate3d(4%,-9%,0) scale(1.38); }
        }
        @keyframes elementalHazeNear {
          0%, 30% { opacity: 0; transform: translate3d(6%,20%,0) scale(1.10); }
          59% { opacity: 1; }
          77% { opacity: .85; }
          100% { opacity: .24; transform: translate3d(-5%,-12%,0) scale(1.55); }
        }
        @keyframes elementalSpark {
          0%, 15% { opacity: 0; transform: translate3d(-8px,25px,0) scale(.5); }
          48%, 68% { opacity: .94; }
          100% { opacity: 0; transform: translate3d(24px,-45px,0) scale(1.35); }
        }

        /* HABITAT PREVIEW */
        .habitat-preview-backdrop {
          position: fixed;
          inset: 0;
          z-index: 120;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 18px;
          background: rgba(5,6,15,0.7);
          backdrop-filter: blur(6px);
        }

        .habitat-preview {
          position: relative;
          width: min(370px,100%);
          background: #222234;
          border: 1px solid rgba(227,217,246,0.35);
          padding: 34px 30px 32px;
          color: #f3edf7;
          font-family: Arial, sans-serif;
        }

        .habitat-preview > span {
          color: #aca6c2;
          font-size: 10px;
          letter-spacing: 0.16em;
        }

        .habitat-preview h2 {
          margin: 18px 0 12px;
          font-size: 28px;
          font-weight: 400;
          letter-spacing: 0.05em;
        }

        .habitat-preview p {
          margin: 0;
          line-height: 1.7;
          font-size: 13px;
          color: #cfc9df;
        }

        .habitat-preview-close {
          position: absolute;
          top: 10px;
          right: 14px;
          font-size: 26px;
          color: white;
          cursor: pointer;
        }

        /* CENTRAL PORTAL */
        .center-click-area {
          position: absolute;
          top: 70vh;
          left: 50%;
          width: 410px;
          height: 410px;
          transform: translate(-50%, -50%);
          border-radius: 50%;
          cursor: pointer;
          z-index: 25;
          touch-action: manipulation;
        }

        /* NAVIGATION */
        .world-menu {
          position: fixed;
          top: 24px;
          right: 32px;
          z-index: 50;
          font-family: Arial, sans-serif;
        }

        .world-menu-toggle {
          position: relative;
          width: 42px;
          height: 42px;
          padding: 11px 8px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: space-between;
          cursor: url("/radio-cursor.png") 13 2, pointer;
          border: 1px solid rgba(255,255,255,0.28);
          background: rgba(16,15,27,0.42);
          backdrop-filter: blur(5px);
        }

        .world-menu-toggle span {
          width: 24px;
          height: 1px;
          background: #f3eef6;
          display: block;
        }

        .world-menu-toggle:hover {
          background: rgba(23,20,40,0.75);
        }

        .world-menu-panel {
          position: absolute;
          top: 52px;
          right: 0;
          width: min(292px, calc(100vw - 36px));
          padding: 24px 25px 18px;
          box-sizing: border-box;
          background: rgba(21,19,32,0.95);
          border: 1px solid rgba(227,217,246,0.23);
          color: #f4eff8;
          box-shadow: 0 18px 60px rgba(0,0,0,0.46);
          backdrop-filter: blur(18px);
          animation: worldMenuAppear 200ms ease-out;
        }

        .world-menu-caption,
        .world-menu-footer {
          margin: 0;
          font-size: 9px;
          letter-spacing: 0.14em;
          color: #aaa2bd;
        }

        .world-menu-caption {
          padding-bottom: 16px;
          border-bottom: 1px solid rgba(255,255,255,0.14);
          margin-bottom: 9px;
        }

        .world-menu-link {
          width: 100%;
          min-height: 46px;
          text-align: left;
          color: #f3edf7;
          font-size: 17px;
          font-weight: 400;
          letter-spacing: 0.035em;
          cursor: url("/radio-cursor.png") 13 2, pointer;
          transition: color 150ms ease, transform 150ms ease;
        }

        .world-menu-link:hover,
        .world-play-options button:hover {
          color: #b9dcfa;
          transform: translateX(3px);
        }

        .world-play-toggle {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .world-play-mark {
          color: #b7accb;
          font-size: 23px;
          font-weight: 300;
        }

        .world-play-options {
          display: flex;
          flex-direction: column;
          gap: 4px;
          padding: 1px 0 11px 17px;
          border-left: 1px solid rgba(255,255,255,0.22);
          margin-left: 4px;
        }

        .world-play-options button {
          padding: 7px 5px;
          color: #cbbfdd;
          font-size: 13px;
          letter-spacing: 0.08em;
          cursor: url("/radio-cursor.png") 13 2, pointer;
          text-align: left;
          transition: color 150ms ease, transform 150ms ease;
        }

        .world-menu-footer {
          padding-top: 17px;
          border-top: 1px solid rgba(255,255,255,0.14);
          margin-top: 15px;
        }

        /* MESSAGE */
        .message-overlay {
          position: fixed;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(0,0,0,0.6);
          cursor: pointer;
          z-index: 100;
        }

        .message-overlay img {
          display: block;
          max-width: 90%;
          max-height: 90%;
        }

        /* V11 FIRST-CLICK FIX: keep RADIO / TV / BOOKS mounted and warm.
           Do not use display:none: browsers may postpone image/style requests.
           CSS makes inactive popups invisible, non-interactive, and unpainted. */
        .radio-overlay.is-idle,
        .tv-overlay.is-idle,
        .books-overlay.is-idle {
          visibility: hidden;
          opacity: 0;
          pointer-events: none;
          animation: none !important;
        }
        .radio-overlay.is-idle .radio-window,
        .tv-overlay.is-idle .tv-window,
        .books-overlay.is-idle .books-window {
          animation: none !important;
        }

        /* RADIO — UH.. FM V2: chunky desktop window + overlapping CD player */
        .radio-overlay {
          position: fixed;
          inset: 0;
          z-index: 200;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 22px;
          background: rgba(13, 14, 28, .75);
          backdrop-filter: none;
          -webkit-backdrop-filter: none;
          box-sizing: border-box;
          animation: uhRadioEnter .12s ease both;
        }
        .radio-window, .radio-window * { box-sizing: border-box; }
        .radio-window {
          width: min(970px, 100%);
          max-height: calc(100dvh - 44px);
          overflow-y: auto;
          color: #3b3b3b;
          background: #e7e7e4;
          border: 3px solid #3a3a3a;
          outline: 1px solid #b2b2b2;
          box-shadow: 4px 4px 0 #8f8f8f, 9px 9px 0 rgba(25,25,25,.82), 0 35px 90px rgba(0,0,0,.36);
          font-family: "Courier New", Courier, monospace;
          scrollbar-width: thin;
          animation: uhRadioWindowReveal 140ms ease-out both;
        }
        .radio-window button { font-family: inherit; -webkit-tap-highlight-color: transparent; }
        .radio-window button:focus:not(:focus-visible) { outline: none; }
        .radio-window button:focus-visible { outline: 2px solid #333; outline-offset: 2px; }
        .radio-titlebar {
          min-height: 39px;
          padding: 5px 9px 5px 15px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: repeating-linear-gradient(0deg, #e0e0e0 0 3px, #d7d7d7 3px 4px);
          border-bottom: 3px double #474747;
          box-shadow: inset 1px 1px 0 #f7f7f7;
          font-family: "Courier New", monospace;
          font-weight: 700;
          font-size: 13px;
          letter-spacing: .02em;
        }
        .radio-titlebar-brand { display: flex; align-items: center; gap: 8px; min-width: 0; }
        .radio-titlebar-indicator {
          width: 9px; height: 9px; background: #ea8a6d;
          border: 1px solid #5a5a5a; border-radius: 50%; flex-shrink: 0;
        }
        .radio-titlebar-file { font-size: 10px; font-weight: 400; opacity: .76; }
        .radio-close {
          width: 25px; height: 25px; flex-shrink: 0;
          display: grid; place-items: center;
          border: 1px solid #595959;
          box-shadow: inset 1px 1px 0 #fff, 1px 1px 0 #818181;
          background: #ececec; color: #343434;
          font-size: 20px; line-height: 1;
          cursor: pointer;
        }
        .radio-close:hover { background: #f4d0be; }
        .radio-editorial-strip {
          display: flex; justify-content: space-between; gap: 12px;
          padding: 9px 21px; background: #f1f1ee;
          border-bottom: 1px solid #bbbbbb;
          font: 10px "Courier New", monospace;
          letter-spacing: .10em;
        }
        .radio-body { display: grid; grid-template-columns: minmax(0, 1.06fr) minmax(0, .94fr); }
        .radio-left {
          padding: 22px 26px 25px;
          min-width: 0;
          border-right: 1px solid #b7b7b7;
          background: #e7e7e7;
        }
        .radio-hero-topline {
          display: flex; justify-content: space-between;
          font: 10px "Courier New", monospace;
          letter-spacing: .08em; font-weight: 700;
        }
        .radio-cd-stage {
          height: 334px; position: relative;
          margin-top: 13px; overflow: hidden;
          border: 1px solid #a6a6a6;
          background: #d7d7d7;
          box-shadow: inset 1px 1px 0 #f1f1f1, inset -1px -1px 0 #b1b1b1;
        }
        .radio-cd-stage:before {
          content: ""; position: absolute; inset: 0; opacity: .34;
          background-image: radial-gradient(#8c8c8c 0.7px, transparent 0.7px);
          background-size: 5px 5px;
          pointer-events: none;
        }
        /* Deliberately offset second window, just like a late-90s desktop. */
        .radio-disc-window {
          position: absolute; top: 18px; left: 39%; width: 59%;
          height: 291px; z-index: 4;
          border: 2px solid #515151;
          background: #e6e6e6;
          box-shadow: 3px 3px 0 #989898, 7px 7px 0 rgba(72,72,72,.37);
        }
        .radio-disc-window-bar {
          height: 26px; display: flex; align-items: center;
          justify-content: space-between; gap: 4px;
          padding: 0 7px; border-bottom: 2px solid #515151;
          background: #cfcfcf;
          color: #4c4c4c;
          font: 700 9px "Courier New", monospace;
          letter-spacing: .02em;
          white-space: nowrap;
        }
        .radio-disc-window-icon { color: #be785a; padding-right: 4px; }
        .radio-disc-window-buttons { letter-spacing: .12em; }
        .radio-disc-surface {
          height: calc(100% - 26px);
          display: grid; place-items: center; overflow: hidden;
          background:
            radial-gradient(circle at 64% 40%, rgba(255,255,255,.76), transparent 72%),
            repeating-linear-gradient(0deg,#e6e6e6 0 3px,#e1e1e1 3px 4px);
        }
        .radio-disc {
          position: relative; width: 225px; height: 225px;
          border-radius: 50%; flex-shrink: 0;
          /* The art is physically printed on the disc: transparent center hole,
             true circular edge, subtle metallic foil already composited in the WebP. */
          background: url("/radio-cd-printed.webp") center / 100% 100% no-repeat;
          border: 0;
          filter: drop-shadow(5px 7px 2px rgba(58,58,58,.24));
        }
        .radio-disc.is-playing { animation: uhRadioSpin 9s linear infinite; }
        .radio-disc-groove {
          position: absolute; inset: 15px; border: 1px solid rgba(255,255,255,.55);
          border-radius: 50%; box-shadow: 0 0 0 1px rgba(94,94,94,.13) inset;
        }
        .radio-disc-center {
          /* Keep a small spindle sparkle, with the artwork left unobstructed. */
          position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%);
          width: 13px; height: 13px; border-radius: 50%;
          background: radial-gradient(circle at 35% 30%, #fafafa, #c8c8c8 70%, #848484);
          border: 2px solid rgba(249,249,249,.75);
          box-shadow: 0 0 0 1px rgba(71,71,71,.22);
          pointer-events: none;
        }
        .radio-sleeve {
          width: 229px; height: 229px; position: absolute;
          left: 4%; top: 78px; z-index: 2; overflow: hidden;
          transform: rotate(-1.3deg);
          display: flex; flex-direction: column;
          border: 1px solid #8f8f8f;
          background:
            radial-gradient(ellipse at 76% 63%, rgba(249,246,204,.8), transparent 46%),
            linear-gradient(147deg, #c3c3c3 0%, #dbdbd8 57%, #c3c3be 100%);
          box-shadow: 3px 3px 0 #949494, 8px 8px 0 rgba(62,62,62,.39), inset 2px 2px 0 rgba(255,255,255,.65);
        }
        /* The original collage-like sleeve is restored. The user's painting now
           lives ONLY on the rotating CD surface, not pasted in the side panel. */
        .radio-sleeve:after {
          content: ""; position: absolute; pointer-events: none; inset: 0;
          background: linear-gradient(125deg, rgba(255,255,255,.23), transparent 42%, rgba(102,102,102,.08));
        }
        .radio-sleeve-band {
          font: 700 9px "Courier New", monospace;
          letter-spacing: .1em; padding: 11px; color: #585858;
          border-bottom: 1px solid rgba(86,86,86,.22);
        }
        .radio-sleeve-graphic { height: 96px; position: relative; margin: 6px 0 0; }
        .radio-graphic-sun {
          position: absolute; left: 70px; top: 1px;
          width: 88px; height: 88px; border-radius: 50%;
          background: #f5dfab; border: 2px solid rgba(131,131,131,.40);
          box-shadow: 0 0 0 13px rgba(245,225,186,.22), 0 0 0 25px rgba(245,225,186,.12);
        }
        .radio-graphic-horizon {
          position: absolute; bottom: 8px; left: -10px; right: -10px;
          height: 36px; border-top: 2px solid #878787;
          transform: rotate(-9deg);
          background: rgba(156,156,156,.30);
          box-shadow: 0 -10px 0 -8px rgba(124,124,124,.9);
        }
        .radio-graphic-mini-star {
          position: absolute; top: 7px; left: 24px;
          font-size: 24px; color: #df9269;
        }
        .radio-sleeve-name {
          position: relative; margin-top: 4px; padding: 0 12px;
          font-weight: 900; font-size: 26px; letter-spacing: -.04em;
          color: #535353; line-height: .93;
        }
        .radio-sleeve-footer {
          margin-top: auto; padding: 8px 11px;
          font: 8px "Courier New", monospace;
          letter-spacing: .06em; color: #4f4f4f;
        }
        .radio-stage-stamp {
          position: absolute; right: 11px; bottom: 6px; z-index: 4;
          color: #656565; font: 9px/1.35 "Courier New", monospace;
          text-align: right;
        }
        .radio-now { display: flex; flex-direction: column; gap: 3px; margin-top: 18px; }
        .radio-kicker {
          display: flex; align-items: center; gap: 7px;
          font: 700 10px "Courier New",monospace;
          letter-spacing: .08em; color: #7a7a7a;
        }
        .radio-playing-light { width: 7px; height: 7px; border-radius: 50%; background: #c7c7c7; }
        .radio-playing-light.on { background: #d98469; box-shadow: 0 0 6px #d98469; }
        .radio-now strong { font-size: 24px; line-height: 1.25; letter-spacing: -.04em; color: #3f3f3f; }
        .radio-now > span { color: #6e6e6e; font-size: 13px; }
        .radio-progress { margin-top: 12px; }
        .radio-progress input, .radio-volume input { width: 100%; cursor: pointer; accent-color: #828282; }
        .radio-progress input { height: 11px; }
        .radio-times { display: flex; justify-content: space-between; font: 10px "Courier New",monospace; color: #767676; }
        .radio-controls { display: flex; gap: 8px; margin-top: 13px; }
        .radio-controls button {
          border: 1px solid #7a7a7a; min-height: 37px;
          background: #f2f2ef; color: #4d4d4d;
          font: 700 13px "Courier New", monospace;
          box-shadow: inset 1px 1px 0 #fff, 2px 2px 0 #b1b1b1;
          cursor: pointer; padding: 0 15px;
        }
        .radio-controls button:hover { background: #e8e8e8; }
        .radio-controls .radio-play {
          min-width: 126px; background: #e5e5e5; color: #464646;
          flex: 1; letter-spacing: .05em;
        }
        .radio-volume { display: flex; align-items: center; gap: 12px; margin-top: 17px; font: 10px "Courier New",monospace; }
        .radio-volume input { flex: 1; min-width: 0; }
        .radio-volume span:last-child { width: 36px; text-align: right; }
        .radio-right {
          display: flex; flex-direction: column; min-width: 0;
          padding: 26px 24px 18px;
          background: #efeeea;
        }
        .radio-right-heading > span { font: 700 10px "Courier New",monospace; letter-spacing: .08em; color: #8b8b8b; }
        .radio-right-heading h2 {
          margin: 15px 0 8px;
          font-size: clamp(30px, 3.8vw, 49px);
          line-height: .95; letter-spacing: -.06em; font-weight: 800;
          color: #494949;
        }
        .radio-right-heading h2 em { font-weight: 400; color: #d5876b; font-family: "Courier New", Courier, monospace; }
        .radio-right-heading p { margin: 12px 0 25px; font-size: 13px; color: #7e7e7e; }
        .radio-list-heading {
          display: flex; justify-content: space-between; gap: 10px;
          padding: 10px 0; border-top: 2px solid #858585;
          font: 700 10px "Courier New",monospace; letter-spacing: .04em;
        }
        .radio-track-list { display: flex; flex-direction: column; }
        .radio-track {
          width: 100%; display: flex; align-items: center;
          gap: 13px; text-align: left;
          padding: 15px 10px;
          border-bottom: 1px solid #cbcbcb;
          background: transparent; color: #575757; cursor: pointer;
          transition: background .18s ease;
        }
        .radio-track:hover { background: #e7e7e7; }
        .radio-track.active { background: #e3e3e3; }
        .radio-track-number {
          width: 31px; height: 31px; flex-shrink: 0;
          display: grid; place-items: center;
          border: 1px solid #a5a5a5;
          color: #616161; font: 700 12px "Courier New",monospace;
        }
        .radio-track.active .radio-track-number { background: #808080; color: #fffef4; }
        .radio-track-info { display: flex; flex: 1; min-width: 0; flex-direction: column; gap: 4px; }
        .radio-track-info strong { font-size: 14px; font-weight: 700; color: #4b4b4b; }
        .radio-track-info small { font-size: 11px; color: #8d8d8d; }
        .radio-track-icon { font-size: 16px; color: #707070; }
        .radio-message { margin-top: auto; padding-top: 25px; }
        .radio-message > span {
          font: 700 10px "Courier New",monospace;
          letter-spacing: .06em; color: #cd8b6f;
        }
        .radio-message p {
          max-width: 265px; margin: 9px 0 18px;
          font: italic 17px/1.35 "Courier New", Courier, monospace;
          color: #787878;
        }
        .radio-error { color: #ab4e4e; font-size: 12px; }
        .radio-right-bottom {
          display: flex; justify-content: space-between; gap: 12px;
          border-top: 1px solid #c9c9c9; padding-top: 9px;
          font: 9px "Courier New",monospace;
          color: #949494;
        }
        @keyframes uhRadioSpin { to { transform: rotate(360deg); } }
        @keyframes uhRadioEnter { from { opacity: 0; } to { opacity: 1; } }
        @keyframes uhRadioWindowReveal {
          from { opacity: 0; transform: translateY(6px) scale(.995); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @media (max-width: 760px) {
          .radio-overlay { align-items: center; padding: 9px; }
          .radio-window { max-height: calc(100dvh - 18px); box-shadow: 3px 4px 0 rgba(13,15,20,.55); }
          .radio-body { grid-template-columns: 1fr; }
          .radio-left { border-right: none; border-bottom: 1px solid #b7b7b7; padding: 16px; }
          .radio-right { padding: 20px 16px; }
          .radio-cd-stage { height: 288px; }
          .radio-disc-window { top: 12px; left: 39%; width: 59%; height: 255px; }
          .radio-disc { width: 190px; height: 190px; }
          .radio-sleeve { width: 194px; height: 194px; top: 67px; left: 6%; }
          .radio-sleeve-name { font-size: 22px; }
          .radio-graphic-sun { left: 57px; width: 70px; height: 70px; }
          .radio-graphic-horizon { bottom: 18px; }
          .radio-sleeve-graphic { height: 83px; }
          .radio-right-heading h2 { font-size: 37px; }
          .radio-right-heading p { margin-bottom: 16px; }
          .radio-message { padding-top: 15px; }
        }
        @media (max-width: 400px) {
          .radio-titlebar-file, .radio-editorial-strip span:last-child { display: none; }
          .radio-cd-stage { height: 254px; }
          .radio-disc-window { left: 38%; width: 60%; top: 10px; height: 224px; }
          .radio-sleeve { width: 168px; height: 168px; top: 61px; left: 4%; }
          .radio-disc { width: 172px; height: 172px; }
          .radio-sleeve-name { font-size: 19px; }
          .radio-graphic-sun { width: 60px; height: 60px; left: 53px; }
          .radio-sleeve-graphic { height: 75px; }
          .radio-right-bottom { font-size: 8px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .radio-disc.is-playing, .radio-overlay, .radio-window { animation: none !important; }
        }

        /* RADIO V8 — neutral gray surfaces + darker, denser Handjet print.
           The colored CD illustration and all player behavior are unchanged. */
        .radio-window, .radio-window * {
          font-family: "Handjet", "Courier New", monospace !important;
          font-variation-settings: "ELSH" 4.5, "ELGR" 1;
          color: #111111 !important;
          font-weight: 800;
          -webkit-text-stroke: .22px currentColor;
        }
        .radio-disc, .radio-disc-groove, .radio-disc-center,
        .radio-graphic-sun, .radio-graphic-horizon, .radio-playing-light {
          -webkit-text-stroke: 0;
        }
        .radio-window {
          font-size: 17px;
          letter-spacing: .005em;
        }
        .radio-titlebar { font-size: 18px; font-weight: 900; letter-spacing: .01em; }
        .radio-titlebar-file { font-size: 13px; opacity: 1; }
        .radio-editorial-strip, .radio-hero-topline,
        .radio-disc-window-bar, .radio-sleeve-band, .radio-sleeve-footer,
        .radio-stage-stamp, .radio-kicker, .radio-times, .radio-volume,
        .radio-list-heading, .radio-right-heading > span,
        .radio-message > span, .radio-right-bottom {
          letter-spacing: .01em;
          font-weight: 800;
        }
        .radio-editorial-strip { font-size: 14px; }
        .radio-hero-topline { font-size: 14px; }
        .radio-disc-window-bar { font-size: 14px; }
        .radio-right-heading > span { font-size: 14px; }
        .radio-right-heading h2 {
          font-size: clamp(35px, 3.75vw, 47px);
          font-weight: 900;
          line-height: 1;
          letter-spacing: -.005em;
        }
        .radio-right-heading h2 em { font-style: normal; font-weight: 800; }
        .radio-right-heading p { font-size: 16px; }
        .radio-now strong { font-size: 29px; font-weight: 900; letter-spacing: 0; }
        .radio-now > span { font-size: 16px; }
        .radio-kicker { font-size: 14px; }
        .radio-times, .radio-volume { font-size: 14px; }
        .radio-track-info strong { font-size: 19px; font-weight: 900; }
        .radio-track-info small { font-size: 15px; }
        .radio-track-number { font-size: 16px; }
        .radio-controls button { font-size: 18px; letter-spacing: 0; }
        .radio-message p { font-style: normal; font-size: 20px; line-height: 1.12; }
        .radio-list-heading { font-size: 15px; }
        .radio-right-bottom { font-size: 13px; }
        .radio-track.active .radio-track-number { background: #d3d3d3; }
        @media (max-width: 760px) {
          .radio-right-heading h2 { font-size: 39px; }
        }
        /* ===============================================
           UH.. TV V9 — THE GRAYSCALE FILM ARCHIVE
           Matches the radio's Handjet ink, compact desktop
           chrome, and neutral-gray palette. Movie art stays in color.
        =============================================== */
        .tv-overlay {
          position: fixed;
          inset: 0;
          z-index: 210;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 22px;
          box-sizing: border-box;
          background: rgba(13, 14, 28, .75);
          backdrop-filter: none;
          -webkit-backdrop-filter: none;
          animation: uhRadioEnter .12s ease both;
        }
        .tv-window, .tv-window * { box-sizing: border-box; }
        .tv-window {
          width: min(970px, 100%);
          max-height: calc(100dvh - 44px);
          overflow-y: auto;
          scrollbar-width: thin;
          color: #111;
          background: #e7e7e4;
          border: 3px solid #3a3a3a;
          outline: 1px solid #b2b2b2;
          box-shadow: 4px 4px 0 #8f8f8f, 9px 9px 0 rgba(25,25,25,.82), 0 35px 90px rgba(0,0,0,.36);
          font-family: "Handjet", "Courier New", monospace;
          font-variation-settings: "ELSH" 4.5, "ELGR" 1;
          font-weight: 800;
          -webkit-text-stroke: .18px currentColor;
          animation: uhRadioWindowReveal 140ms ease-out both;
        }
        .tv-window button {
          font-family: inherit;
          -webkit-tap-highlight-color: transparent;
        }
        .tv-window button:focus:not(:focus-visible) { outline: none; }
        .tv-window button:focus-visible { outline: 2px solid #333; outline-offset: 2px; }
        .tv-titlebar {
          min-height: 39px;
          padding: 5px 9px 5px 15px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          background: repeating-linear-gradient(0deg, #e0e0e0 0 3px, #d7d7d7 3px 4px);
          border-bottom: 3px double #474747;
          box-shadow: inset 1px 1px 0 #f7f7f7;
          font-size: 18px;
          font-weight: 900;
          line-height: 1;
        }
        .tv-titlebar-brand { display: flex; align-items: center; min-width: 0; gap: 8px; }
        .tv-titlebar-indicator {
          width: 9px;
          height: 9px;
          flex-shrink: 0;
          background: #808080;
          border: 1px solid #555;
          border-radius: 50%;
        }
        .tv-titlebar-file { font-size: 13px; font-weight: 800; }
        .tv-close {
          display: grid;
          place-items: center;
          width: 25px;
          height: 25px;
          flex-shrink: 0;
          border: 1px solid #595959;
          box-shadow: inset 1px 1px 0 #fff, 1px 1px 0 #818181;
          background: #ececec;
          color: #111;
          font-size: 25px;
          line-height: 1;
          cursor: pointer;
        }
        .tv-close:hover { background: #d1d1d1; }
        .tv-editorial-strip {
          display: flex;
          justify-content: space-between;
          gap: 10px;
          padding: 9px 21px;
          background: #f1f1ee;
          border-bottom: 1px solid #bbb;
          font-size: 14px;
          font-weight: 800;
          letter-spacing: .012em;
        }
        .tv-content { padding: 23px 24px 15px; background: #e9e9e6; }
        .tv-intro {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 24px;
          padding-bottom: 23px;
        }
        .tv-eyebrow { font-size: 14px; font-weight: 800; letter-spacing: .018em; }
        .tv-intro h2 {
          margin: 7px 0 6px;
          font-size: clamp(34px, 4.4vw, 54px);
          font-weight: 900;
          line-height: .98;
          letter-spacing: -.015em;
        }
        .tv-intro h2 em { font-style: normal; font-weight: 800; }
        .tv-intro p {
          margin: 7px 0 0;
          font-family: "Malgun Gothic", "Apple SD Gothic Neo", sans-serif;
          font-size: 12px;
          font-weight: 500;
          letter-spacing: -.025em;
          -webkit-text-stroke: 0;
        }
        .tv-intro-counter {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 2px;
          padding-bottom: 1px;
          white-space: nowrap;
        }
        .tv-intro-counter > span { font-size: 14px; }
        .tv-intro-counter strong { font-size: 37px; font-weight: 900; line-height: .92; }
        .tv-intro-counter small { font-size: 15px; }
        .tv-movie-browser {
          display: grid;
          grid-template-columns: minmax(0, 1.06fr) minmax(0, .94fr);
          gap: 15px;
          align-items: stretch;
        }
        .tv-feature, .tv-side-films {
          min-width: 0;
          border: 1px solid #969696;
          background: #f1f1ee;
          box-shadow: inset 1px 1px 0 #fff, 2px 2px 0 #bdbdbd;
        }
        .tv-panel-title {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          min-height: 29px;
          padding: 5px 10px;
          background: repeating-linear-gradient(0deg, #d7d7d7 0 3px, #cecece 3px 4px);
          border-bottom: 2px solid #777;
          font-size: 14px;
          font-weight: 900;
          line-height: 1;
        }
        .tv-feature-body {
          min-height: 383px;
          display: flex;
          gap: 16px;
          padding: 15px;
        }
        .tv-feature-poster-shell {
          align-self: flex-start;
          width: 55%;
          flex-shrink: 0;
          border: 1px solid #818181;
          background: #cdcdcd;
          box-shadow: 3px 3px 0 #a1a1a1;
        }
        .tv-poster-filebar {
          min-height: 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 4px;
          padding: 3px 7px;
          background: #cecece;
          border-bottom: 1px solid #818181;
          font-size: 12px;
          line-height: 1.1;
        }
        .tv-feature-poster { aspect-ratio: 2 / 3; overflow: hidden; background: #c7c7c7; }
        .tv-feature-poster img, .tv-mini-poster-shell img {
          width: 100%; height: 100%; display: block; object-fit: cover;
        }
        .tv-feature-details {
          display: flex;
          flex-direction: column;
          min-width: 0;
          flex: 1;
          padding-top: 13px;
        }
        .tv-film-index { font-size: 14px; line-height: 1.1; }
        .tv-feature-details h3 {
          margin: 16px 0 5px;
          font-size: clamp(28px, 3vw, 39px);
          line-height: .94;
          font-weight: 900;
          letter-spacing: -.015em;
          overflow-wrap: break-word;
        }
        .tv-film-meta {
          display: block;
          font-family: "Malgun Gothic", "Apple SD Gothic Neo", sans-serif;
          font-size: 12px;
          font-weight: 500;
          line-height: 1.6;
          letter-spacing: -.025em;
          -webkit-text-stroke: 0;
        }
        .tv-film-divider { width: 100%; height: 2px; margin: 16px 0 13px; background: #888; }
        .tv-note-label { font-size: 13px; line-height: 1.2; }
        .tv-feature-details p, .tv-mini-details p {
          margin: 9px 0 0;
          font-family: "Malgun Gothic", "Apple SD Gothic Neo", sans-serif;
          font-weight: 500;
          font-size: 12px;
          line-height: 1.85;
          word-break: keep-all;
          -webkit-text-stroke: 0;
        }
        .tv-film-signature { margin-top: auto; padding-top: 16px; font-size: 12px; line-height: 1.3; }
        .tv-side-films { display: flex; flex-direction: column; }
        .tv-mini-film {
          display: flex;
          flex: 1 1 0;
          align-items: stretch;
          gap: 14px;
          min-width: 0;
          padding: 13px;
          background: #eeeeeb;
        }
        .tv-mini-film + .tv-mini-film {
          border-top: 1px solid #bcbcbc;
          background: #e1e1de;
        }
        .tv-mini-poster-shell {
          position: relative;
          width: 35%;
          max-width: 132px;
          min-width: 102px;
          flex-shrink: 0;
          aspect-ratio: 2 / 3;
          background: #d2d2d2;
          border: 1px solid #868686;
          box-shadow: 2px 2px 0 #b7b7b7;
          align-self: flex-start;
        }
        .tv-mini-poster-index {
          position: absolute;
          left: 0;
          bottom: 0;
          z-index: 1;
          padding: 1px 6px;
          border-right: 1px solid #444;
          border-top: 1px solid #444;
          background: #eaeae7;
          font-size: 16px;
          font-weight: 900;
        }
        .tv-mini-details { min-width: 0; flex: 1; padding-top: 6px; }
        .tv-mini-details h3 {
          margin: 8px 0 6px;
          font-size: clamp(24px, 2.6vw, 31px);
          font-weight: 900;
          line-height: .95;
          overflow-wrap: break-word;
        }
        .tv-mini-details .tv-film-divider { margin: 11px 0 9px; height: 1px; background: #aaa; }
        .tv-mini-details p { margin-top: 0; }
        .tv-footerbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 8px;
          padding: 12px 3px 0;
          font-size: 13px;
          letter-spacing: .012em;
        }
        .tv-footerbar > span:last-child { display: flex; align-items: center; gap: 8px; }
        .tv-status-dot { display: inline-block; width: 7px; height: 7px; background: #858585; border: 1px solid #555; }
        @media (max-width: 860px) {
          .tv-content { padding: 20px 18px 14px; }
          .tv-feature-body { gap: 11px; padding: 12px; }
          .tv-feature-details h3 { font-size: 29px; }
          .tv-mini-film { gap: 10px; padding: 10px; }
          .tv-mini-poster-shell { min-width: 85px; width: 37%; }
          .tv-mini-details h3 { font-size: 25px; }
          .tv-mini-details p, .tv-feature-details p { font-size: 11px; }
        }
        @media (max-width: 700px) {
          .tv-overlay { padding: 9px; }
          .tv-window { max-height: calc(100dvh - 18px); box-shadow: 3px 4px 0 rgba(13,15,20,.55); }
          .tv-content { padding: 16px 13px 13px; }
          .tv-intro { gap: 9px; padding-bottom: 16px; }
          .tv-intro h2 { font-size: 38px; }
          .tv-intro-counter strong { font-size: 29px; }
          .tv-movie-browser { grid-template-columns: 1fr; gap: 12px; }
          .tv-feature-body { min-height: 0; }
          .tv-feature-poster-shell { width: min(45%, 225px); }
          .tv-feature-details { padding-top: 3px; }
          .tv-feature-details h3 { font-size: 32px; }
          .tv-mini-film { gap: 17px; padding: 12px; }
          .tv-mini-poster-shell { width: 28%; min-width: 90px; }
          .tv-mini-details h3 { font-size: 29px; }
          .tv-mini-details p { font-size: 12px; }
        }
        @media (max-width: 440px) {
          .tv-titlebar-file, .tv-editorial-strip > span:last-child { display: none; }
          .tv-editorial-strip { padding: 8px 12px; }
          .tv-intro { align-items: flex-start; }
          .tv-intro h2 { font-size: 34px; }
          .tv-intro-counter { align-items: flex-end; }
          .tv-intro-counter > span { font-size: 12px; white-space: normal; text-align: right; }
          .tv-intro-counter strong { font-size: 27px; }
          .tv-feature-body { gap: 10px; padding: 10px; }
          .tv-feature-poster-shell { width: 45%; }
          .tv-feature-details h3 { margin-top: 8px; font-size: 28px; }
          .tv-film-divider { margin: 11px 0; }
          .tv-note-label { font-size: 12px; }
          .tv-feature-details p { line-height: 1.7; }
          .tv-film-signature { display: none; }
          .tv-mini-film { gap: 10px; }
          .tv-mini-poster-shell { width: 32%; min-width: 85px; }
          .tv-mini-details h3 { font-size: 26px; }
          .tv-footerbar { font-size: 12px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .tv-overlay, .tv-window { animation: none !important; }
        }

        /* ===============================================
           UH.. BOOKS V10 — THE LITTLE GRAYSCALE LIBRARY
           Printed-book colors are preserved within the covers.
           Everything else uses FM/TV's neutral desktop palette.
        =============================================== */
        .books-overlay {
          position: fixed; inset: 0; z-index: 220;
          display: flex; align-items: center; justify-content: center;
          padding: 22px; box-sizing: border-box;
          background: rgba(13,14,28,.80);
          /* Full-viewport backdrop blurs were causing click-time repaint lag. */
          backdrop-filter: none; -webkit-backdrop-filter: none;
          animation: uhRadioEnter 120ms ease both;
        }
        .books-window, .books-window * { box-sizing: border-box; }
        .books-window {
          width: min(970px,100%);
          max-height: calc(100dvh - 44px); overflow-y: auto;
          scrollbar-width: thin;
          background: #e7e7e4; color: #111;
          border: 3px solid #3a3a3a;
          outline: 1px solid #b2b2b2;
          box-shadow: 4px 4px 0 #8f8f8f, 9px 9px 0 rgba(25,25,25,.82), 0 26px 70px rgba(0,0,0,.25);
          font-family: "Handjet", "Courier New", monospace;
          font-variation-settings: "ELSH" 4.5, "ELGR" 1;
          font-weight: 800; -webkit-text-stroke: .18px currentColor;
          animation: uhRadioWindowReveal 140ms ease-out both;
        }
        .books-window button, .books-window a { cursor: pointer; }
        .books-window button { font-family: inherit; -webkit-tap-highlight-color: transparent; }
        .books-window button:focus:not(:focus-visible) { outline: none; }
        .books-window button:focus-visible, .books-window a:focus-visible { outline: 2px solid #222; outline-offset: 2px; }
        .books-titlebar {
          min-height: 39px; padding: 5px 9px 5px 15px;
          display: flex; align-items: center; justify-content: space-between; gap: 12px;
          background: repeating-linear-gradient(0deg, #e0e0e0 0 3px, #d7d7d7 3px 4px);
          border-bottom: 3px double #474747; box-shadow: inset 1px 1px 0 #f7f7f7;
          font-size: 18px; font-weight: 900; line-height: 1;
        }
        .books-titlebar-brand { display: flex; gap: 8px; align-items: center; min-width: 0; }
        .books-titlebar-indicator {
          width: 9px; height: 9px; flex-shrink: 0;
          background: #808080; border: 1px solid #555; border-radius: 50%;
        }
        .books-titlebar-file { font-size: 13px; font-weight: 800; }
        .books-close {
          display: grid; place-items: center;
          width: 25px; height: 25px; flex-shrink: 0;
          border: 1px solid #595959;
          box-shadow: inset 1px 1px 0 #fff, 1px 1px 0 #818181;
          background: #ececec; color: #111;
          font-size: 25px; line-height: 1;
        }
        .books-close:hover { background: #d1d1d1; }
        .books-editorial-strip {
          display: flex; justify-content: space-between; gap: 10px;
          padding: 9px 21px; border-bottom: 1px solid #bbb;
          background: #f1f1ee; font-size: 14px; font-weight: 800;
        }
        .books-content { padding: 23px 24px 17px; background: #e9e9e6; }
        .books-intro { display: flex; justify-content: space-between; align-items: flex-end; gap: 22px; padding-bottom: 23px; }
        .books-eyebrow { font-size: 14px; line-height: 1.2; font-weight: 800; }
        .books-intro h2 {
          margin: 7px 0 6px;
          font-size: clamp(34px,4.4vw,54px); font-weight: 900;
          line-height: .98; letter-spacing: -.015em;
        }
        .books-intro h2 em { font-style: normal; font-weight: 800; }
        .books-intro p {
          margin: 7px 0 0;
          font-family: "Malgun Gothic","Apple SD Gothic Neo",sans-serif;
          font-size: 12px; font-weight: 500; -webkit-text-stroke: 0;
        }
        .books-intro-counter { display: flex; flex-direction: column; align-items: flex-end; white-space: nowrap; }
        .books-intro-counter span { font-size: 14px; }
        .books-intro-counter strong { font-size: 37px; line-height: .92; font-weight: 900; }
        .books-intro-counter small { font-size: 15px; }
        .books-feature {
          display: grid; grid-template-columns: minmax(0,.93fr) minmax(0,1.07fr);
          gap: 15px; align-items: stretch;
          animation: booksPageIn 120ms ease both;
        }
        @keyframes booksPageIn { from {opacity:.7;} to {opacity:1;} }
        .books-display-window, .books-info {
          min-width: 0; border: 1px solid #969696;
          background: #f1f1ee; box-shadow: inset 1px 1px 0 #fff, 2px 2px 0 #bdbdbd;
        }
        .books-display-window { display: flex; flex-direction: column; }
        .books-display-window-bar {
          display: flex; justify-content: space-between; align-items: center; gap: 8px;
          min-height: 29px; padding: 5px 10px;
          background: repeating-linear-gradient(0deg,#d7d7d7 0 3px,#cecece 3px 4px);
          border-bottom: 2px solid #777;
          font-size: 14px; font-weight: 900;
        }
        .books-display {
          position: relative; display: flex; flex-direction: column;
          align-items: center; justify-content: center; flex: 1;
          min-height: 370px; padding: 20px;
          background: repeating-linear-gradient(0deg, #e7e7e7 0 3px, #e2e2e2 3px 4px);
          overflow: hidden;
        }
        .books-cover-shadow {
          position: absolute; bottom: 43px; width: 55%; height: 17px;
          background: rgba(30,30,30,.27); filter: blur(8px); border-radius: 50%;
        }
        .books-cover {
          position: relative; z-index: 1; display: flex; flex-direction: column;
          justify-content: space-between;
          width: min(228px,85%); aspect-ratio: .71;
          padding: 20px; overflow: hidden;
          box-shadow: inset 6px 0 7px rgba(0,0,0,.2), inset -1px 0 1px rgba(255,255,255,.16), 8px 12px 0 rgba(60,60,60,.18);
          transform: perspective(950px) rotateY(-5deg) rotateZ(-1deg);
        }
        .books-cover:before {
          content: ""; position: absolute;
          left: 6%; right: 4%; top: 13%; bottom: 17%;
          border: 1px solid rgba(255,255,255,.26);
          border-radius: 100% 100% 2px 2px; pointer-events: none;
        }
        .books-cover-top {
          color: rgba(255,255,255,.91); font-size: 13px;
          letter-spacing: .025em;
        }
        .books-cover-motif {
          align-self: center; color: rgba(255,255,255,.91);
          font-family: Arial, sans-serif;
          font-size: clamp(64px,8vw,98px); line-height: 1;
          text-shadow: 0 0 28px rgba(255,255,255,.12);
          -webkit-text-stroke: 0;
        }
        .books-cover-bottom { display: flex; flex-direction: column; gap: 8px; }
        .books-cover-bottom span, .books-cover-bottom small {
          color: #fff;
          font-family: "Malgun Gothic","Apple SD Gothic Neo",sans-serif;
          font-weight: 700; -webkit-text-stroke: 0;
          text-shadow: 0 1px 2px rgba(0,0,0,.26);
        }
        .books-cover-bottom span { font-size: clamp(14px,2vw,19px); line-height: 1.3; word-break: keep-all; }
        .books-cover-bottom small { font-size: 10px; font-weight: 500; }
        .books-cover-caption {
          z-index: 1; font-size: 12px; font-weight: 800;
          text-align: center; margin: 15px 0 0;
          font-family: "Malgun Gothic","Apple SD Gothic Neo",sans-serif;
          -webkit-text-stroke: 0;
        }
        .books-info { display: flex; flex-direction: column; padding: 14px 18px 17px; }
        .books-info-topline {
          display: flex; align-items: flex-start; justify-content: space-between;
          gap: 12px; flex-wrap: wrap; padding-bottom: 12px;
          border-bottom: 2px solid #888; font-size: 14px; font-weight: 800;
        }
        .books-detail-label { display: block; margin-top: 18px; font-size: 13px; }
        .books-info h3 {
          margin: 8px 0 5px; font-weight: 900;
          font-size: clamp(27px,3.3vw,40px); line-height: 1.15;
          font-family: "Malgun Gothic","Apple SD Gothic Neo",sans-serif;
          letter-spacing: -.04em; word-break: keep-all;
          -webkit-text-stroke: 0;
        }
        .books-author {
          margin: 0; font-family: "Malgun Gothic","Apple SD Gothic Neo",sans-serif;
          font-size: 12px; font-weight: 500; line-height: 1.5;
          -webkit-text-stroke: 0;
        }
        .books-rule { height: 1px; width: 100%; margin: 16px 0 0; background: #a5a5a5; }
        .books-why {
          margin: 7px 0 13px; font-family: "Malgun Gothic","Apple SD Gothic Neo",sans-serif;
          font-weight: 700; font-size: 15px; line-height: 1.65;
          letter-spacing: -.025em; word-break: keep-all; -webkit-text-stroke: 0;
        }
        .books-description {
          margin: 0 0 17px; font-family: "Malgun Gothic","Apple SD Gothic Neo",sans-serif;
          font-weight: 500; font-size: 12px; line-height: 1.85;
          word-break: keep-all; -webkit-text-stroke: 0;
        }
        .books-link {
          display: inline-flex; align-self: flex-start; align-items: center;
          gap: 14px; padding: 7px 12px;
          color: #111; background: #dfdfdf;
          border: 1px solid #777; box-shadow: inset 1px 1px 0 #fff, 2px 2px 0 #b5b5b5;
          font-family: "Malgun Gothic","Apple SD Gothic Neo",sans-serif;
          font-weight: 700; font-size: 12px; text-decoration: none;
          -webkit-text-stroke: 0;
        }
        .books-link:hover { background: #cacaca; }
        .books-info-bottom {
          margin-top: auto; padding-top: 18px;
          font-size: 13px; line-height: 1.2;
        }
        .books-footer {
          display: flex; justify-content: space-between; align-items: center;
          flex-wrap: wrap; gap: 12px;
          padding: 15px 4px 0;
        }
        .books-dots { display: flex; align-items: center; flex-wrap: wrap; gap: 7px; }
        .books-dot {
          min-width: 34px; height: 31px; display: grid; place-items: center;
          background: #e0e0e0; border: 1px solid #8b8b8b;
          box-shadow: inset 1px 1px 0 #fff, 2px 2px 0 #c0c0c0;
          color: #151515; font-size: 16px; font-weight: 900;
        }
        .books-dot:hover { background: #cecece; }
        .books-dot.active { background: #a0a0a0; color: #111; border-color: #4d4d4d; }
        .books-nav { display: flex; align-items: center; gap: 10px; }
        .books-nav button {
          display: grid; place-items: center;
          width: 35px; height: 31px;
          color: #111; background: #e0e0e0;
          border: 1px solid #8b8b8b;
          box-shadow: inset 1px 1px 0 #fff, 2px 2px 0 #c0c0c0;
          font-size: 22px; line-height: 1;
        }
        .books-nav button:hover { background: #cecece; }
        .books-nav span { font-size: 16px; font-weight: 900; }
        @media (max-width: 800px) {
          .books-content { padding: 17px; }
          .books-feature { grid-template-columns: minmax(0,.85fr) minmax(0,1.15fr); }
          .books-info { padding: 12px 13px; }
          .books-display { padding: 15px; }
          .books-cover { width: min(195px,90%); padding: 16px; }
        }
        @media (max-width: 650px) {
          .books-overlay { padding: 9px; }
          .books-window { max-height: calc(100dvh - 18px); box-shadow: 3px 4px 0 rgba(13,15,20,.55); }
          .books-titlebar-file, .books-editorial-strip span:last-child { display: none; }
          .books-editorial-strip { padding: 8px 12px; }
          .books-content { padding: 16px 12px 13px; }
          .books-intro { padding-bottom: 15px; gap: 8px; }
          .books-intro h2 { font-size: 35px; }
          .books-intro-counter strong { font-size: 29px; }
          .books-intro-counter span { font-size: 12px; }
          .books-feature { grid-template-columns: 1fr; gap: 12px; }
          .books-display { min-height: 236px; padding: 16px; }
          .books-cover { width: 142px; padding: 13px; }
          .books-cover-motif { font-size: 55px; }
          .books-cover-bottom span { font-size: 12px; }
          .books-cover-caption { margin-top: 9px; font-size: 10px; }
          .books-info-topline { padding-bottom: 8px; }
          .books-info h3 { font-size: 27px; }
          .books-detail-label { margin-top: 10px; }
          .books-rule { margin-top: 11px; }
          .books-description { margin-bottom: 13px; }
          .books-info-bottom { padding-top: 13px; }
          .books-footer { padding-top: 12px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .books-overlay, .books-window, .books-feature { animation: none !important; }
        }

        /* V12 / BOOK ARCHIVE: real covers, no imitation typography or illustration.
           Existing old-desktop UI remains unchanged. Only the physical book object differs. */
        .books-cover.books-cover-real {
          position: relative;
          display: block;
          isolation: isolate;
          width: min(246px, 89%);
          aspect-ratio: 0.705;
          padding: 0;
          overflow: visible;
          background: #d9d9d6;
          border: 1px solid rgba(43,43,43,.63);
          border-radius: 0 2px 2px 0;
          transform: perspective(1100px) rotateY(-4deg) rotateZ(-1deg);
          box-shadow:
            -5px 0 0 #b2b2b2,
            -7px 0 0 #6b6b6b,
            1px 1px 0 rgba(255,255,255,.65) inset,
            9px 12px 0 rgba(60,60,60,.15),
            18px 23px 28px rgba(0,0,0,.20);
          transition: transform .25s ease, box-shadow .25s ease;
        }
        .books-cover.books-cover-real:before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: 2;
          border: 0;
          border-radius: 0;
          pointer-events: none;
          background: linear-gradient(90deg, rgba(8,8,8,.20) 0%, rgba(255,255,255,.07) 4%, transparent 11%, transparent 85%, rgba(0,0,0,.05) 100%);
        }
        .books-cover.books-cover-real:after {
          content: "";
          position: absolute;
          top: 1px;
          bottom: 1px;
          right: -4px;
          width: 3px;
          background: repeating-linear-gradient(0deg,#dededb 0 2px,#aaa 2px 3px);
          box-shadow: 1px 0 0 #555;
        }
        .books-cover-real .books-cover-photo {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: contain;
          border-radius: 0 1px 1px 0;
          background: #efefed;
          -webkit-text-stroke: 0;
        }
        .books-display-window .books-display {
          background:
            radial-gradient(ellipse at 49% 43%, #f4f4f0 0%, #e4e4e2 61%, #d7d7d6 100%);
        }
        .books-display-window .books-cover-shadow {
          bottom: 19px;
          width: 57%;
          height: 19px;
          filter: blur(12px);
          background: rgba(0,0,0,.32);
        }
        .books-display-window .books-cover-caption {
          font-family: "Handjet", "Courier New", monospace;
          font-size: 14px;
          font-weight: 800;
          letter-spacing: .025em;
          -webkit-text-stroke: .1px currentColor;
          margin: 18px 0 0;
          text-align: center;
        }
        @media (max-width: 800px) {
          .books-cover.books-cover-real { width: min(205px, 92%); }
        }
        @media (max-width: 650px) {
          .books-cover.books-cover-real { width: 156px; }
          .books-display-window .books-display { min-height: 267px; padding: 15px 12px 12px; }
          .books-display-window .books-cover-caption { margin-top: 13px; font-size: 12px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .books-cover.books-cover-real { transition: none; }
        }

        /* ==============================================
           UH.. PLANTS — monochrome 90s botanic archive.
           All styling is scoped; RADIO / TV / BOOKS remain untouched.
        ============================================== */
        .plants-overlay {
          position: fixed;
          inset: 0;
          z-index: 230;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          background: rgba(13,14,23,.73);
          box-sizing: border-box;
          transition: opacity 120ms ease, visibility 120ms ease;
        }
        .plants-overlay.is-idle {
          opacity: 0;
          visibility: hidden;
          pointer-events: none;
        }
        .plants-window, .plants-window * { box-sizing: border-box; }
        .plants-window {
          width: min(950px, 100%);
          max-height: calc(100dvh - 40px);
          overflow-y: auto;
          background: #e9e9e6;
          border: 3px solid #3b3b3b;
          outline: 1px solid #a3a3a3;
          box-shadow: 4px 4px 0 #919191, 9px 9px 0 rgba(20,20,20,.8), 0 28px 90px rgba(0,0,0,.42);
          color: #181818;
          scrollbar-width: thin;
          font-family: "Handjet", "Malgun Gothic", monospace;
          font-variation-settings: "ELSH" 4.5, "ELGR" 1;
          -webkit-tap-highlight-color: transparent;
        }
        .plants-window button { font-family: inherit; cursor: pointer; }
        .plants-window button:focus:not(:focus-visible) { outline: none; }
        .plants-window button:focus-visible, .plants-window a:focus-visible {
          outline: 2px solid #171717; outline-offset: 2px;
        }
        .plants-titlebar {
          display: flex; align-items: center; justify-content: space-between;
          gap: 12px; min-height: 41px; padding: 5px 8px 5px 14px;
          border-bottom: 3px double #444;
          background: repeating-linear-gradient(0deg,#dfdfdf 0 3px,#d1d1d1 3px 4px);
          box-shadow: inset 1px 1px 0 #f9f9f9;
          color: #181818;
          font-size: 19px; font-weight: 900;
        }
        .plants-titlebar-brand { display: flex; align-items: center; gap: 8px; min-width: 0; }
        .plants-titlebar-indicator { width: 10px; height: 10px; border: 1px solid #444; background: #d0d0d0; }
        .plants-titlebar-file { font-size: 14px; font-weight: 750; white-space: nowrap; }
        .plants-close {
          width: 26px; height: 26px; display: grid; place-items: center;
          flex-shrink: 0; background: #e8e8e8;
          border: 1px solid #555; box-shadow: inset 1px 1px 0 #fff, 1px 1px 0 #999;
          font-size: 25px; line-height: 1; color: #161616;
        }
        .plants-close:hover { background: #d1d1d1; }
        .plants-editorial-strip {
          display: flex; justify-content: space-between; gap: 12px;
          padding: 8px 19px; background: #f3f3f0;
          border-bottom: 1px solid #b5b5b5;
          font-size: 14px; font-weight: 800; letter-spacing: .02em;
        }
        .plants-content { padding: 22px 24px 15px; }
        .plants-intro {
          display: flex; justify-content: space-between; gap: 16px; align-items: flex-end;
          border-bottom: 2px solid #444; padding-bottom: 17px;
        }
        .plants-eyebrow { font-size: 15px; font-weight: 800; letter-spacing: .06em; }
        .plants-intro h2 {
          margin: 8px 0 6px; font-size: clamp(32px,4vw,48px);
          line-height: .91; letter-spacing: -.015em; font-weight: 900;
        }
        .plants-intro h2 em { font-style: normal; font-weight: 850; }
        .plants-intro p { margin: 10px 0 0; font-size: 17px; font-weight: 700; }
        .plants-intro-stamp {
          display: flex; flex-direction: column; align-items: center;
          flex-shrink: 0; padding: 8px 12px;
          border: 1px solid #777; background: #dadad8; line-height: 1.05;
          transform: rotate(2deg);
        }
        .plants-intro-stamp span { font-size: 12px; font-weight: 850; }
        .plants-intro-stamp strong { font-size: 42px; font-weight: 900; }
        .plants-feature {
          display: grid;
          grid-template-columns: minmax(0,.95fr) minmax(0,1.05fr);
          gap: 24px; padding: 20px 0;
        }
        .plants-photo-window {
          min-width: 0; align-self: start;
          border: 2px solid #555; background: #d2d2d2;
          box-shadow: 3px 3px 0 #b0b0b0, 6px 6px 0 rgba(0,0,0,.26);
        }
        .plants-photo-window-bar {
          min-height: 26px; display: flex; align-items: center;
          justify-content: space-between; padding: 2px 8px;
          border-bottom: 2px solid #555;
          background: #d1d1d1; font-size: 14px; font-weight: 850;
        }
        .plants-photo-stage {
          position: relative; width: 100%; height: clamp(265px,31vw,365px);
          overflow: hidden;
          background: repeating-linear-gradient(45deg,#c3c3c3 0 8px,#cdcdcd 8px 16px);
        }
        .plants-photo-stage img {
          display: block; width: 100%; height: 100%; object-fit: cover;
          object-position: center; filter: saturate(.89) contrast(1.02);
        }
        .plants-photo-scan {
          position: absolute; inset: 0; pointer-events: none; opacity: .16;
          background: repeating-linear-gradient(0deg,transparent 0 3px,rgba(0,0,0,.15) 3px 4px);
        }
        .plants-photo-counter {
          position: absolute; left: 9px; bottom: 8px;
          background: rgba(238,238,235,.92); padding: 3px 7px;
          border: 1px solid rgba(20,20,20,.63);
          font-size: 13px; font-weight: 900;
        }
        .plants-photo-credit {
          display: flex; flex-direction: column; gap: 2px;
          padding: 5px 8px; background: #e0e0df;
          border-top: 1px solid #777; font-size: 12px; font-weight: 750;
          overflow-wrap: anywhere;
        }
        .plants-photo-credit a { color: #222; text-decoration: underline; text-underline-offset: 2px; }
        .plants-detail { min-width: 0; display: flex; flex-direction: column; }
        .plants-detail-topline {
          display: flex; justify-content: space-between; gap: 12px;
          font-size: 13px; font-weight: 800; letter-spacing: .025em;
        }
        .plants-detail h3 {
          margin: 13px 0 1px; font-size: clamp(36px,4.4vw,50px);
          font-weight: 900; line-height: 1; letter-spacing: -.005em;
        }
        .plants-detail h3 span { font-size: .53em; font-family: "Malgun Gothic",sans-serif; font-weight: 700; }
        .plants-latin { margin: 4px 0 0; font-size: 15px; font-style: italic; font-weight: 750; }
        .plants-rule { height: 1px; background: #777; margin: 13px 0; }
        .plants-meaning { display: flex; flex-direction: column; gap: 3px; }
        .plants-meaning > span { font-size: 14px; font-weight: 850; }
        .plants-meaning strong { font: 800 23px/1.3 "Malgun Gothic","Apple SD Gothic Neo",sans-serif; letter-spacing: -.04em; }
        .plants-meaning small { font-size: 13px; font-weight: 750; }
        .plants-quote {
          margin-top: 13px; padding: 13px 15px 12px;
          background: #d7d7d7; border: 1px solid #8d8d8d;
          box-shadow: inset 1px 1px 0 #eee;
        }
        .plants-quote span { display: block; font-size: 13px; font-weight: 850; }
        .plants-quote strong {
          display: block; margin: 6px 0 5px;
          font-size: 25px; line-height: 1.05; font-weight: 900;
        }
        .plants-quote p { margin: 0; font: 500 12px/1.65 "Malgun Gothic",sans-serif; word-break: keep-all; }
        .plants-care-heading { margin-top: 14px; font-size: 14px; font-weight: 900; }
        .plants-care-grid { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); border: 1px solid #888; margin-top: 6px; }
        .plants-care-grid > div { padding: 8px; min-width: 0; background: #ededeb; }
        .plants-care-grid > div + div { border-left: 1px solid #999; }
        .plants-care-grid span { display: block; margin-bottom: 6px; font-size: 14px; font-weight: 900; }
        .plants-care-grid strong {
          display: block; font: 600 11px/1.55 "Malgun Gothic",sans-serif;
          word-break: keep-all;
        }
        .plants-care-tip { margin: 8px 0 0; font: 500 11px/1.6 "Malgun Gothic",sans-serif; word-break: keep-all; }
        .plants-chooser-heading { display: flex; justify-content: space-between; gap: 10px; border-top: 2px solid #555; padding: 9px 0 7px; font-size: 14px; font-weight: 900; }
        .plants-chooser { display: grid; grid-template-columns: repeat(3,minmax(0,1fr)); gap: 8px; }
        .plants-choice {
          display: flex; align-items: center; gap: 10px; text-align: left;
          min-width: 0; min-height: 53px; padding: 8px;
          border: 1px solid #777; background: #ededeb; color: #1b1b1b;
          box-shadow: inset 1px 1px 0 #fff, 2px 2px 0 #b7b7b7;
        }
        .plants-choice:hover { background: #dedede; }
        .plants-choice.active { background: #bfc0c0; border-color: #444; }
        .plants-choice-number { font-size: 19px; font-weight: 900; }
        .plants-choice-label { display: flex; flex-direction: column; gap: 2px; flex: 1; min-width: 0; }
        .plants-choice-label strong { font-size: 22px; line-height: .95; font-weight: 900; }
        .plants-choice-label small { font: 700 11px "Malgun Gothic",sans-serif; }
        .plants-choice-mark { font-size: 17px; flex-shrink: 0; }
        .plants-footer {
          display: flex; align-items: center; justify-content: space-between; gap: 16px;
          border-top: 1px solid #a1a1a1; padding-top: 12px; margin-top: 16px;
        }
        .plants-footer-message { display: flex; flex-direction: column; gap: 3px; }
        .plants-footer-message strong { font-size: 20px; line-height: 1.1; font-weight: 900; }
        .plants-footer-message span { font: 500 10px/1.35 "Malgun Gothic",sans-serif; }
        .plants-nav { display: flex; align-items: center; gap: 12px; font-size: 17px; font-weight: 900; white-space: nowrap; }
        .plants-nav button { width: 31px; height: 31px; border: 1px solid #555; box-shadow: inset 1px 1px 0 #fff,1px 1px 0 #aaa; background: #e5e5e5; font-size: 25px; color: #111; }
        .plants-nav button:hover { background: #c9c9c9; }
        @media(max-width:740px) {
          .plants-overlay { padding: 9px; }
          .plants-window { max-height: calc(100dvh - 18px); box-shadow: 3px 4px 0 rgba(15,15,15,.68); }
          .plants-titlebar-file, .plants-editorial-strip span:last-child { display: none; }
          .plants-content { padding: 16px 15px 14px; }
          .plants-intro-stamp { display: none; }
          .plants-feature { grid-template-columns: 1fr; gap: 16px; padding: 15px 0; }
          .plants-photo-stage { height: 260px; }
          .plants-detail h3 { font-size: 41px; }
          .plants-chooser { gap: 4px; }
          .plants-choice { padding: 6px; gap: 5px; min-height: 48px; }
          .plants-choice-label strong { font-size: 18px; }
          .plants-choice-label small { font-size: 9px; }
          .plants-choice-number { font-size: 16px; }
          .plants-choice-mark { display: none; }
          .plants-footer { flex-wrap: wrap; }
        }
        @media(max-width:380px) {
          .plants-chooser { grid-template-columns: 1fr; }
          .plants-choice { min-height: 36px; }
          .plants-choice-mark { display: block; }
        }
        @media(prefers-reduced-motion:reduce) {
          .plants-overlay { transition: none; }
        }

        /* ANIMATIONS */
        @keyframes open {
          from {
            clip-path: circle(0% at 50% 70%);
          }
          to {
            clip-path: circle(160% at 50% 70%);
          }
        }

        @keyframes breathe {
          0% { opacity: 0.15; }
          40% { opacity: 1; }
          70% { opacity: 0.85; }
          100% { opacity: 0.15; }
        }

        @keyframes cloudDrift {
          from {
            transform: translate(-16px, 5px) scale(0.97);
          }
          to {
            transform: translate(24px, -12px) scale(1.06);
          }
        }

        @keyframes cloudTwinkle {
          0%, 100% {
            opacity: 0.15;
            transform: scale(0.65);
          }
          45% {
            opacity: 1;
            transform: scale(1.32);
          }
          72% {
            opacity: 0.5;
            transform: scale(0.95);
          }
        }

        @keyframes forestBreath {
          from {
            opacity: 0.22;
            transform: scale(0.96);
          }
          to {
            opacity: 1;
            transform: scale(1.08);
          }
        }

        @keyframes forestFloat {
          0%, 100% {
            opacity: 0.12;
            transform: translate(0,12px) scale(0.7);
          }
          35% {
            opacity: 1;
            transform: translate(9px,-12px) scale(1.2);
          }
          70% {
            opacity: 0.75;
            transform: translate(-7px,-31px) scale(0.95);
          }
        }

        @keyframes iceSweep {
          0% {
            stroke-dashoffset: 720;
            opacity: 0;
          }
          16% {
            opacity: 0.95;
          }
          75% {
            opacity: 0.85;
          }
          100% {
            stroke-dashoffset: -720;
            opacity: 0;
          }
        }

        @keyframes habitatLabelIn {
          from {
            opacity: 0;
            transform: translateY(5px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes worldMenuAppear {
          from {
            opacity: 0;
            transform: translateY(-6px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* MOBILE */
        @media (max-width: 640px) {
          .world-menu {
            top: 16px;
            right: 16px;
          }
          .habitat-travel-name {
            bottom: 11%;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .world-video.is-traveling,
          .habitat-travel-vignette,
          .habitat-travel-name {
            transition-duration: 0.01ms !important;
            animation-duration: 0.01ms !important;
          }
          .hoom-passage, .hoom-passage *,
          .elemental-passage, .elemental-passage * {
            animation: none !important;
            transition: none !important;
          }
          .cloud-life,
          .forest-life,
          .glacier-life,
          .habitat-paint,
          .cloud-mist,
          .cloud-twinkle,
          .forest-breath,
          .forest-mote,
          .forest-mote-halo,
          .glacier-breath,
          .ice-ribbon,
          .ice-star,
          .habitat-label {
            transition: none !important;
            animation: none !important;
          }
        }
      `}</style>
    </>
  );
}
