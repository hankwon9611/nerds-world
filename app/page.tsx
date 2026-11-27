
"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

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
    coverStart: "#5a7892",
    coverEnd: "#b4b0bf",
    motif: "☆",
    url: "https://www.yes24.com/product/goods/348984",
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
  const habitatTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const habitatTravelLockRef = useRef(false);

  // A measured, atmospheric trip for every habitat (HOOM stays untouched).
  const HOOM_PASSAGE_MS = 3900;
  const OTHER_PASSAGE_MS = 3800;


  /* LANDING / MAIN */
  const [showGlow, setShowGlow] = useState(false);
  const [expanding, setExpanding] = useState(false);
  const [opened, setOpened] = useState(false);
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


  /* =========================================
     SESSION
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

  // Preload destination scenery to prevent a flash during the scene reveal.
  useEffect(() => {
    ["/hoom.webp", "/zizi.webp", "/woom.webp"].forEach((src) => {
      const scene = new window.Image();
      scene.src = src;
    });
  }, []);

  /* LANDING GLOW */
  useEffect(() => {
    if (opened) return;

    const timer = setTimeout(() => {
      setShowGlow(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, [opened]);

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
    if (!showRadio && !showTV && !showBooks && !selectedHabitat) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setShowRadio(false);
        setShowTV(false);
        setShowBooks(false);
        setSelectedHabitat(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [showRadio, showTV, showBooks, selectedHabitat]);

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

    // Allow the original-size artwork to paint before scaling.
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

  const handleEnterMain = () => {
    if (expanding || opened) return;

    setShowRadio(false);
    setShowTV(false);
    setShowBooks(false);
    setShowMenu(false);
    setShowPlay(false);
    setShowShop(false);
    setSelectedHabitat(null);
    setActiveHabitat(null);
    setExpanding(true);

    sessionStorage.setItem("entered", "true");

    setTimeout(() => {
      setOpened(true);
      setExpanding(false);
    }, 3000);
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

    setOpened(false);
    setExpanding(false);
    setShowGlow(false);
    setShowMessage(false);
    setShowRadio(false);
    setShowTV(false);
    setShowBooks(false);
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

          {showGlow && <div className="landing-glow" />}

          {!expanding && (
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
                onClick={() => { setShowTV(false); setShowBooks(false); setShowRadio(true); }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setShowTV(false); setShowBooks(false); setShowRadio(true);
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
                onClick={() => { setShowRadio(false); setShowBooks(false); setShowTV(true); }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setShowRadio(false); setShowBooks(false); setShowTV(true);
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
                  setShowBooks(true);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setShowRadio(false);
                    setShowTV(false);
                    setShowBooks(true);
                  }
                }}
              />
              </g>
            </svg>
          )}

          {/* PORTAL */}
          {!expanding && (
            <button
              type="button"
              className="click-area"
              onClick={handleEnterMain}
              aria-label="Enter main page"
            />
          )}

          {/* PORTAL ANIMATION */}
          {expanding && (
            <div className="portal">
              <div className="portal-main" />
            </div>
          )}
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
            <img
              ref={worldImageRef}
              src="/main.webp"
              alt="어쩜쩜의 구름, 숲, 빙하 서식지"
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
          {/* Match the scene beneath the artwork if the browser viewport is unusually tall. */}
          <div className="habitat-travel-backfill" aria-hidden="true" />
          <img
            className="habitat-travel-image"
            src="/main.webp"
            alt={`Approaching ${HABITAT_CAMERA[travelHabitat].name} habitat`}
            style={{
              left: travelFrame.left,
              top: travelFrame.top,
              width: travelFrame.width,
              height: travelFrame.height,
              transform: travelZoomed
                ? `translate3d(${travelFrame.dx}px, ${travelFrame.dy}px, 0) scale(${travelFrame.scale})`
                : "translate3d(0, 0, 0) scale(1)",
            }}
          />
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

      {showRadio && (
        <div
          className="radio-overlay"
          onClick={() => setShowRadio(false)}
        >
          <section
            className="radio-window"
            role="dialog"
            aria-modal="true"
            aria-label="UH Radio player"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="radio-header">
              <div>
                <div className="radio-eyebrow">
                  YOUR PRIVATE FREQUENCY
                </div>
                <h2>uh.. radio</h2>
              </div>

              <button
                type="button"
                className="radio-close"
                onClick={() => setShowRadio(false)}
                aria-label="Close radio"
              >
                ×
              </button>
            </div>

            <div className="radio-cover">
              <div className="radio-cover-small">
                VOL. 001
              </div>

              <div className="radio-cover-title">
                아무것도
                <br />
                아닌 날.
              </div>

              <div className="radio-cover-bottom">
                A ROOM OF MY OWN
              </div>
            </div>

            <div className="radio-now">
              <span>
                NOW PLAYING —{" "}
                {String(trackIndex + 1).padStart(2, "0")}
                /03
              </span>

              <strong>
                {PLAYLIST[trackIndex].title}
              </strong>

              <span>
                {PLAYLIST[trackIndex].artist}
              </span>
            </div>

            <div className="radio-progress">
              <input
                type="range"
                min={0}
                max={duration || 1}
                step={0.1}
                value={Math.min(
                  currentTime,
                  duration || 1
                )}
                onChange={(e) =>
                  handleSeek(Number(e.target.value))
                }
                aria-label="Seek audio"
              />

              <div className="radio-times">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>

            <div className="radio-controls">
              <button
                type="button"
                onClick={() => skipTrack(-1)}
                aria-label="Previous track"
              >
                ◀◀
              </button>

              <button
                type="button"
                className="radio-play"
                onClick={togglePlay}
                aria-label={isPlaying ? "Pause" : "Play"}
              >
                {isPlaying ? "Ⅱ" : "▶"}
              </button>

              <button
                type="button"
                onClick={() => skipTrack(1)}
                aria-label="Next track"
              >
                ▶▶
              </button>
            </div>

            <div className="radio-volume">
              <span>VOL</span>

              <input
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={volume}
                onChange={(e) =>
                  handleVolume(Number(e.target.value))
                }
                aria-label="Volume"
              />
            </div>

            <div className="radio-divider" />

            <div className="radio-list-title">
              THIS MONTH&apos;S SELECTION
            </div>

            <div className="radio-track-list">
              {PLAYLIST.map((track, index) => (
                <button
                  type="button"
                  className={
                    index === trackIndex
                      ? "radio-track active"
                      : "radio-track"
                  }
                  key={track.file}
                  onClick={() => playTrack(index)}
                >
                  <span className="radio-track-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="radio-track-info">
                    <strong>{track.title}</strong>
                    <small>{track.artist}</small>
                  </span>

                  <span className="radio-track-icon">
                    {index === trackIndex && isPlaying
                      ? "Ⅱ"
                      : "▶"}
                  </span>
                </button>
              ))}
            </div>

            {audioError && (
              <p className="radio-error">
                {audioError}
              </p>
            )}

            <div className="radio-footer">
              SOMEWHERE TO BE, WITHOUT HAVING
              TO BE ANYTHING.
            </div>
          </section>
        </div>
      )}

      {/* =====================================
          UH.. TV
      ===================================== */}

      {showTV && (
        <div
          className="tv-overlay"
          onClick={() => setShowTV(false)}
        >
          <section
            className="tv-window"
            role="dialog"
            aria-modal="true"
            aria-label="UH TV movie recommendations"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="tv-topbar">
              <div>
                <div className="tv-kicker">
                  CHANNEL 001 · FILMS FOR THE HEART
                </div>

                <h2>uh.. tv</h2>

                <p>
                  오늘 밤, 잠깐 쉬어가도 괜찮아.
                </p>
              </div>

              <button
                type="button"
                className="tv-close"
                onClick={() => setShowTV(false)}
                aria-label="Close TV"
              >
                ×
              </button>
            </div>

            <div className="tv-screen">
              <div className="tv-screen-label">
                TONIGHT&apos;S COMFORT FILMS — 3 PICKS
              </div>

              <div className="movie-grid">
                {MOVIES.map((movie, index) => (
                  <article
                    className="movie-card"
                    key={movie.title}
                  >
                    <div className="movie-poster-frame">
                      <img
                        src={movie.poster}
                        alt={`${movie.korean} 공식 영화 포스터`}
                        loading="lazy"
                      />
                    </div>

                    <div className="movie-number">
                      0{index + 1} / 03
                    </div>

                    <h3>{movie.title}</h3>

                    <div className="movie-subtitle">
                      {movie.korean} · {movie.year}
                    </div>

                    <p>{movie.note}</p>
                  </article>
                ))}
              </div>

              <div className="tv-screen-footer">
                CURATED WITH LOVE, UH..
              </div>
            </div>

            <div className="tv-bottom">
              <span>UH.. BROADCASTING SYSTEM</span>
              <span>● STANDBY</span>
            </div>
          </section>
        </div>
      )}

      {/* =====================================
          UH.. BOOKS — THE LITTLE LIBRARY
      ===================================== */}

      {showBooks && (
        <div
          className="books-overlay"
          onClick={() => setShowBooks(false)}
        >
          <section
            className="books-window"
            role="dialog"
            aria-modal="true"
            aria-label="UH Books recommendations"
            onClick={(e) => e.stopPropagation()}
          >
            <header className="books-topbar">
              <div>
                <div className="books-eyebrow">A LITTLE SOMETHING TO READ</div>
                <h2>uh.. books</h2>
                <p>어쩌다 손이 가는 책 다섯 권.</p>
              </div>
              <button
                type="button"
                className="books-close"
                onClick={() => setShowBooks(false)}
                aria-label="Close books"
              >
                ×
              </button>
            </header>

            <div className="books-feature" key={bookIndex}>
              <div className="books-display">
                <div className="books-cover-shadow" />
                <div
                  className="books-cover"
                  style={{
                    background: `linear-gradient(152deg, ${BOOKS[bookIndex].coverStart}, ${BOOKS[bookIndex].coverEnd})`,
                  }}
                >
                  <div className="books-cover-top">UH.. LIBRARY / 00{bookIndex + 1}</div>
                  <div className="books-cover-motif" aria-hidden="true">{BOOKS[bookIndex].motif}</div>
                  <div className="books-cover-bottom">
                    <span>{BOOKS[bookIndex].title}</span>
                    <small>{BOOKS[bookIndex].author}</small>
                  </div>
                </div>
                <p className="books-cover-caption">ILLUSTRATIVE COVER · 실제 표지 아님</p>
              </div>

              <div className="books-info">
                <div className="books-info-topline">
                  <span>0{bookIndex + 1} / 0{BOOKS.length}</span>
                  <span>{BOOKS[bookIndex].mood}</span>
                </div>
                <h3>{BOOKS[bookIndex].title}</h3>
                <p className="books-author">{BOOKS[bookIndex].author}</p>
                <div className="books-rule" />
                <p className="books-why">“{BOOKS[bookIndex].line}”</p>
                <p className="books-description">{BOOKS[bookIndex].about}</p>
                <a
                  href={BOOKS[bookIndex].url}
                  className="books-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  책 자세히 보기 <span aria-hidden="true">↗</span>
                </a>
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
                  />
                ))}
              </div>
              <div className="books-nav">
                <button
                  type="button"
                  onClick={() => setBookIndex(i => (i - 1 + BOOKS.length) % BOOKS.length)}
                  aria-label="Previous book"
                >←</button>
                <span>{String(bookIndex + 1).padStart(2, "0")} / {String(BOOKS.length).padStart(2, "0")}</span>
                <button
                  type="button"
                  onClick={() => setBookIndex(i => (i + 1) % BOOKS.length)}
                  aria-label="Next book"
                >→</button>
              </div>
            </footer>
          </section>
        </div>
      )}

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

        @media (prefers-reduced-motion: reduce) {
          .room-hover-aura {
            transition: none;
          }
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
          animation: open 3s cubic-bezier(0.4, 0, 0.2, 1) forwards;
          pointer-events: none;
          z-index: 20;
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
          z-index: 115;
          background: #19132c;
          overflow: hidden;
          isolation: isolate;
        }

        .habitat-travel-image {
          position: absolute;
          display: block;
          max-width: none;
          object-fit: fill;
          transform-origin: 0 0;
          will-change: transform;
          transition: transform 1550ms cubic-bezier(.22, 1, .36, 1);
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
        .habitat-travel.is-hoom .habitat-travel-image {
          transition: transform 3600ms cubic-bezier(.18, .62, .31, 1), filter 2800ms ease;
        }

        .habitat-travel.is-hoom.is-moving .habitat-travel-image {
          filter: blur(2px) saturate(1.12);
        }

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
        .habitat-travel-backfill {
          position: absolute;
          inset: -5%;
          background: url("/main.webp") center top / cover no-repeat;
          filter: blur(30px) saturate(.9);
          opacity: .86;
          transform: scale(1.08);
        }
        .habitat-travel.is-zizi .habitat-travel-image,
        .habitat-travel.is-woom .habitat-travel-image {
          transition: transform 3550ms cubic-bezier(.18, .62, .31, 1), filter 2450ms ease;
        }
        .habitat-travel.is-zizi.is-moving .habitat-travel-image {
          filter: blur(2px) saturate(1.13);
        }
        .habitat-travel.is-woom.is-moving .habitat-travel-image {
          filter: blur(2px) saturate(1.05);
        }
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

        /* RADIO */
        .radio-overlay {
          position: fixed;
          inset: 0;
          z-index: 200;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
          box-sizing: border-box;
          background: rgba(4,7,12,0.78);
          backdrop-filter: blur(7px);
        }

        .radio-window,
        .radio-window * {
          box-sizing: border-box;
        }

        .radio-window {
          width: 100%;
          max-width: 420px;
          max-height: calc(100dvh - 40px);
          overflow-y: auto;
          padding: 25px;
          background: #1c222a;
          border: 1px solid #49525c;
          box-shadow: 0 25px 80px rgba(0,0,0,0.65);
          color: #e8e4dc;
          font-family: Arial, sans-serif;
        }

        .radio-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 22px;
        }

        .radio-eyebrow {
          font-size: 9px;
          letter-spacing: 0.18em;
          color: #a2acb7;
          margin-bottom: 5px;
        }

        .radio-header h2 {
          font-weight: 400;
          font-size: 26px;
          letter-spacing: -0.04em;
          margin: 0;
        }

        .radio-close {
          color: #d5d0c7;
          font-size: 27px;
          cursor: pointer;
        }

        .radio-cover {
          aspect-ratio: 1.8;
          padding: 20px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          background:
            radial-gradient(
              circle at 70% 25%,
              #6c7287,
              transparent 48%
            ),
            linear-gradient(
              135deg,
              #343e54,
              #1d2639 58%,
              #101820
            );
        }

        .radio-cover-small,
        .radio-cover-bottom {
          font-size: 9px;
          letter-spacing: 0.17em;
          color: #d6d9e3;
        }

        .radio-cover-title {
          font-size: 29px;
          line-height: 1.2;
          font-weight: 400;
          letter-spacing: -0.06em;
        }

        .radio-now {
          margin-top: 22px;
          display: flex;
          flex-direction: column;
          gap: 5px;
        }

        .radio-now span {
          font-size: 10px;
          color: #9da8b4;
          letter-spacing: 0.08em;
        }

        .radio-now strong {
          font-weight: 500;
          font-size: 19px;
          margin-top: 5px;
        }

        .radio-progress {
          margin-top: 20px;
        }

        .radio-progress input,
        .radio-volume input {
          width: 100%;
          accent-color: #c6d4e1;
          cursor: pointer;
        }

        .radio-times {
          display: flex;
          justify-content: space-between;
          font-size: 10px;
          color: #9da8b4;
          margin-top: 5px;
        }

        .radio-controls {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 28px;
          margin-top: 15px;
        }

        .radio-controls button {
          color: #e6e2dc;
          cursor: pointer;
          font-size: 13px;
        }

        .radio-controls .radio-play {
          width: 52px;
          height: 52px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: #e5e2d9;
          color: #1b222a;
          font-size: 20px;
        }

        .radio-volume {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-top: 21px;
          font-size: 10px;
          color: #aeb8c4;
        }

        .radio-volume input {
          flex: 1;
        }

        .radio-divider {
          height: 1px;
          background: #424b55;
          margin: 25px 0 19px;
        }

        .radio-list-title {
          font-size: 10px;
          letter-spacing: 0.13em;
          color: #aeb8c4;
          margin-bottom: 12px;
        }

        .radio-track-list {
          display: flex;
          flex-direction: column;
        }

        .radio-track {
          display: flex;
          align-items: center;
          width: 100%;
          text-align: left;
          padding: 12px 8px;
          border-bottom: 1px solid #343c46;
          color: #dadde0;
          cursor: pointer;
          gap: 15px;
        }

        .radio-track:hover,
        .radio-track.active {
          background: #303c4b;
        }

        .radio-track-number {
          font-size: 11px;
          color: #9ca9b8;
        }

        .radio-track-info {
          display: flex;
          flex-direction: column;
          gap: 4px;
          flex: 1;
        }

        .radio-track-info strong {
          font-weight: 400;
          font-size: 13px;
        }

        .radio-track-info small {
          color: #aab5c0;
          font-size: 11px;
        }

        .radio-track-icon {
          font-size: 11px;
          color: #d5dfe9;
        }

        .radio-error {
          color: #e5b0aa;
          font-size: 11px;
          line-height: 1.6;
        }

        .radio-footer {
          margin-top: 25px;
          text-align: center;
          color: #8794a2;
          font-size: 9px;
          letter-spacing: 0.09em;
        }

        /* TV */
        .tv-overlay {
          position: fixed;
          inset: 0;
          z-index: 210;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          background: rgba(3,7,12,0.83);
          backdrop-filter: blur(7px);
          box-sizing: border-box;
        }

        .tv-window,
        .tv-window * {
          box-sizing: border-box;
        }

        .tv-window {
          width: min(940px, 100%);
          max-height: calc(100dvh - 40px);
          overflow-y: auto;
          padding: 24px;
          color: #e5e5de;
          font-family: Arial, sans-serif;
          background: #1a2025;
          border: 2px solid #4e5558;
          border-radius: 15px;
          box-shadow:
            0 30px 100px rgba(0,0,0,0.75),
            inset 0 1px 0 rgba(255,255,255,0.08);
        }

        .tv-topbar {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          padding: 0 5px 20px;
        }

        .tv-kicker {
          font-size: 10px;
          letter-spacing: 0.15em;
          color: #a6b6c0;
          margin-bottom: 7px;
        }

        .tv-topbar h2 {
          font-size: 32px;
          letter-spacing: -0.05em;
          font-weight: 400;
          margin: 0;
        }

        .tv-topbar p {
          margin: 8px 0 0;
          font-size: 13px;
          color: #b2b9bc;
        }

        .tv-close {
          font-size: 30px;
          line-height: 1;
          color: #d5d6d0;
          cursor: pointer;
          padding: 0 6px;
        }

        .tv-screen {
          background: #10171d;
          border: 7px solid #353c41;
          border-radius: 24px;
          padding: 22px 22px 12px;
          box-shadow:
            inset 0 5px 24px rgba(0,0,0,0.5);
        }

        .tv-screen-label {
          margin-bottom: 17px;
          text-align: center;
          font-size: 10px;
          letter-spacing: 0.18em;
          color: #aab6b8;
        }

        .movie-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0,1fr));
          gap: 22px;
        }

        .movie-card {
          min-width: 0;
        }

        .movie-poster-frame {
          width: 100%;
          aspect-ratio: 2 / 3;
          overflow: hidden;
          background: #27333b;
          border: 1px solid #46515a;
          box-shadow: 0 8px 25px rgba(0,0,0,0.25);
        }

        .movie-poster-frame img {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
        }

        .movie-number {
          margin-top: 12px;
          font-size: 10px;
          color: #8ea6ae;
          letter-spacing: 0.1em;
        }

        .movie-card h3 {
          font-size: 19px;
          font-weight: 400;
          letter-spacing: -0.02em;
          margin: 6px 0 3px;
        }

        .movie-subtitle {
          font-size: 11px;
          color: #9daeb6;
        }

        .movie-card p {
          font-size: 12px;
          line-height: 1.6;
          color: #c4cbc8;
          margin: 11px 0 0;
          word-break: keep-all;
        }

        .tv-screen-footer {
          text-align: right;
          margin-top: 19px;
          font-size: 9px;
          letter-spacing: 0.14em;
          color: #778e97;
        }

        .tv-bottom {
          display: flex;
          justify-content: space-between;
          margin-top: 16px;
          padding: 0 6px;
          font-size: 9px;
          letter-spacing: 0.14em;
          color: #8e989b;
        }

        .tv-bottom span:last-child {
          color: #a1c8b9;
        }

        /* =====================================
           UH.. BOOKS — window inside MY ROOM
        ===================================== */
        .books-overlay {
          position: fixed;
          inset: 0;
          z-index: 220;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 22px;
          background: rgba(8, 10, 20, 0.76);
          backdrop-filter: blur(9px);
          -webkit-backdrop-filter: blur(9px);
          box-sizing: border-box;
        }
        .books-window, .books-window * { box-sizing: border-box; }
        .books-window {
          width: min(870px, 100%);
          max-height: calc(100dvh - 44px);
          overflow-y: auto;
          border: 1px solid rgba(228, 217, 205, 0.38);
          border-radius: 11px;
          background: #232a2e;
          color: #f6f0e7;
          box-shadow: 0 26px 94px rgba(0,0,0,0.53);
          padding: clamp(20px, 4vw, 38px);
          font-family: Arial, sans-serif;
        }
        .books-window button, .books-window a { cursor: pointer; }
        .books-topbar {
          display: flex;
          justify-content: space-between;
          align-items: start;
          gap: 16px;
          padding-bottom: 21px;
          border-bottom: 1px solid rgba(255,255,255,0.18);
        }
        .books-eyebrow {
          color: #a6b1ae;
          font-size: 10px;
          letter-spacing: 0.21em;
        }
        .books-topbar h2 {
          font-size: clamp(26px, 4.3vw, 39px);
          font-weight: 400;
          letter-spacing: -0.055em;
          margin: 7px 0 7px;
        }
        .books-topbar p {
          margin: 0;
          font-size: 12px;
          color: #b6bcbc;
        }
        .books-close {
          color: #f7f0e9;
          font-size: 30px;
          line-height: 1;
          padding: 1px 6px;
          opacity: 0.82;
        }
        .books-close:hover { opacity: 1; }
        .books-feature {
          display: grid;
          grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
          align-items: center;
          gap: clamp(22px, 6vw, 60px);
          padding: clamp(22px, 4vw, 38px) 0;
          animation: booksPageIn 260ms ease both;
        }
        @keyframes booksPageIn {
          from { opacity: 0; transform: translateY(5px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .books-display { position: relative; display: flex; flex-direction: column; align-items: center; }
        .books-cover-shadow {
          position: absolute;
          bottom: 27px;
          width: 72%;
          height: 20px;
          filter: blur(11px);
          background: rgba(0,0,0,0.45);
          border-radius: 50%;
        }
        .books-cover {
          width: min(252px, 100%);
          aspect-ratio: 0.71;
          position: relative;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          isolation: isolate;
          padding: clamp(16px, 2.8vw, 24px);
          overflow: hidden;
          box-shadow: inset 7px 0 8px rgba(0,0,0,0.24), inset -2px 0 1px rgba(255,255,255,0.12), 14px 22px 30px rgba(0,0,0,0.3);
          border-radius: 2px 6px 6px 2px;
          transform: perspective(950px) rotateY(-7deg) rotateZ(-1deg);
        }
        .books-cover:before {
          content: "";
          position: absolute;
          left: 6%; right: 4%; top: 13%; bottom: 17%;
          border: 1px solid rgba(255,255,255,0.26);
          border-radius: 100% 100% 2px 2px;
          pointer-events: none;
        }
        .books-cover-top { color: rgba(255,255,255,0.7); font-size: 9px; letter-spacing: 0.17em; }
        .books-cover-motif {
          align-self: center;
          color: rgba(255,255,255,0.8);
          font-size: clamp(65px, 12vw, 100px);
          line-height: 1;
          text-shadow: 0 0 35px rgba(255,255,255,0.23);
        }
        .books-cover-bottom { display: flex; flex-direction: column; gap: 10px; }
        .books-cover-bottom span {
          font-size: clamp(14px, 2.2vw, 20px);
          line-height: 1.3;
          font-weight: 600;
          letter-spacing: -0.045em;
          word-break: keep-all;
        }
        .books-cover-bottom small { font-size: 10px; color: rgba(255,255,255,0.83); }
        .books-cover-caption {
          font-size: 9px; letter-spacing: 0.06em; color: #8c9698;
          text-align: center; margin: 20px 0 0;
        }
        .books-info { min-width: 0; }
        .books-info-topline {
          display: flex; gap: 15px; justify-content: space-between; flex-wrap: wrap;
          color: #c5c9c4;
          font-size: 9px; letter-spacing: 0.13em;
        }
        .books-info h3 {
          font-weight: 400;
          font-size: clamp(23px, 3.3vw, 36px);
          line-height: 1.32;
          word-break: keep-all;
          letter-spacing: -0.04em;
          margin: 20px 0 8px;
        }
        .books-author { font-size: 12px; color: #b7bec0; margin: 0; }
        .books-rule { width: 100%; height: 1px; background: rgba(255,255,255,0.19); margin: 24px 0 20px; }
        .books-why {
          font-size: clamp(16px, 2.1vw, 20px); line-height: 1.65;
          color: #ebe5d8; letter-spacing: -0.03em;
          word-break: keep-all;
          margin: 0 0 20px;
        }
        .books-description {
          color: #b5bec0;
          font-size: 12px;
          line-height: 1.95;
          word-break: keep-all;
          margin: 0 0 23px;
        }
        .books-link {
          display: inline-flex;
          gap: 15px;
          align-items: center;
          text-decoration: none;
          border-bottom: 1px solid rgba(255,255,255,0.5);
          padding: 0 0 6px;
          font-size: 11px;
          color: #f6f3ea;
          letter-spacing: 0.03em;
        }
        .books-link:hover { color: #f2d8b3; border-color: #f2d8b3; }
        .books-footer {
          border-top: 1px solid rgba(255,255,255,0.17);
          display: flex; justify-content: space-between; align-items: center;
          gap: 16px; padding-top: 21px;
        }
        .books-dots { display: flex; gap: 9px; align-items: center; }
        .books-dot {
          width: 6px; height: 6px; border-radius: 50%;
          background: #68777b; transition: all 200ms ease;
        }
        .books-dot.active { width: 19px; background: #e1dfd6; border-radius: 10px; }
        .books-nav { display: flex; align-items: center; gap: 17px; }
        .books-nav button { font-size: 24px; color: #eee9dd; width: 28px; height: 28px; line-height: 1; }
        .books-nav button:hover { color: #ffd8ad; }
        .books-nav span { font: 10px Arial,sans-serif; letter-spacing: 0.1em; color: #a4b0b5; }
        @media (max-width: 650px) {
          .books-overlay { padding: 12px; }
          .books-window { padding: 20px; max-height: calc(100dvh - 24px); }
          .books-feature { grid-template-columns: 1fr; gap: 22px; padding: 23px 0; }
          .books-cover { width: min(160px, 45vw); padding: 15px; }
          .books-cover-motif { font-size: 58px; }
          .books-cover-bottom span { font-size: 13px; }
          .books-cover-caption { margin-top: 12px; }
          .books-info h3 { margin-top: 12px; }
          .books-rule { margin: 17px 0; }
          .books-why { margin-bottom: 10px; }
          .books-description { margin-bottom: 14px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .books-feature { animation: none !important; }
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

          .tv-window {
            padding: 14px;
            border-radius: 10px;
          }

          .tv-topbar {
            padding-bottom: 12px;
          }

          .tv-topbar h2 {
            font-size: 25px;
          }

          .tv-screen {
            padding: 14px;
            border-width: 4px;
            border-radius: 13px;
          }

          .movie-grid {
            grid-template-columns: 1fr;
            gap: 23px;
          }

          .movie-card {
            max-width: 320px;
            margin: 0 auto;
            width: 100%;
          }

          .tv-screen-label {
            font-size: 9px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .habitat-travel-image,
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
