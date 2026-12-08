import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import LiquidCanvas from "./components/LiquidCanvas";
import { setupInteractions } from "./interactions";

const assetPathPrefix = `${import.meta.env.BASE_URL}assets`;
const imgTextureImage27 = `${assetPathPrefix}/6a43c.png`;
const imgPlayer = `${assetPathPrefix}/29746.png`;
const imgThumb01 = `${assetPathPrefix}/1ff95.png`;
const imgThumb02 = `${assetPathPrefix}/2d360.png`;
const imgThumb03 = `${assetPathPrefix}/dcdeb.png`;
const imgThumb05 = `${assetPathPrefix}/6ef89.png`;
const imgThumb06 = `${assetPathPrefix}/c53c1.png`;
const imgThumb07 = `${assetPathPrefix}/debba.png`;
const imgThumb08 = `${assetPathPrefix}/40651.png`;
const imgImageStudio = `${assetPathPrefix}/7a776.png`;
const imgCover = `${assetPathPrefix}/108d0.png`;
const imgCover1 = `${assetPathPrefix}/58aa4.png`;
const imgCover2 = `${assetPathPrefix}/af0f6.png`;
const imgCover3 = `${assetPathPrefix}/fe427.png`;
const imgCover4 = `${assetPathPrefix}/095c8.png`;
const imgCover5 = `${assetPathPrefix}/3cfe2.png`;
const imgImageProductRedesign = `${assetPathPrefix}/46734.png`;
const imgPhotoHandsHoldingTabletHaptic1675414 = `${assetPathPrefix}/301d9.png`;
const imgPhotoBigBleedLeft = `${assetPathPrefix}/14346.png`;
const imgPhotoSmall = `${assetPathPrefix}/53507.png`;
const imgPhotoSmall1 = `${assetPathPrefix}/223a9.png`;
const imgPhotoSmall2 = `${assetPathPrefix}/1c414.png`;
const imgPhotoSmall3 = `${assetPathPrefix}/ba2f5.png`;
const imgPhotoBig = `${assetPathPrefix}/80120.png`;
const imgPhotoBig1 = `${assetPathPrefix}/0c7aa.png`;
const imgPhotoSmall4 = `${assetPathPrefix}/a5a2a.png`;
const imgPhotoSmall5 = `${assetPathPrefix}/5fb1f.png`;
const imgPhotoBigBleedRight = `${assetPathPrefix}/93971.png`;
const imgPhotoMohammed = `${assetPathPrefix}/7b03b.png`;
const imgPhotoRayen = `${assetPathPrefix}/1075d.png`;
const imgPhotoOliverZemans = `${assetPathPrefix}/c5a00.png`;
const imgThumbnail = `${assetPathPrefix}/1cdc9.png`;
const imgThumbnail1 = `${assetPathPrefix}/5af31.png`;
const imgThumbnail2 = `${assetPathPrefix}/8459e.png`;
const imgThumbnail3 = `${assetPathPrefix}/d0ff0.png`;
const imgTextureHapticPattern16741155 = `${assetPathPrefix}/6dcf7.png`;
const imgOwlMark = `${assetPathPrefix}/bc59f.svg`;
const imgEllipse4 = `${assetPathPrefix}/d4499.svg`;
const imgEllipse5 = `${assetPathPrefix}/0aefc.svg`;
const imgFrame = `${assetPathPrefix}/040e3.svg`;
const imgFrame1 = `${assetPathPrefix}/e222e.svg`;
const imgFrame2 = `${assetPathPrefix}/a4433.svg`;
const imgFrame3 = `${assetPathPrefix}/db102.svg`;
const imgDot = `${assetPathPrefix}/bb8e1.svg`;
const imgTopDot = `${assetPathPrefix}/7d24f.svg`;
const imgPrevious = `${assetPathPrefix}/6a2ff.svg`;
const imgNext = `${assetPathPrefix}/feb9e.svg`;
const imgPlus = `${assetPathPrefix}/cb572.svg`;
const imgArrow = `${assetPathPrefix}/90978.svg`;
const imgSwitchOff = `${assetPathPrefix}/20409.svg`;
const imgBackgroundFormetaGrain = `${assetPathPrefix}/f0d81.png`;
const imgArrow1 = `${assetPathPrefix}/548b4.svg`;
const showreelFrames = [
  imgThumb01,
  imgThumb02,
  imgThumb03,
  imgPlayer,
  imgThumb05,
  imgThumb06,
  imgThumb07,
  imgThumb08,
];

function Showreel() {
  const [activeFrame, setActiveFrame] = useState(3);

  useEffect(() => {
    const frameTimer = window.setInterval(() => {
      setActiveFrame((currentFrame) => (currentFrame + 1) % showreelFrames.length);
    }, 1000);

    return () => window.clearInterval(frameTimer);
  }, []);

  return (
    <div
      className="bg-black content-stretch flex flex-col items-start overflow-clip px-[150px] py-[100px] relative shrink-0 w-full"
      data-node-id="1942:4085"
      data-name="Show reel · V1 · Player card (V1 style)"
    >
      <div
        className="bg-[#171819] content-stretch flex flex-col gap-[16px] items-start overflow-clip pb-[32px] pt-[24px] px-[24px] relative rounded-[14px] shrink-0 w-full"
        data-node-id="1942:4086"
        data-name="Card"
      >
        <div
          className="h-[614px] overflow-clip relative rounded-[4px] shrink-0 w-[1092px]"
          data-node-id="1942:4087"
          data-name="Player"
        >
          <img
            key={activeFrame}
            alt=""
            className="showreel-frame absolute inset-0 max-w-none object-cover pointer-events-none rounded-[4px] size-full"
            src={showreelFrames[activeFrame]}
          />
          <div
            className="absolute bg-black content-stretch flex gap-[8px] items-center left-[970px] overflow-clip px-[10px] py-[6px] rounded-[4px] top-[16px]"
            data-node-id="1942:4088"
            data-name="Controls"
          >
            <div
              className="relative shrink-0 size-[10px]"
              data-node-id="1942:4089"
              data-name="Frame"
            >
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame} />
            </div>
            <p
              className="[word-break:break-word] font-['Doto:SemiBold'] font-semibold leading-[1.33] relative shrink-0 text-[#fcfcfc] text-[12px] uppercase whitespace-nowrap"
              data-node-id="1942:4091"
              style={{ fontVariationSettings: '"ROND" 0' }}
            >
              {String(activeFrame + 1).padStart(2, "0")} /{" "}
              {String(showreelFrames.length).padStart(2, "0")}
            </p>
          </div>
          <div
            className="absolute bg-black content-stretch flex h-[28px] items-start left-[1052px] overflow-clip p-[6px] rounded-[4px] top-[16px]"
            data-node-id="1942:4092"
            data-name="Fullscreen"
          >
            <div
              className="relative shrink-0 size-[12px]"
              data-node-id="1942:4093"
              data-name="Frame"
            >
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame1} />
            </div>
          </div>
          <button
            className="absolute bg-[#fcfcfc] content-stretch flex h-[48px] cursor-pointer items-center justify-center left-[12px] overflow-clip rounded-[4px] top-[283px] w-[20px]"
            data-node-id="1942:4095"
            data-name="Prev"
            aria-label="Previous showreel frame"
            onClick={() =>
              setActiveFrame(
                (currentFrame) =>
                  (currentFrame - 1 + showreelFrames.length) % showreelFrames.length,
              )
            }
          >
            <div
              className="relative shrink-0 size-[12px]"
              data-node-id="1942:4096"
              data-name="Frame"
            >
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame2} />
            </div>
          </button>
          <button
            className="absolute bg-[#fcfcfc] content-stretch flex h-[48px] cursor-pointer items-center justify-center left-[1060px] overflow-clip rounded-[4px] top-[283px] w-[20px]"
            data-node-id="1942:4098"
            data-name="Next"
            aria-label="Next showreel frame"
            onClick={() =>
              setActiveFrame((currentFrame) => (currentFrame + 1) % showreelFrames.length)
            }
          >
            <div
              className="relative shrink-0 size-[12px]"
              data-node-id="1942:4099"
              data-name="Frame"
            >
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgFrame3} />
            </div>
          </button>
        </div>
        <div
          className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0 w-full"
          data-node-id="1942:4101"
          data-name="Thumbnail strip"
        >
          {showreelFrames.map((frame, index) => (
            <button
              key={frame}
              className={`showreel-thumb flex-[1_0_0] h-[73px] min-w-px relative rounded-[4px] ${
                activeFrame === index
                  ? "is-active border-2 border-[#e11438] border-solid opacity-100"
                  : "opacity-45"
              }`}
              data-name={`Thumb ${String(index + 1).padStart(2, "0")}`}
              aria-label={`Show frame ${index + 1}`}
              aria-current={activeFrame === index}
              onClick={() => setActiveFrame(index)}
            >
              <img
                alt=""
                className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[4px] size-full"
                src={frame}
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

type MarqueeProps = {
  children: ReactNode;
  className?: string;
  groupClassName: string;
  "data-name": string;
  "data-node-id": string;
};

function Marquee({ children, className = "", groupClassName, ...data }: MarqueeProps) {
  return (
    <div className={`marquee relative w-full shrink-0 overflow-hidden ${className}`} {...data}>
      <div className="marquee-track flex w-max">
        <div className={`marquee-group shrink-0 ${groupClassName}`}>{children}</div>
        <div className={`marquee-group shrink-0 ${groupClassName}`} aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sections = pageRef.current?.querySelectorAll<HTMLElement>(":scope > div[data-name]");
    if (!sections) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("is-visible", entry.isIntersecting);
          entry.target.classList.toggle("is-out", !entry.isIntersecting);
        });
      },
      { threshold: 0.12, rootMargin: "-4% 0px -4%" },
    );

    sections.forEach((section) => observer.observe(section));

    // Track scroll direction so content re-entering while scrolling up reveals faster.
    const page = pageRef.current;
    let lastScrollY = window.scrollY;
    const trackDirection = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY === lastScrollY || !page) return;
      page.dataset.scrollDir = currentScrollY < lastScrollY ? "up" : "down";
      lastScrollY = currentScrollY;
      // Lines below the reveal line can never cross it at the very bottom of the page.
      if (currentScrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        page.lastElementChild?.querySelectorAll(".reveal-text.text-out").forEach((text) => {
          text.classList.replace("text-out", "text-in");
        });
      }
    };
    window.addEventListener("scroll", trackDirection, { passive: true });

    // Each line reveals on entry and resets on exit, so it replays in both scroll directions.
    const textObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("text-in", entry.isIntersecting);
          entry.target.classList.toggle("text-out", !entry.isIntersecting);
        });
      },
      // root: document makes rootMargin apply inside iframes (e.g. the Make preview) too.
      { root: document, threshold: 0, rootMargin: "0px 0px -15% 0px" },
    );

    sections.forEach((section) => {
      section.querySelectorAll<HTMLElement>("p").forEach((text, index) => {
        // Marquee captions stay visible; timeline text has its own step sequence.
        if (text.closest('.marquee, [data-name="Timeline"]')) return;
        text.classList.add("reveal-text");
        text.style.setProperty("--reveal-delay", `${Math.min(index, 4) * 25}ms`);
        textObserver.observe(text);
      });
    });

    const teardownInteractions = page ? setupInteractions(page) : undefined;

    return () => {
      teardownInteractions?.();
      window.removeEventListener("scroll", trackDirection);
      observer.disconnect();
      textObserver.disconnect();
    };
  }, []);

  return (
    <div
      ref={pageRef}
      className="prototype-page bg-black content-stretch flex flex-col items-start relative min-h-screen w-full"
      data-node-id="1942:4021"
      data-name="V1"
    >
      <div
        className="liquid-hero bg-black h-[798px] overflow-clip relative shrink-0 w-full"
        data-node-id="1942:4022"
        data-name="Hero 01 · Texture 10"
      >
        <div
          className="absolute h-[798px] left-0 top-0 w-full"
          data-node-id="1942:4023"
          data-name="Texture · image 27"
        >
          <img
            alt=""
            className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
            src={imgTextureImage27}
          />
          <LiquidCanvas src={imgTextureImage27} />
        </div>
        <div
          className="absolute h-[798px] left-0 top-0 w-full"
          data-node-id="1942:4024"
          style={{
            backgroundImage:
              "linear-gradient(180deg, rgba(0, 0, 0, 0.35) 0%, rgba(0, 0, 0, 0) 18%, rgba(0, 0, 0, 0) 70%, rgba(0, 0, 0, 0.7) 100%), linear-gradient(90deg, rgba(0, 0, 0, 0.62) 0%, rgba(0, 0, 0, 0.25) 55%, rgba(0, 0, 0, 0.1) 100%)",
          }}
          data-name="Readability shade"
        />
        <div
          className="absolute h-[798px] left-0 top-0 w-full"
          data-node-id="1942:4043"
          data-name="Content"
        >
          <div
            className="absolute content-stretch flex gap-[3.13px] h-[36px] items-end left-[150px] overflow-clip top-[40px]"
            data-node-id="1942:4044"
            data-name="Logo"
          >
            <div
              className="h-[31.249px] relative shrink-0 w-[20.356px]"
              data-node-id="I1942:4044;1618:3"
              data-name="Owl mark"
            >
              <div className="absolute inset-[-10.42%_-1.55%_-1.01%_-1.55%]">
                <img alt="" className="block max-w-none size-full" src={imgOwlMark} />
              </div>
            </div>
            <p
              className="[word-break:break-word] font-['Instrument_Sans:Medium'] font-medium leading-[normal] relative shrink-0 text-[18px] text-white tracking-[-0.36px] whitespace-nowrap"
              data-node-id="I1942:4044;1618:16"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              925 Studios
            </p>
          </div>
          <div
            className="absolute content-stretch flex gap-[36px] items-center left-[727px] overflow-clip top-[33px]"
            data-node-id="1942:4045"
            data-name="Nav"
          >
            <div
              className="[word-break:break-word] content-stretch flex font-['Instrument_Sans:Regular'] font-normal gap-[32px] items-center leading-[1.6] overflow-clip relative shrink-0 text-[#fcfcfc] text-[16px] tracking-[-0.16px] whitespace-nowrap"
              data-node-id="1942:4046"
              data-name="Links"
            >
              <p
                className="relative shrink-0"
                data-node-id="1942:4047"
                style={{ fontVariationSettings: '"wdth" 100' }}
              >
                Home
              </p>
              <p
                className="relative shrink-0"
                data-node-id="1942:4048"
                style={{ fontVariationSettings: '"wdth" 100' }}
              >
                Services
              </p>
              <p
                className="relative shrink-0"
                data-node-id="1942:4049"
                style={{ fontVariationSettings: '"wdth" 100' }}
              >
                Our works
              </p>
              <p
                className="relative shrink-0"
                data-node-id="1942:4050"
                style={{ fontVariationSettings: '"wdth" 100' }}
              >
                Blogs
              </p>
              <p
                className="relative shrink-0"
                data-node-id="1942:4051"
                style={{ fontVariationSettings: '"wdth" 100' }}
              >
                About us
              </p>
            </div>
            <div
              className="bg-[#fcfcfc] content-stretch flex items-center justify-center overflow-clip px-[20px] py-[12px] relative rounded-[999px] shrink-0"
              data-node-id="1942:4052"
              data-name="Button / Book a call"
            >
              <p
                className="[word-break:break-word] font-['Instrument_Sans:Medium'] font-medium leading-[1.6] relative shrink-0 text-[#e11438] text-[16px] tracking-[-0.16px] whitespace-nowrap"
                data-node-id="1942:4053"
                style={{ fontVariationSettings: '"wdth" 100' }}
              >
                Book a call
              </p>
            </div>
          </div>
          <div
            className="-translate-x-1/2 absolute content-stretch flex items-start left-[calc(50%+19.5px)] overflow-clip top-[640px] w-[1140px]"
            data-node-id="1942:4054"
            data-name="Proof points"
          >
            <div
              className="content-stretch flex flex-[1_0_0] gap-[31px] items-start min-w-px overflow-clip relative"
              data-node-id="1942:4055"
              data-name="Stat"
            >
              <div
                className="bg-[#fcfcfc] h-[80px] opacity-20 relative shrink-0 w-px"
                data-node-id="1942:4056"
                data-name="Divider"
              />
              <div
                className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start overflow-clip relative shrink-0 whitespace-nowrap"
                data-node-id="1942:4057"
                data-name="Text"
              >
                <p
                  className="font-['Doto:SemiBold'] font-semibold leading-[0] relative shrink-0 text-[#fcfcfc] text-[0px]"
                  data-node-id="1942:4058"
                  style={{ fontVariationSettings: '"ROND" 0' }}
                >
                  <span className="leading-[1.1] text-[48px]">20</span>
                  <span
                    className="leading-[1.1] text-[#ababab] text-[48px]"
                    style={{ fontVariationSettings: '"ROND" 0' }}
                  >
                    +
                  </span>
                </p>
                <p
                  className="font-['Instrument_Sans:Regular'] font-normal leading-[1.6] relative shrink-0 text-[#ababab] text-[16px] tracking-[-0.16px]"
                  data-node-id="1942:4059"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  Funded startups trust us
                </p>
              </div>
            </div>
            <div
              className="content-stretch flex flex-[1_0_0] gap-[31px] items-start min-w-px overflow-clip relative"
              data-node-id="1942:4060"
              data-name="Stat"
            >
              <div
                className="bg-[#fcfcfc] h-[80px] opacity-20 relative shrink-0 w-px"
                data-node-id="1942:4061"
                data-name="Divider"
              />
              <div
                className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start overflow-clip relative shrink-0 whitespace-nowrap"
                data-node-id="1942:4062"
                data-name="Text"
              >
                <p
                  className="font-['Doto:SemiBold'] font-semibold leading-[0] relative shrink-0 text-[#fcfcfc] text-[0px]"
                  data-node-id="1942:4063"
                  style={{ fontVariationSettings: '"ROND" 0' }}
                >
                  <span className="leading-[1.1] text-[48px]">114</span>
                  <span
                    className="leading-[1.1] text-[#ababab] text-[48px]"
                    style={{ fontVariationSettings: '"ROND" 0' }}
                  >
                    k
                  </span>
                </p>
                <p
                  className="font-['Instrument_Sans:Regular'] font-normal leading-[1.6] relative shrink-0 text-[#ababab] text-[16px] tracking-[-0.16px]"
                  data-node-id="1942:4064"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  Active users on one platform
                </p>
              </div>
            </div>
            <div
              className="content-stretch flex flex-[1_0_0] gap-[31px] items-start min-w-px overflow-clip relative"
              data-node-id="1942:4065"
              data-name="Stat"
            >
              <div
                className="bg-[#fcfcfc] h-[80px] opacity-20 relative shrink-0 w-px"
                data-node-id="1942:4066"
                data-name="Divider"
              />
              <div
                className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start overflow-clip relative shrink-0 whitespace-nowrap"
                data-node-id="1942:4067"
                data-name="Text"
              >
                <p
                  className="font-['Doto:SemiBold'] font-semibold leading-[0] relative shrink-0 text-[#fcfcfc] text-[0px]"
                  data-node-id="1942:4068"
                  style={{ fontVariationSettings: '"ROND" 0' }}
                >
                  <span className="leading-[1.1] text-[48px]">66</span>
                  <span
                    className="leading-[1.1] text-[#ababab] text-[48px]"
                    style={{ fontVariationSettings: '"ROND" 0' }}
                  >
                    %
                  </span>
                </p>
                <p
                  className="font-['Instrument_Sans:Regular'] font-normal leading-[1.6] relative shrink-0 text-[#ababab] text-[16px] tracking-[-0.16px]"
                  data-node-id="1942:4069"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  Lift in booking conversions
                </p>
              </div>
            </div>
            <div
              className="content-stretch flex flex-[1_0_0] gap-[31px] items-start min-w-px overflow-clip relative"
              data-node-id="1942:4070"
              data-name="Stat"
            >
              <div
                className="bg-[#fcfcfc] h-[80px] opacity-20 relative shrink-0 w-px"
                data-node-id="1942:4071"
                data-name="Divider"
              />
              <div
                className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start overflow-clip relative shrink-0 whitespace-nowrap"
                data-node-id="1942:4072"
                data-name="Text"
              >
                <p
                  className="font-['Doto:SemiBold'] font-semibold leading-[1.1] relative shrink-0 text-[#fcfcfc] text-[48px]"
                  data-node-id="1942:4073"
                  style={{ fontVariationSettings: '"ROND" 0' }}
                >{`'26`}</p>
                <p
                  className="font-['Instrument_Sans:Regular'] font-normal leading-[1.6] relative shrink-0 text-[#ababab] text-[16px] tracking-[-0.16px]"
                  data-node-id="1942:4074"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >{`Best AI SaaS & Web3 UI/UX Studio`}</p>
              </div>
            </div>
          </div>
          <div
            className="absolute content-stretch flex flex-col gap-[24px] items-start left-[150px] top-[196px] w-[980px]"
            data-node-id="1942:4075"
          >
            <div
              className="[word-break:break-word] content-stretch flex flex-col gap-[24px] items-start overflow-clip relative shrink-0 w-full"
              data-node-id="1942:4076"
              data-name="Hero copy"
            >
              <p
                className="font-['Instrument_Sans:Medium'] font-medium leading-[1.33] relative shrink-0 text-[#ababab] text-[12px] tracking-[0.48px] uppercase whitespace-nowrap"
                data-node-id="1942:4077"
                style={{ fontVariationSettings: '"wdth" 100' }}
              >{`AWARDED BEST AI SAAS & WEB3 UI/UX STUDIO '26`}</p>
              <p
                className="font-['Instrument_Serif:Regular'] leading-[0] not-italic relative shrink-0 text-[#fcfcfc] text-[0px] tracking-[-1.92px] w-[980px]"
                data-node-id="1942:4078"
              >
                <span className="leading-[1.05] text-[64px]">{`Award-winning product design agency for funded `}</span>
                <span className="font-['Instrument_Serif:Italic'] italic leading-[1.05] text-[64px]">
                  AI and B2B SaaS
                </span>
                <span className="leading-[1.05] text-[64px]">{` teams.`}</span>
              </p>
              <p
                className="font-['Instrument_Sans:Regular'] font-normal leading-[1.6] relative shrink-0 text-[#f2f2f2] text-[16px] tracking-[-0.16px] w-[740px]"
                data-node-id="1942:4079"
                style={{ fontVariationSettings: '"wdth" 100' }}
              >
                An award-winning design partner for founders and product leaders building AI and B2B
                SaaS products, from product design to websites.
              </p>
            </div>
            <div
              className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0"
              data-node-id="1942:4080"
            >
              <div
                className="col-1 h-[90.666px] ml-0 mt-0 relative row-1 w-[92.73px]"
                data-node-id="1942:4081"
              >
                <div className="absolute inset-[-33.09%_-32.35%]">
                  <img alt="" className="block max-w-none size-full" src={imgEllipse4} />
                </div>
              </div>
              <div
                className="col-1 h-[90.666px] ml-[107.13px] mt-0 relative row-1 w-[86.49px]"
                data-node-id="1942:4082"
              >
                <div className="absolute inset-[-33.09%_-34.69%]">
                  <img alt="" className="block max-w-none size-full" src={imgEllipse5} />
                </div>
              </div>
              <div
                className="hero-primary-button border-5 border-solid border-transparent col-1 content-stretch flex items-start ml-[18.73px] mt-[12.83px] overflow-clip px-[28px] py-[16px] relative rounded-[999px] row-1"
                data-node-id="1942:4083"
                data-name="Primary"
              >
                <p
                  className="[word-break:break-word] font-['Instrument_Sans:Medium'] font-medium leading-[1.6] relative shrink-0 text-[#000000] text-[16px] tracking-[-0.16px] whitespace-nowrap"
                  data-node-id="1942:4084"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  Book a Call
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Showreel />
      <div
        className="bg-black content-stretch flex flex-col items-start overflow-clip px-[150px] py-[100px] relative shrink-0 w-full"
        data-node-id="1942:4110"
        data-name="About · V1 · Trusted partner"
      >
        <div
          className="content-stretch flex items-start justify-between overflow-clip relative shrink-0 w-full"
          data-node-id="1942:4111"
          data-name="Columns"
        >
          <div
            className="content-stretch flex flex-col gap-[24px] items-start overflow-clip relative self-stretch shrink-0 w-[440px]"
            data-node-id="1942:4112"
            data-name="Intro"
          >
            <p
              className="[word-break:break-word] font-['Instrument_Sans:Medium'] font-medium leading-[1.33] relative shrink-0 text-[#ababab] text-[12px] tracking-[0.48px] uppercase whitespace-nowrap"
              data-node-id="1942:4113"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              About 925 Studios
            </p>
            <p
              className="[word-break:break-word] font-['Instrument_Serif:Italic'] italic leading-[1.05] relative shrink-0 text-[#e11438] text-[64px] tracking-[-1.92px] w-[440px]"
              data-node-id="1942:4114"
            >
              Creative partners to founders who refuse to look like everyone else.
            </p>
            <p
              className="[word-break:break-word] font-['Instrument_Sans:Regular'] font-normal leading-[1.6] relative shrink-0 text-[#ababab] text-[16px] tracking-[-0.16px] w-[400px]"
              data-node-id="1942:4115"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              A craft-first creative studio for SaaS, AI and Web3 companies. One team for the
              product, the website, the motion and the founder’s on-camera presence, so it all looks
              like it came from the same place.
            </p>
            <div
              className="h-[16px] relative shrink-0 w-[100px]"
              data-node-id="1942:4116"
              data-name="Spacer"
            />
            <div
              className="h-[300px] relative rounded-[4px] shrink-0 w-[440px]"
              data-node-id="1942:4117"
              data-name="Image / Studio"
            >
              <img
                alt=""
                className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[4px] size-full"
                src={imgImageStudio}
              />
            </div>
          </div>
          <div
            className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[620px]"
            data-node-id="1942:4118"
            data-name="Stats"
          >
            <div
              className="content-stretch flex gap-[32px] items-start overflow-clip py-[36px] relative shrink-0 w-full"
              data-node-id="1942:4119"
              data-name="Stat / Projects shipped"
            >
              <p
                className="[word-break:break-word] flex-[1_0_0] font-['Doto:SemiBold'] font-semibold leading-none min-w-px relative text-[#fcfcfc] text-[160px] tracking-[-6.4px]"
                data-node-id="1942:4120"
                style={{ fontVariationSettings: '"ROND" 0' }}
              >
                50+
              </p>
              <div
                className="content-stretch flex flex-col gap-[8px] items-start overflow-clip pt-[12px] relative shrink-0 w-[220px]"
                data-node-id="1942:4121"
                data-name="Meta"
              >
                <div
                  className="bg-[#39393b] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[32px]"
                  data-node-id="1942:4122"
                  data-name="Icon ↗"
                >
                  <p
                    className="[word-break:break-word] font-['Instrument_Sans:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#fcfcfc] text-[14px] whitespace-nowrap"
                    data-node-id="1942:4123"
                    style={{ fontVariationSettings: '"wdth" 100' }}
                  >
                    ↗
                  </p>
                </div>
                <p
                  className="[word-break:break-word] font-['Instrument_Sans:Medium'] font-medium leading-[1.6] relative shrink-0 text-[#fcfcfc] text-[16px] tracking-[-0.16px] w-[220px]"
                  data-node-id="1942:4124"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  Projects shipped
                </p>
                <p
                  className="[word-break:break-word] font-['Instrument_Sans:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#ababab] text-[14px] w-[220px]"
                  data-node-id="1942:4125"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  Product UI, marketing sites, motion and brand for funded SaaS, AI and Web3 teams.
                </p>
              </div>
            </div>
            <div
              className="bg-[#39393b] h-px relative shrink-0 w-full"
              data-node-id="1942:4126"
              data-name="Rule"
            />
            <div
              className="content-stretch flex gap-[32px] items-start overflow-clip py-[36px] relative shrink-0 w-full"
              data-node-id="1942:4127"
              data-name="Stat / Startups partnered"
            >
              <p
                className="[word-break:break-word] flex-[1_0_0] font-['Doto:SemiBold'] font-semibold leading-none min-w-px relative text-[#fcfcfc] text-[160px] tracking-[-6.4px]"
                data-node-id="1942:4128"
                style={{ fontVariationSettings: '"ROND" 0' }}
              >
                20+
              </p>
              <div
                className="content-stretch flex flex-col gap-[8px] items-start overflow-clip pt-[12px] relative shrink-0 w-[220px]"
                data-node-id="1942:4129"
                data-name="Meta"
              >
                <div
                  className="bg-[#39393b] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[32px]"
                  data-node-id="1942:4130"
                  data-name="Icon ↗"
                >
                  <p
                    className="[word-break:break-word] font-['Instrument_Sans:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#fcfcfc] text-[14px] whitespace-nowrap"
                    data-node-id="1942:4131"
                    style={{ fontVariationSettings: '"wdth" 100' }}
                  >
                    ↗
                  </p>
                </div>
                <p
                  className="[word-break:break-word] font-['Instrument_Sans:Medium'] font-medium leading-[1.6] relative shrink-0 text-[#fcfcfc] text-[16px] tracking-[-0.16px] w-[220px]"
                  data-node-id="1942:4132"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  Startups partnered
                </p>
                <p
                  className="[word-break:break-word] font-['Instrument_Sans:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#ababab] text-[14px] w-[220px]"
                  data-node-id="1942:4133"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  Founders and product leaders who wanted one partner instead of three vendors.
                </p>
              </div>
            </div>
            <div
              className="bg-[#39393b] h-px relative shrink-0 w-full"
              data-node-id="1942:4134"
              data-name="Rule"
            />
            <div
              className="content-stretch flex gap-[32px] items-start overflow-clip py-[36px] relative shrink-0 w-full"
              data-node-id="1942:4135"
              data-name="Stat / More booking conversions"
            >
              <p
                className="[word-break:break-word] flex-[1_0_0] font-['Doto:SemiBold'] font-semibold leading-none min-w-px relative text-[#fcfcfc] text-[160px] tracking-[-6.4px]"
                data-node-id="1942:4136"
                style={{ fontVariationSettings: '"ROND" 0' }}
              >
                66%
              </p>
              <div
                className="content-stretch flex flex-col gap-[8px] items-start overflow-clip pt-[12px] relative shrink-0 w-[220px]"
                data-node-id="1942:4137"
                data-name="Meta"
              >
                <div
                  className="bg-[#39393b] content-stretch flex items-center justify-center overflow-clip relative rounded-[999px] shrink-0 size-[32px]"
                  data-node-id="1942:4138"
                  data-name="Icon ↗"
                >
                  <p
                    className="[word-break:break-word] font-['Instrument_Sans:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#fcfcfc] text-[14px] whitespace-nowrap"
                    data-node-id="1942:4139"
                    style={{ fontVariationSettings: '"wdth" 100' }}
                  >
                    ↗
                  </p>
                </div>
                <p
                  className="[word-break:break-word] font-['Instrument_Sans:Medium'] font-medium leading-[1.6] relative shrink-0 text-[#fcfcfc] text-[16px] tracking-[-0.16px] w-[220px]"
                  data-node-id="1942:4140"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  More booking conversions
                </p>
                <p
                  className="[word-break:break-word] font-['Instrument_Sans:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#ababab] text-[14px] w-[220px]"
                  data-node-id="1942:4141"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  Ayurveda Sofia Clinic’s platform redesign, measured within three months of launch.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        className="bg-black content-stretch flex flex-col gap-[64px] items-start overflow-clip px-[150px] py-[100px] relative shrink-0 w-full"
        data-node-id="1942:4142"
        data-name="Case study · V2 · Gallery strip"
      >
        <div
          className="[word-break:break-word] content-stretch flex font-['Instrument_Sans:Medium'] font-medium items-start justify-between overflow-clip relative shrink-0 text-[12px] tracking-[0.48px] uppercase w-full whitespace-nowrap"
          data-node-id="1942:4143"
          data-name="Header"
        >
          <div
            className="leading-[0] relative shrink-0 text-[#fcfcfc]"
            data-node-id="1942:4144"
            style={{ fontVariationSettings: '"wdth" 100' }}
          >
            <p className="leading-[1.33] mb-0">925 Studios</p>
            <p className="leading-[1.33]">Selected work</p>
          </div>
          <div
            className="leading-[0] relative shrink-0 text-[#ababab]"
            data-node-id="1942:4145"
            style={{ fontVariationSettings: '"wdth" 100' }}
          >
            <p className="leading-[1.33] mb-0">App design</p>
            <p className="leading-[1.33] mb-0">MVP design</p>
            <p className="leading-[1.33]">Web design</p>
          </div>
          <p
            className="leading-[1.33] relative shrink-0 text-[#fcfcfc] text-right"
            data-node-id="1942:4146"
            style={{ fontVariationSettings: '"wdth" 100' }}
          >
            (10) Projects ↗
          </p>
        </div>
        <div
          className="case-grid grid grid-cols-2 gap-x-[24px] gap-y-[64px] relative shrink-0 w-full"
          data-node-id="2006:10951"
          data-name="Grid"
        >
          <a href="#" className="work-card flex flex-col gap-[16px] min-w-0" data-node-id="2006:10953" data-name="Work card / Hoppin">
            <div className="work-cover relative h-[400px] overflow-hidden rounded-[4px]" data-name="Cover">
              <img alt="Hoppin case study cover" className="absolute inset-0 size-full object-cover" src={`${assetPathPrefix}/case-1.jpg`} />
              <span className="work-arrow absolute left-1/2 top-1/2 flex size-[88px] items-center justify-center rounded-[999px] border border-[#fcfcfc] font-['Instrument_Sans:Medium'] font-medium text-[#fcfcfc] text-[32px]" aria-hidden="true">↗</span>
            </div>
            <div className="flex items-start justify-between w-full">
              <div className="flex flex-col gap-[8px]">
                <p className="font-['Instrument_Sans:Medium'] font-medium leading-[1.2] text-[#fcfcfc] text-[24px] tracking-[-0.48px]" data-node-id="2006:10959">Hoppin</p>
                <p className="font-['Instrument_Sans:Regular'] font-normal leading-[1.5] text-[#f2f2f2] text-[14px] whitespace-pre" data-node-id="2006:10960">App Design</p>
              </div>
              <p className="font-['Doto:SemiBold'] font-semibold leading-[1.33] text-[#f2f2f2] text-[12px]" data-node-id="2006:10961">2025</p>
            </div>
          </a>
          <a href="#" className="work-card flex flex-col gap-[16px] min-w-0" data-node-id="2006:10962" data-name="Work card / Ayurveda Sofia Clinic">
            <div className="work-cover relative h-[400px] overflow-hidden rounded-[4px]" data-name="Cover">
              <img alt="Ayurveda Sofia Clinic case study cover" className="absolute inset-0 size-full object-cover" src={`${assetPathPrefix}/case-2.jpg`} />
              <span className="work-arrow absolute left-1/2 top-1/2 flex size-[88px] items-center justify-center rounded-[999px] border border-[#fcfcfc] font-['Instrument_Sans:Medium'] font-medium text-[#fcfcfc] text-[32px]" aria-hidden="true">↗</span>
            </div>
            <div className="flex items-start justify-between w-full">
              <div className="flex flex-col gap-[8px]">
                <p className="font-['Instrument_Sans:Medium'] font-medium leading-[1.2] text-[#fcfcfc] text-[24px] tracking-[-0.48px]" data-node-id="2006:10966">Ayurveda Sofia Clinic</p>
                <p className="font-['Instrument_Sans:Regular'] font-normal leading-[1.5] text-[#f2f2f2] text-[14px] whitespace-pre" data-node-id="2006:10967">App Design  ·  Web design</p>
              </div>
              <p className="font-['Doto:SemiBold'] font-semibold leading-[1.33] text-[#f2f2f2] text-[12px]" data-node-id="2006:10968">2026</p>
            </div>
          </a>
          <a href="#" className="work-card flex flex-col gap-[16px] min-w-0" data-node-id="2006:10970" data-name="Work card / Flux">
            <div className="work-cover relative h-[400px] overflow-hidden rounded-[4px]" data-name="Cover">
              <img alt="Flux case study cover" className="absolute inset-0 size-full object-cover" src={`${assetPathPrefix}/case-3.jpg`} />
              <span className="work-arrow absolute left-1/2 top-1/2 flex size-[88px] items-center justify-center rounded-[999px] border border-[#fcfcfc] font-['Instrument_Sans:Medium'] font-medium text-[#fcfcfc] text-[32px]" aria-hidden="true">↗</span>
            </div>
            <div className="flex items-start justify-between w-full">
              <div className="flex flex-col gap-[8px]">
                <p className="font-['Instrument_Sans:Medium'] font-medium leading-[1.2] text-[#fcfcfc] text-[24px] tracking-[-0.48px]" data-node-id="2006:10974">Flux</p>
                <p className="font-['Instrument_Sans:Regular'] font-normal leading-[1.5] text-[#f2f2f2] text-[14px] whitespace-pre" data-node-id="2006:10975">App Design</p>
              </div>
              <p className="font-['Doto:SemiBold'] font-semibold leading-[1.33] text-[#f2f2f2] text-[12px]" data-node-id="2006:10976">2026</p>
            </div>
          </a>
          <a href="#" className="work-card flex flex-col gap-[16px] min-w-0" data-node-id="2006:10977" data-name="Work card / Better Fast">
            <div className="work-cover relative h-[400px] overflow-hidden rounded-[4px]" data-name="Cover">
              <img alt="Better Fast case study cover" className="absolute inset-0 size-full object-cover" src={`${assetPathPrefix}/case-4.jpg`} />
              <span className="work-arrow absolute left-1/2 top-1/2 flex size-[88px] items-center justify-center rounded-[999px] border border-[#fcfcfc] font-['Instrument_Sans:Medium'] font-medium text-[#fcfcfc] text-[32px]" aria-hidden="true">↗</span>
            </div>
            <div className="flex items-start justify-between w-full">
              <div className="flex flex-col gap-[8px]">
                <p className="font-['Instrument_Sans:Medium'] font-medium leading-[1.2] text-[#fcfcfc] text-[24px] tracking-[-0.48px]" data-node-id="2006:10981">Better Fast</p>
                <p className="font-['Instrument_Sans:Regular'] font-normal leading-[1.5] text-[#f2f2f2] text-[14px] whitespace-pre" data-node-id="2006:10982">App Design  ·  Web design</p>
              </div>
              <p className="font-['Doto:SemiBold'] font-semibold leading-[1.33] text-[#f2f2f2] text-[12px]" data-node-id="2006:10983">2025</p>
            </div>
          </a>
          <a href="#" className="work-card flex flex-col gap-[16px] min-w-0" data-node-id="2006:10985" data-name="Work card / Offa">
            <div className="work-cover relative h-[400px] overflow-hidden rounded-[4px]" data-name="Cover">
              <img alt="Offa case study cover" className="absolute inset-0 size-full object-cover" src={`${assetPathPrefix}/case-5.jpg`} />
              <span className="work-arrow absolute left-1/2 top-1/2 flex size-[88px] items-center justify-center rounded-[999px] border border-[#fcfcfc] font-['Instrument_Sans:Medium'] font-medium text-[#fcfcfc] text-[32px]" aria-hidden="true">↗</span>
            </div>
            <div className="flex items-start justify-between w-full">
              <div className="flex flex-col gap-[8px]">
                <p className="font-['Instrument_Sans:Medium'] font-medium leading-[1.2] text-[#fcfcfc] text-[24px] tracking-[-0.48px]" data-node-id="2006:10989">Offa</p>
                <p className="font-['Instrument_Sans:Regular'] font-normal leading-[1.5] text-[#f2f2f2] text-[14px] whitespace-pre" data-node-id="2006:10990">App Design  ·  MVP Design</p>
              </div>
              <p className="font-['Doto:SemiBold'] font-semibold leading-[1.33] text-[#f2f2f2] text-[12px]" data-node-id="2006:10991">2026</p>
            </div>
          </a>
          <a href="#" className="work-card flex flex-col gap-[16px] min-w-0" data-node-id="2006:10992" data-name="Work card / Cerebria">
            <div className="work-cover relative h-[400px] overflow-hidden rounded-[4px]" data-name="Cover">
              <img alt="Cerebria case study cover" className="absolute inset-0 size-full object-cover" src={`${assetPathPrefix}/case-6.jpg`} />
              <span className="work-arrow absolute left-1/2 top-1/2 flex size-[88px] items-center justify-center rounded-[999px] border border-[#fcfcfc] font-['Instrument_Sans:Medium'] font-medium text-[#fcfcfc] text-[32px]" aria-hidden="true">↗</span>
            </div>
            <div className="flex items-start justify-between w-full">
              <div className="flex flex-col gap-[8px]">
                <p className="font-['Instrument_Sans:Medium'] font-medium leading-[1.2] text-[#fcfcfc] text-[24px] tracking-[-0.48px]" data-node-id="2006:10996">Cerebria</p>
                <p className="font-['Instrument_Sans:Regular'] font-normal leading-[1.5] text-[#f2f2f2] text-[14px] whitespace-pre" data-node-id="2006:10997">MVP Design</p>
              </div>
              <p className="font-['Doto:SemiBold'] font-semibold leading-[1.33] text-[#f2f2f2] text-[12px]" data-node-id="2006:10998">2025</p>
            </div>
          </a>
          <a href="#" className="work-card flex flex-col gap-[16px] min-w-0" data-node-id="2006:11000" data-name="Work card / Audioh">
            <div className="work-cover relative h-[400px] overflow-hidden rounded-[4px]" data-name="Cover">
              <img alt="Audioh case study cover" className="absolute inset-0 size-full object-cover" src={`${assetPathPrefix}/case-7.jpg`} />
              <span className="work-arrow absolute left-1/2 top-1/2 flex size-[88px] items-center justify-center rounded-[999px] border border-[#fcfcfc] font-['Instrument_Sans:Medium'] font-medium text-[#fcfcfc] text-[32px]" aria-hidden="true">↗</span>
            </div>
            <div className="flex items-start justify-between w-full">
              <div className="flex flex-col gap-[8px]">
                <p className="font-['Instrument_Sans:Medium'] font-medium leading-[1.2] text-[#fcfcfc] text-[24px] tracking-[-0.48px]" data-node-id="2006:11004">Audioh</p>
                <p className="font-['Instrument_Sans:Regular'] font-normal leading-[1.5] text-[#f2f2f2] text-[14px] whitespace-pre" data-node-id="2006:11005">App Design</p>
              </div>
              <p className="font-['Doto:SemiBold'] font-semibold leading-[1.33] text-[#f2f2f2] text-[12px]" data-node-id="2006:11006">2026</p>
            </div>
          </a>
          <a href="#" className="work-card flex flex-col gap-[16px] min-w-0" data-node-id="2006:11007" data-name="Work card / Vaultflow">
            <div className="work-cover relative h-[400px] overflow-hidden rounded-[4px]" data-name="Cover">
              <img alt="Vaultflow case study cover" className="absolute inset-0 size-full object-cover" src={`${assetPathPrefix}/case-8.jpg`} />
              <span className="work-arrow absolute left-1/2 top-1/2 flex size-[88px] items-center justify-center rounded-[999px] border border-[#fcfcfc] font-['Instrument_Sans:Medium'] font-medium text-[#fcfcfc] text-[32px]" aria-hidden="true">↗</span>
            </div>
            <div className="flex items-start justify-between w-full">
              <div className="flex flex-col gap-[8px]">
                <p className="font-['Instrument_Sans:Medium'] font-medium leading-[1.2] text-[#fcfcfc] text-[24px] tracking-[-0.48px]" data-node-id="2006:11011">Vaultflow</p>
                <p className="font-['Instrument_Sans:Regular'] font-normal leading-[1.5] text-[#f2f2f2] text-[14px] whitespace-pre" data-node-id="2006:11012">Web design</p>
              </div>
              <p className="font-['Doto:SemiBold'] font-semibold leading-[1.33] text-[#f2f2f2] text-[12px]" data-node-id="2006:11013">2025</p>
            </div>
          </a>
        </div>
        <Marquee
          className="case-marquee"
          data-node-id="1942:4147"
          data-name="Gallery strip (scrolls)"
          groupClassName="flex gap-[16px] items-start pr-[16px]"
        >
          <div
            className="content-stretch flex flex-col gap-[16px] items-start overflow-clip relative shrink-0"
            data-node-id="1942:4148"
            data-name="Gallery card / Hoppin"
          >
            <div
              className="h-[300px] relative rounded-[4px] shrink-0 w-[236px]"
              data-node-id="1942:4149"
              data-name="Cover"
            >
              <img
                alt=""
                className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[4px] size-full"
                src={imgCover}
              />
            </div>
            <div
              className="[word-break:break-word] font-['Instrument_Sans:Medium'] font-medium leading-[0] relative shrink-0 text-[#fcfcfc] text-[12px] tracking-[0.48px] uppercase whitespace-nowrap"
              data-node-id="1942:4150"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              <p className="leading-[1.33] mb-0">Hoppin</p>
              <p className="leading-[1.33]">App Design</p>
            </div>
          </div>
          <div
            className="content-stretch flex flex-col gap-[16px] items-start overflow-clip relative shrink-0"
            data-node-id="1942:4151"
            data-name="Gallery card / Offa"
          >
            <div
              className="h-[300px] relative rounded-[4px] shrink-0 w-[236px]"
              data-node-id="1942:4152"
              data-name="Cover"
            >
              <img
                alt=""
                className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[4px] size-full"
                src={imgCover1}
              />
            </div>
            <div
              className="[word-break:break-word] font-['Instrument_Sans:Medium'] font-medium leading-[0] relative shrink-0 text-[#fcfcfc] text-[12px] tracking-[0.48px] uppercase whitespace-nowrap"
              data-node-id="1942:4153"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              <p className="leading-[1.33] mb-0">Offa</p>
              <p className="leading-[1.33]">App Design · MVP Design</p>
            </div>
          </div>
          <div
            className="content-stretch flex flex-col gap-[16px] items-start overflow-clip relative shrink-0"
            data-node-id="1942:4154"
            data-name="Gallery card / Flux"
          >
            <div
              className="h-[300px] relative rounded-[4px] shrink-0 w-[236px]"
              data-node-id="1942:4155"
              data-name="Cover"
            >
              <img
                alt=""
                className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[4px] size-full"
                src={imgCover2}
              />
            </div>
            <div
              className="[word-break:break-word] font-['Instrument_Sans:Medium'] font-medium leading-[0] relative shrink-0 text-[#fcfcfc] text-[12px] tracking-[0.48px] uppercase whitespace-nowrap"
              data-node-id="1942:4156"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              <p className="leading-[1.33] mb-0">Flux</p>
              <p className="leading-[1.33]">App Design</p>
            </div>
          </div>
          <div
            className="content-stretch flex flex-col gap-[16px] items-start overflow-clip relative shrink-0"
            data-node-id="1942:4157"
            data-name="Gallery card / Audioh"
          >
            <div
              className="h-[300px] relative rounded-[4px] shrink-0 w-[236px]"
              data-node-id="1942:4158"
              data-name="Cover"
            >
              <img
                alt=""
                className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[4px] size-full"
                src={imgCover3}
              />
            </div>
            <div
              className="[word-break:break-word] font-['Instrument_Sans:Medium'] font-medium leading-[0] relative shrink-0 text-[#fcfcfc] text-[12px] tracking-[0.48px] uppercase whitespace-nowrap"
              data-node-id="1942:4159"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              <p className="leading-[1.33] mb-0">Audioh</p>
              <p className="leading-[1.33]">App Design</p>
            </div>
          </div>
          <div
            className="content-stretch flex flex-col gap-[16px] items-start overflow-clip relative shrink-0"
            data-node-id="1942:4160"
            data-name="Gallery card / Aloha"
          >
            <div
              className="h-[300px] relative rounded-[4px] shrink-0 w-[236px]"
              data-node-id="1942:4161"
              data-name="Cover"
            >
              <img
                alt=""
                className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[4px] size-full"
                src={imgCover4}
              />
            </div>
            <div
              className="[word-break:break-word] font-['Instrument_Sans:Medium'] font-medium leading-[0] relative shrink-0 text-[#fcfcfc] text-[12px] tracking-[0.48px] uppercase whitespace-nowrap"
              data-node-id="1942:4162"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              <p className="leading-[1.33] mb-0">Aloha</p>
              <p className="leading-[1.33]">App Design</p>
            </div>
          </div>
          <div
            className="content-stretch flex flex-col gap-[16px] items-start overflow-clip relative shrink-0"
            data-node-id="1942:4163"
            data-name="Gallery card / Better Fast"
          >
            <div
              className="h-[300px] relative rounded-[4px] shrink-0 w-[236px]"
              data-node-id="1942:4164"
              data-name="Cover"
            >
              <img
                alt=""
                className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[4px] size-full"
                src={imgCover5}
              />
            </div>
            <div
              className="[word-break:break-word] font-['Instrument_Sans:Medium'] font-medium leading-[0] relative shrink-0 text-[#fcfcfc] text-[12px] tracking-[0.48px] uppercase whitespace-nowrap"
              data-node-id="1942:4165"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              <p className="leading-[1.33] mb-0">Better Fast</p>
              <p className="leading-[1.33]">App Design · Web design</p>
            </div>
          </div>
        </Marquee>
        <div
          className="[word-break:break-word] content-stretch flex items-end justify-between overflow-clip relative shrink-0 w-full"
          data-node-id="1942:4166"
          data-name="Split headline"
        >
          <p
            className="font-['Instrument_Serif:Regular'] leading-none not-italic relative shrink-0 text-[#fcfcfc] text-[240px] tracking-[-9.6px] whitespace-nowrap"
            data-node-id="1942:4167"
          >
            Our
          </p>
          <div className="flex flex-col gap-[16px] shrink-0 w-[283px] self-end mb-[8px]" data-node-id="2006:11019" data-name="Frame 20">
            <img alt="Product redesign" className="block h-[120px] w-[283px] object-cover rounded-[1000px]" data-node-id="2006:11020" src={`${assetPathPrefix}/case-pill.jpg`} />
            <p
            className="font-['Instrument_Sans:Regular'] font-normal leading-[1.6] relative shrink-0 text-[#ababab] text-[16px] tracking-[-0.16px] w-[240px]"
            data-node-id="1942:4168"
            style={{ fontVariationSettings: '"wdth" 100' }}
          >
            Ten products for funded AI, Web3 and B2B SaaS teams, from first MVP to full platform.
          </p>
          </div>
          <p
            className="font-['Instrument_Serif:Italic'] italic leading-none relative shrink-0 text-[#e11438] text-[240px] tracking-[-9.6px] whitespace-nowrap"
            data-node-id="1942:4169"
          >
            work
          </p>
        </div>
      </div>
      <div
        className="bg-black content-stretch flex flex-col gap-[64px] items-start overflow-clip px-[150px] py-[100px] relative shrink-0 w-full"
        data-node-id="1942:4170"
        data-name="Services · V1 · Numbered index · Dark"
      >
        <div
          className="[word-break:break-word] content-stretch flex items-end justify-between overflow-clip relative shrink-0 w-full whitespace-nowrap"
          data-node-id="1942:4171"
          data-name="Header"
        >
          <div
            className="content-stretch flex flex-col gap-[24px] items-start overflow-clip relative shrink-0"
            data-node-id="1942:4172"
            data-name="Title"
          >
            <p
              className="font-['Instrument_Sans:Medium'] font-medium leading-[1.33] relative shrink-0 text-[#ababab] text-[12px] tracking-[0.48px] uppercase"
              data-node-id="1942:4173"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              What we do
            </p>
            <p
              className="font-['Instrument_Serif:Italic'] italic leading-[1.05] relative shrink-0 text-[#e11438] text-[64px] tracking-[-1.92px]"
              data-node-id="1942:4174"
            >
              Services
            </p>
          </div>
          <p
            className="font-['Doto:SemiBold'] font-semibold leading-none relative shrink-0 text-[#fcfcfc] text-[96px] tracking-[-3.84px]"
            data-node-id="1942:4175"
            style={{ fontVariationSettings: '"ROND" 0' }}
          >
            (06)
          </p>
        </div>
        <div
          className="bg-[#39393b] h-px relative shrink-0 w-full"
          data-node-id="1942:4176"
          data-name="Rule"
        />
        <div
          className="content-stretch flex gap-[40px] items-start overflow-clip relative shrink-0 w-full"
          data-node-id="1942:4177"
          data-name="Body"
        >
          <div
            className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[200px]"
            data-node-id="1942:4178"
            data-name="Numbers"
          >
            <div
              className="content-stretch flex h-[68px] items-center overflow-clip relative shrink-0"
              data-node-id="1942:4179"
              data-name="Row 1"
            >
              <p
                className="[word-break:break-word] font-['Doto:SemiBold'] font-semibold leading-none relative shrink-0 text-[#6b6b69] text-[40px] tracking-[-1.6px] whitespace-nowrap"
                data-node-id="1942:4180"
                style={{ fontVariationSettings: '"ROND" 0' }}
              >
                01
              </p>
            </div>
            <div
              className="content-stretch flex h-[68px] items-center overflow-clip relative shrink-0"
              data-node-id="1942:4181"
              data-name="Row 2"
            >
              <p
                className="[word-break:break-word] font-['Doto:SemiBold'] font-semibold leading-none relative shrink-0 text-[#6b6b69] text-[40px] tracking-[-1.6px] whitespace-nowrap"
                data-node-id="1942:4182"
                style={{ fontVariationSettings: '"ROND" 0' }}
              >
                02
              </p>
            </div>
            <div
              className="content-stretch flex h-[68px] items-center overflow-clip relative shrink-0"
              data-node-id="1942:4183"
              data-name="Row 3"
            >
              <p
                className="[word-break:break-word] font-['Doto:SemiBold'] font-semibold leading-none relative shrink-0 text-[#e11438] text-[40px] tracking-[-1.6px] whitespace-nowrap"
                data-node-id="1942:4184"
                style={{ fontVariationSettings: '"ROND" 0' }}
              >
                03
              </p>
            </div>
            <div
              className="content-stretch flex h-[68px] items-center overflow-clip relative shrink-0"
              data-node-id="1942:4185"
              data-name="Row 4"
            >
              <p
                className="[word-break:break-word] font-['Doto:SemiBold'] font-semibold leading-none relative shrink-0 text-[#6b6b69] text-[40px] tracking-[-1.6px] whitespace-nowrap"
                data-node-id="1942:4186"
                style={{ fontVariationSettings: '"ROND" 0' }}
              >
                04
              </p>
            </div>
            <div
              className="content-stretch flex h-[68px] items-center overflow-clip relative shrink-0"
              data-node-id="1942:4187"
              data-name="Row 5"
            >
              <p
                className="[word-break:break-word] font-['Doto:SemiBold'] font-semibold leading-none relative shrink-0 text-[#6b6b69] text-[40px] tracking-[-1.6px] whitespace-nowrap"
                data-node-id="1942:4188"
                style={{ fontVariationSettings: '"ROND" 0' }}
              >
                05
              </p>
            </div>
            <div
              className="content-stretch flex h-[68px] items-center overflow-clip relative shrink-0"
              data-node-id="1942:4189"
              data-name="Row 6"
            >
              <p
                className="[word-break:break-word] font-['Doto:SemiBold'] font-semibold leading-none relative shrink-0 text-[#6b6b69] text-[40px] tracking-[-1.6px] whitespace-nowrap"
                data-node-id="1942:4190"
                style={{ fontVariationSettings: '"ROND" 0' }}
              >
                06
              </p>
            </div>
          </div>
          <div
            className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative"
            data-node-id="1942:4191"
            data-name="Service names"
          >
            <div
              className="content-stretch flex h-[68px] items-center overflow-clip relative shrink-0"
              data-node-id="1942:4192"
              data-name="Websites"
            >
              <p
                className="[word-break:break-word] font-['Instrument_Serif:Regular'] leading-[1.1] not-italic relative shrink-0 text-[#6b6b69] text-[48px] tracking-[-1.92px] whitespace-nowrap"
                data-node-id="1942:4193"
              >
                Websites
              </p>
            </div>
            <div
              className="content-stretch flex h-[68px] items-center overflow-clip relative shrink-0"
              data-node-id="1942:4194"
              data-name="Application"
            >
              <p
                className="[word-break:break-word] font-['Instrument_Serif:Regular'] leading-[1.1] not-italic relative shrink-0 text-[#6b6b69] text-[48px] tracking-[-1.92px] whitespace-nowrap"
                data-node-id="1942:4195"
              >
                Application
              </p>
            </div>
            <div
              className="content-stretch flex h-[68px] items-center overflow-clip relative shrink-0"
              data-node-id="1942:4196"
              data-name="Product redesign"
            >
              <p
                className="[word-break:break-word] font-['Instrument_Serif:Regular'] leading-[1.1] not-italic relative shrink-0 text-[#fcfcfc] text-[48px] tracking-[-1.92px] whitespace-nowrap"
                data-node-id="1942:4197"
              >
                Product redesign
              </p>
            </div>
            <div
              className="content-stretch flex h-[68px] items-center overflow-clip relative shrink-0"
              data-node-id="1942:4198"
              data-name="Founder Videos"
            >
              <p
                className="[word-break:break-word] font-['Instrument_Serif:Regular'] leading-[1.1] not-italic relative shrink-0 text-[#6b6b69] text-[48px] tracking-[-1.92px] whitespace-nowrap"
                data-node-id="1942:4199"
              >
                Founder Videos
              </p>
            </div>
            <div
              className="content-stretch flex h-[68px] items-center overflow-clip relative shrink-0"
              data-node-id="1942:4200"
              data-name="Branding"
            >
              <p
                className="[word-break:break-word] font-['Instrument_Serif:Regular'] leading-[1.1] not-italic relative shrink-0 text-[#6b6b69] text-[48px] tracking-[-1.92px] whitespace-nowrap"
                data-node-id="1942:4201"
              >
                Branding
              </p>
            </div>
            <div
              className="content-stretch flex h-[68px] items-center overflow-clip relative shrink-0"
              data-node-id="1942:4202"
              data-name="Animation Videos"
            >
              <p
                className="[word-break:break-word] font-['Instrument_Serif:Regular'] leading-[1.1] not-italic relative shrink-0 text-[#6b6b69] text-[48px] tracking-[-1.92px] whitespace-nowrap"
                data-node-id="1942:4203"
              >
                Animation Videos
              </p>
            </div>
          </div>
          <div
            className="content-stretch flex flex-col gap-[24px] items-start overflow-clip relative shrink-0 w-[400px]"
            data-node-id="1942:4204"
            data-name="Active service detail"
          >
            <div
              className="h-[280px] relative rounded-[4px] shrink-0 w-[400px]"
              data-node-id="1942:4205"
              data-name="Image · Product redesign"
            >
              <img
                alt=""
                className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[4px] size-full"
                src={imgImageProductRedesign}
              />
            </div>
            <p
              className="[word-break:break-word] font-['Instrument_Sans:Regular'] font-normal leading-[1.6] min-w-full relative shrink-0 text-[#d6d6d6] text-[16px] tracking-[-0.16px] w-[min-content]"
              data-node-id="1942:4206"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              Fix cluttered UX and give your SaaS a modern look.
            </p>
            <div
              className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0"
              data-node-id="1942:4207"
              data-name="Tags"
            >
              <div
                className="border border-[#39393b] border-solid content-stretch flex items-start overflow-clip px-[10px] py-[6px] relative rounded-[999px] shrink-0"
                data-node-id="1942:4208"
                data-name="Tag"
              >
                <p
                  className="[word-break:break-word] font-['Instrument_Sans:Medium'] font-medium leading-[1.33] relative shrink-0 text-[#d6d6d6] text-[12px] tracking-[0.48px] uppercase whitespace-nowrap"
                  data-node-id="1942:4209"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  UX AUDIT
                </p>
              </div>
              <div
                className="border border-[#39393b] border-solid content-stretch flex items-start overflow-clip px-[10px] py-[6px] relative rounded-[999px] shrink-0"
                data-node-id="1942:4210"
                data-name="Tag"
              >
                <p
                  className="[word-break:break-word] font-['Instrument_Sans:Medium'] font-medium leading-[1.33] relative shrink-0 text-[#d6d6d6] text-[12px] tracking-[0.48px] uppercase whitespace-nowrap"
                  data-node-id="1942:4211"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  UI REFRESH
                </p>
              </div>
              <div
                className="border border-[#39393b] border-solid content-stretch flex items-start overflow-clip px-[10px] py-[6px] relative rounded-[999px] shrink-0"
                data-node-id="1942:4212"
                data-name="Tag"
              >
                <p
                  className="[word-break:break-word] font-['Instrument_Sans:Medium'] font-medium leading-[1.33] relative shrink-0 text-[#d6d6d6] text-[12px] tracking-[0.48px] uppercase whitespace-nowrap"
                  data-node-id="1942:4213"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  CONVERSION LIFT
                </p>
              </div>
            </div>
            <div
              className="bg-[#e11438] content-stretch flex items-start overflow-clip px-[20px] py-[12px] relative rounded-[999px] shrink-0"
              data-node-id="1942:4214"
              data-name="Button · Book a call"
            >
              <p
                className="[word-break:break-word] font-['Instrument_Sans:Medium'] font-medium leading-[1.6] relative shrink-0 text-[#fcfcfc] text-[16px] tracking-[-0.16px] whitespace-nowrap"
                data-node-id="1942:4215"
                style={{ fontVariationSettings: '"wdth" 100' }}
              >
                Book a call
              </p>
            </div>
          </div>
        </div>
      </div>
      <div
        className="bg-black content-stretch flex flex-col gap-[64px] items-start overflow-clip px-[150px] py-[100px] relative shrink-0 w-full"
        data-node-id="1942:4216"
        data-name="How we work · V1 · Stems and timeline (V1 style)"
      >
        <div
          className="[word-break:break-word] content-stretch flex items-end justify-between overflow-clip relative shrink-0 w-full"
          data-node-id="1942:4217"
          data-name="Header"
        >
          <div
            className="content-stretch flex flex-col gap-[24px] items-start overflow-clip relative shrink-0 whitespace-nowrap"
            data-node-id="1942:4218"
            data-name="Title block"
          >
            <p
              className="font-['Instrument_Sans:Medium'] font-medium leading-[1.33] relative shrink-0 text-[#ababab] text-[12px] tracking-[0.48px] uppercase"
              data-node-id="1942:4219"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              How we work
            </p>
            <p
              className="font-['Instrument_Serif:Regular'] leading-[0] not-italic relative shrink-0 text-[#fcfcfc] text-[0px] tracking-[-1.92px]"
              data-node-id="1942:4220"
            >
              <span className="leading-[1.05] text-[64px]">{`Design process & `}</span>
              <span className="font-['Instrument_Serif:Italic'] italic leading-[1.05] text-[#e11438] text-[64px]">
                timeline.
              </span>
            </p>
          </div>
          <p
            className="font-['Instrument_Sans:Regular'] font-normal leading-[1.6] relative shrink-0 text-[#ababab] text-[16px] tracking-[-0.16px] w-[400px]"
            data-node-id="1942:4221"
            style={{ fontVariationSettings: '"wdth" 100' }}
          >
            A clear path from the first call to launch. Published pricing, fixed scope and one point
            of contact the whole way.
          </p>
        </div>
        <div
          className="h-[520px] relative shrink-0 w-full"
          data-node-id="1942:4222"
          data-name="Timeline"
        >
          <div
            className="absolute bg-[#39393b] h-[12px] left-0 top-[466px] w-px"
            data-node-id="1942:4223"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[8px] top-[466px] w-px"
            data-node-id="1942:4224"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[16px] top-[466px] w-px"
            data-node-id="1942:4225"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[24px] top-[466px] w-px"
            data-node-id="1942:4226"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[32px] top-[466px] w-px"
            data-node-id="1942:4227"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[40px] top-[466px] w-px"
            data-node-id="1942:4228"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[48px] top-[466px] w-px"
            data-node-id="1942:4229"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[56px] top-[466px] w-px"
            data-node-id="1942:4230"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[64px] top-[466px] w-px"
            data-node-id="1942:4231"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[72px] top-[466px] w-px"
            data-node-id="1942:4232"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[80px] top-[466px] w-px"
            data-node-id="1942:4233"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[88px] top-[466px] w-px"
            data-node-id="1942:4234"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[96px] top-[466px] w-px"
            data-node-id="1942:4235"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[104px] top-[466px] w-px"
            data-node-id="1942:4236"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[112px] top-[466px] w-px"
            data-node-id="1942:4237"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[120px] top-[466px] w-px"
            data-node-id="1942:4238"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[128px] top-[466px] w-px"
            data-node-id="1942:4239"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[136px] top-[466px] w-px"
            data-node-id="1942:4240"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[144px] top-[466px] w-px"
            data-node-id="1942:4241"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[152px] top-[466px] w-px"
            data-node-id="1942:4242"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[160px] top-[466px] w-px"
            data-node-id="1942:4243"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[168px] top-[466px] w-px"
            data-node-id="1942:4244"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[176px] top-[466px] w-px"
            data-node-id="1942:4245"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[184px] top-[466px] w-px"
            data-node-id="1942:4246"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[192px] top-[466px] w-px"
            data-node-id="1942:4247"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[200px] top-[466px] w-px"
            data-node-id="1942:4248"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[208px] top-[466px] w-px"
            data-node-id="1942:4249"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[216px] top-[466px] w-px"
            data-node-id="1942:4250"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[224px] top-[466px] w-px"
            data-node-id="1942:4251"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[232px] top-[466px] w-px"
            data-node-id="1942:4252"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[240px] top-[466px] w-px"
            data-node-id="1942:4253"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[248px] top-[466px] w-px"
            data-node-id="1942:4254"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[256px] top-[466px] w-px"
            data-node-id="1942:4255"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[264px] top-[466px] w-px"
            data-node-id="1942:4256"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[272px] top-[466px] w-px"
            data-node-id="1942:4257"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[280px] top-[466px] w-px"
            data-node-id="1942:4258"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[288px] top-[466px] w-px"
            data-node-id="1942:4259"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[296px] top-[466px] w-px"
            data-node-id="1942:4260"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[304px] top-[466px] w-px"
            data-node-id="1942:4261"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[312px] top-[466px] w-px"
            data-node-id="1942:4262"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[320px] top-[466px] w-px"
            data-node-id="1942:4263"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[328px] top-[466px] w-px"
            data-node-id="1942:4264"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[336px] top-[466px] w-px"
            data-node-id="1942:4265"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[344px] top-[466px] w-px"
            data-node-id="1942:4266"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[352px] top-[466px] w-px"
            data-node-id="1942:4267"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[360px] top-[466px] w-px"
            data-node-id="1942:4268"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[368px] top-[466px] w-px"
            data-node-id="1942:4269"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[376px] top-[466px] w-px"
            data-node-id="1942:4270"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[384px] top-[466px] w-px"
            data-node-id="1942:4271"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[392px] top-[466px] w-px"
            data-node-id="1942:4272"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[400px] top-[466px] w-px"
            data-node-id="1942:4273"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[408px] top-[466px] w-px"
            data-node-id="1942:4274"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[416px] top-[466px] w-px"
            data-node-id="1942:4275"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[424px] top-[466px] w-px"
            data-node-id="1942:4276"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[432px] top-[466px] w-px"
            data-node-id="1942:4277"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[440px] top-[466px] w-px"
            data-node-id="1942:4278"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[448px] top-[466px] w-px"
            data-node-id="1942:4279"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[456px] top-[466px] w-px"
            data-node-id="1942:4280"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[464px] top-[466px] w-px"
            data-node-id="1942:4281"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[472px] top-[466px] w-px"
            data-node-id="1942:4282"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[480px] top-[466px] w-px"
            data-node-id="1942:4283"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[488px] top-[466px] w-px"
            data-node-id="1942:4284"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[496px] top-[466px] w-px"
            data-node-id="1942:4285"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[504px] top-[466px] w-px"
            data-node-id="1942:4286"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[512px] top-[466px] w-px"
            data-node-id="1942:4287"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[520px] top-[466px] w-px"
            data-node-id="1942:4288"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[528px] top-[466px] w-px"
            data-node-id="1942:4289"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[536px] top-[466px] w-px"
            data-node-id="1942:4290"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[544px] top-[466px] w-px"
            data-node-id="1942:4291"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[552px] top-[466px] w-px"
            data-node-id="1942:4292"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[560px] top-[466px] w-px"
            data-node-id="1942:4293"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[568px] top-[466px] w-px"
            data-node-id="1942:4294"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[576px] top-[466px] w-px"
            data-node-id="1942:4295"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[584px] top-[466px] w-px"
            data-node-id="1942:4296"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[592px] top-[466px] w-px"
            data-node-id="1942:4297"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[600px] top-[466px] w-px"
            data-node-id="1942:4298"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[608px] top-[466px] w-px"
            data-node-id="1942:4299"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[616px] top-[466px] w-px"
            data-node-id="1942:4300"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[624px] top-[466px] w-px"
            data-node-id="1942:4301"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[632px] top-[466px] w-px"
            data-node-id="1942:4302"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[640px] top-[466px] w-px"
            data-node-id="1942:4303"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[648px] top-[466px] w-px"
            data-node-id="1942:4304"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[656px] top-[466px] w-px"
            data-node-id="1942:4305"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[664px] top-[466px] w-px"
            data-node-id="1942:4306"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[672px] top-[466px] w-px"
            data-node-id="1942:4307"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[680px] top-[466px] w-px"
            data-node-id="1942:4308"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[688px] top-[466px] w-px"
            data-node-id="1942:4309"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[696px] top-[466px] w-px"
            data-node-id="1942:4310"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[704px] top-[466px] w-px"
            data-node-id="1942:4311"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[712px] top-[466px] w-px"
            data-node-id="1942:4312"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[720px] top-[466px] w-px"
            data-node-id="1942:4313"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[728px] top-[466px] w-px"
            data-node-id="1942:4314"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[736px] top-[466px] w-px"
            data-node-id="1942:4315"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[744px] top-[466px] w-px"
            data-node-id="1942:4316"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[752px] top-[466px] w-px"
            data-node-id="1942:4317"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[760px] top-[466px] w-px"
            data-node-id="1942:4318"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[768px] top-[466px] w-px"
            data-node-id="1942:4319"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[776px] top-[466px] w-px"
            data-node-id="1942:4320"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[784px] top-[466px] w-px"
            data-node-id="1942:4321"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[792px] top-[466px] w-px"
            data-node-id="1942:4322"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[800px] top-[466px] w-px"
            data-node-id="1942:4323"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[808px] top-[466px] w-px"
            data-node-id="1942:4324"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[816px] top-[466px] w-px"
            data-node-id="1942:4325"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[824px] top-[466px] w-px"
            data-node-id="1942:4326"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[832px] top-[466px] w-px"
            data-node-id="1942:4327"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[840px] top-[466px] w-px"
            data-node-id="1942:4328"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[848px] top-[466px] w-px"
            data-node-id="1942:4329"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[856px] top-[466px] w-px"
            data-node-id="1942:4330"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[864px] top-[466px] w-px"
            data-node-id="1942:4331"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[872px] top-[466px] w-px"
            data-node-id="1942:4332"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[880px] top-[466px] w-px"
            data-node-id="1942:4333"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[888px] top-[466px] w-px"
            data-node-id="1942:4334"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[896px] top-[466px] w-px"
            data-node-id="1942:4335"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[904px] top-[466px] w-px"
            data-node-id="1942:4336"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[912px] top-[466px] w-px"
            data-node-id="1942:4337"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[920px] top-[466px] w-px"
            data-node-id="1942:4338"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[928px] top-[466px] w-px"
            data-node-id="1942:4339"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[936px] top-[466px] w-px"
            data-node-id="1942:4340"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[944px] top-[466px] w-px"
            data-node-id="1942:4341"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[952px] top-[466px] w-px"
            data-node-id="1942:4342"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[960px] top-[466px] w-px"
            data-node-id="1942:4343"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[968px] top-[466px] w-px"
            data-node-id="1942:4344"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[976px] top-[466px] w-px"
            data-node-id="1942:4345"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[984px] top-[466px] w-px"
            data-node-id="1942:4346"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[992px] top-[466px] w-px"
            data-node-id="1942:4347"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[1000px] top-[466px] w-px"
            data-node-id="1942:4348"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[1008px] top-[466px] w-px"
            data-node-id="1942:4349"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[1016px] top-[466px] w-px"
            data-node-id="1942:4350"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[1024px] top-[466px] w-px"
            data-node-id="1942:4351"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[1032px] top-[466px] w-px"
            data-node-id="1942:4352"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[1040px] top-[466px] w-px"
            data-node-id="1942:4353"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[1048px] top-[466px] w-px"
            data-node-id="1942:4354"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[1056px] top-[466px] w-px"
            data-node-id="1942:4355"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[1064px] top-[466px] w-px"
            data-node-id="1942:4356"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[1072px] top-[466px] w-px"
            data-node-id="1942:4357"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[1080px] top-[466px] w-px"
            data-node-id="1942:4358"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[1088px] top-[466px] w-px"
            data-node-id="1942:4359"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[1096px] top-[466px] w-px"
            data-node-id="1942:4360"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[1104px] top-[466px] w-px"
            data-node-id="1942:4361"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[1112px] top-[466px] w-px"
            data-node-id="1942:4362"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[1120px] top-[466px] w-px"
            data-node-id="1942:4363"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[1128px] top-[466px] w-px"
            data-node-id="1942:4364"
            data-name="Tick"
          />
          <div
            className="absolute bg-[#39393b] h-[12px] left-[1136px] top-[466px] w-px"
            data-node-id="1942:4365"
            data-name="Tick"
          />
          <div
            className="absolute bg-gradient-to-b from-[rgba(225,20,56,0)] h-[110px] left-[89.5px] to-[#e11438] top-[330px] w-px"
            data-node-id="1942:4366"
            data-name="Stem"
          />
          <div
            className="absolute left-[85.5px] size-[9px] top-[436px]"
            data-node-id="1942:4367"
            data-name="Dot"
          >
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDot} />
          </div>
          <div
            className="absolute left-[87px] size-[6px] top-[327px]"
            data-node-id="1942:4368"
            data-name="Top dot"
          >
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTopDot} />
          </div>
          <p
            className="-translate-x-1/2 [word-break:break-word] absolute font-['Instrument_Sans:Medium'] font-medium leading-[1.6] left-[90px] text-[#fcfcfc] text-[16px] text-center top-[266px] tracking-[-0.16px] w-[200px]"
            data-node-id="1942:4369"
            style={{ fontVariationSettings: '"wdth" 100' }}
          >
            Discovery call
          </p>
          <p
            className="-translate-x-1/2 [word-break:break-word] absolute font-['Instrument_Sans:Regular'] font-normal leading-[1.5] left-[90px] text-[#ababab] text-[14px] text-center top-[292px] w-[200px]"
            data-node-id="1942:4370"
            style={{ fontVariationSettings: '"wdth" 100' }}
          >
            Day 1
          </p>
          <div
            className="absolute bg-black border border-[#39393b] border-solid content-stretch flex items-start left-[52.5px] overflow-clip px-[12px] py-[6px] rounded-[999px] top-[457px]"
            data-node-id="1942:4371"
            data-name="Chip · Step 01"
          >
            <p
              className="[word-break:break-word] font-['Instrument_Sans:Medium'] font-medium leading-[1.33] relative shrink-0 text-[#fcfcfc] text-[12px] tracking-[0.48px] uppercase whitespace-nowrap"
              data-node-id="1942:4372"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              Step 01
            </p>
          </div>
          <div
            className="absolute bg-gradient-to-b from-[rgba(225,20,56,0)] h-[180px] left-[329.5px] to-[#e11438] top-[260px] w-px"
            data-node-id="1942:4373"
            data-name="Stem"
          />
          <div
            className="absolute left-[325.5px] size-[9px] top-[436px]"
            data-node-id="1942:4374"
            data-name="Dot"
          >
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDot} />
          </div>
          <div
            className="absolute left-[327px] size-[6px] top-[257px]"
            data-node-id="1942:4375"
            data-name="Top dot"
          >
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTopDot} />
          </div>
          <p
            className="-translate-x-1/2 [word-break:break-word] absolute font-['Instrument_Sans:Medium'] font-medium leading-[1.6] left-[330px] text-[#fcfcfc] text-[16px] text-center top-[196px] tracking-[-0.16px] w-[200px]"
            data-node-id="1942:4376"
            style={{ fontVariationSettings: '"wdth" 100' }}
          >
            Plan and scope
          </p>
          <p
            className="-translate-x-1/2 [word-break:break-word] absolute font-['Instrument_Sans:Regular'] font-normal leading-[1.5] left-[330px] text-[#ababab] text-[14px] text-center top-[222px] w-[200px]"
            data-node-id="1942:4377"
            style={{ fontVariationSettings: '"wdth" 100' }}
          >
            Week 1
          </p>
          <div
            className="absolute bg-black border border-[#39393b] border-solid content-stretch flex items-start left-[291.5px] overflow-clip px-[12px] py-[6px] rounded-[999px] top-[457px]"
            data-node-id="1942:4378"
            data-name="Chip · Step 02"
          >
            <p
              className="[word-break:break-word] font-['Instrument_Sans:Medium'] font-medium leading-[1.33] relative shrink-0 text-[#fcfcfc] text-[12px] tracking-[0.48px] uppercase whitespace-nowrap"
              data-node-id="1942:4379"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              Step 02
            </p>
          </div>
          <div
            className="absolute bg-gradient-to-b from-[rgba(225,20,56,0)] h-[250px] left-[569.5px] to-[#e11438] top-[190px] w-px"
            data-node-id="1942:4380"
            data-name="Stem"
          />
          <div
            className="absolute left-[565.5px] size-[9px] top-[436px]"
            data-node-id="1942:4381"
            data-name="Dot"
          >
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDot} />
          </div>
          <div
            className="absolute left-[567px] size-[6px] top-[187px]"
            data-node-id="1942:4382"
            data-name="Top dot"
          >
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTopDot} />
          </div>
          <p
            className="-translate-x-1/2 [word-break:break-word] absolute font-['Instrument_Sans:Medium'] font-medium leading-[1.6] left-[570px] text-[#fcfcfc] text-[16px] text-center top-[126px] tracking-[-0.16px] w-[200px]"
            data-node-id="1942:4383"
            style={{ fontVariationSettings: '"wdth" 100' }}
          >
            Design
          </p>
          <p
            className="-translate-x-1/2 [word-break:break-word] absolute font-['Instrument_Sans:Regular'] font-normal leading-[1.5] left-[570px] text-[#ababab] text-[14px] text-center top-[152px] w-[200px]"
            data-node-id="1942:4384"
            style={{ fontVariationSettings: '"wdth" 100' }}
          >
            Weeks 2–6
          </p>
          <div
            className="absolute bg-black border border-[#39393b] border-solid content-stretch flex items-start left-[531.5px] overflow-clip px-[12px] py-[6px] rounded-[999px] top-[457px]"
            data-node-id="1942:4385"
            data-name="Chip · Step 03"
          >
            <p
              className="[word-break:break-word] font-['Instrument_Sans:Medium'] font-medium leading-[1.33] relative shrink-0 text-[#fcfcfc] text-[12px] tracking-[0.48px] uppercase whitespace-nowrap"
              data-node-id="1942:4386"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              Step 03
            </p>
          </div>
          <div
            className="absolute bg-gradient-to-b from-[rgba(225,20,56,0)] h-[320px] left-[809.5px] to-[#e11438] top-[120px] w-px"
            data-node-id="1942:4387"
            data-name="Stem"
          />
          <div
            className="absolute left-[805.5px] size-[9px] top-[436px]"
            data-node-id="1942:4388"
            data-name="Dot"
          >
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDot} />
          </div>
          <div
            className="absolute left-[807px] size-[6px] top-[117px]"
            data-node-id="1942:4389"
            data-name="Top dot"
          >
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTopDot} />
          </div>
          <p
            className="-translate-x-1/2 [word-break:break-word] absolute font-['Instrument_Sans:Medium'] font-medium leading-[1.6] left-[810px] text-[#fcfcfc] text-[16px] text-center top-[56px] tracking-[-0.16px] w-[200px]"
            data-node-id="1942:4390"
            style={{ fontVariationSettings: '"wdth" 100' }}
          >
            Build
          </p>
          <p
            className="-translate-x-1/2 [word-break:break-word] absolute font-['Instrument_Sans:Regular'] font-normal leading-[1.5] left-[810px] text-[#ababab] text-[14px] text-center top-[82px] w-[200px]"
            data-node-id="1942:4391"
            style={{ fontVariationSettings: '"wdth" 100' }}
          >
            Weeks 4–8
          </p>
          <div
            className="absolute bg-black border border-[#39393b] border-solid content-stretch flex items-start left-[771px] overflow-clip px-[12px] py-[6px] rounded-[999px] top-[457px]"
            data-node-id="1942:4392"
            data-name="Chip · Step 04"
          >
            <p
              className="[word-break:break-word] font-['Instrument_Sans:Medium'] font-medium leading-[1.33] relative shrink-0 text-[#fcfcfc] text-[12px] tracking-[0.48px] uppercase whitespace-nowrap"
              data-node-id="1942:4393"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              Step 04
            </p>
          </div>
          <div
            className="absolute bg-gradient-to-b from-[rgba(225,20,56,0)] h-[390px] left-[1049.5px] to-[#e11438] top-[50px] w-px"
            data-node-id="1942:4394"
            data-name="Stem"
          />
          <div
            className="absolute left-[1045.5px] size-[9px] top-[436px]"
            data-node-id="1942:4395"
            data-name="Dot"
          >
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDot} />
          </div>
          <div
            className="absolute left-[1047px] size-[6px] top-[47px]"
            data-node-id="1942:4396"
            data-name="Top dot"
          >
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTopDot} />
          </div>
          <p
            className="-translate-x-1/2 [word-break:break-word] absolute font-['Instrument_Sans:Medium'] font-medium leading-[1.6] left-[1050px] text-[#fcfcfc] text-[16px] text-center top-[-14px] tracking-[-0.16px] w-[200px]"
            data-node-id="1942:4397"
            style={{ fontVariationSettings: '"wdth" 100' }}
          >
            Launch and handover
          </p>
          <p
            className="-translate-x-1/2 [word-break:break-word] absolute font-['Instrument_Sans:Regular'] font-normal leading-[1.5] left-[1050px] text-[#ababab] text-[14px] text-center top-[12px] w-[200px]"
            data-node-id="1942:4398"
            style={{ fontVariationSettings: '"wdth" 100' }}
          >
            Launch
          </p>
          <div
            className="absolute bg-black border border-[#39393b] border-solid content-stretch flex items-start left-[1011.5px] overflow-clip px-[12px] py-[6px] rounded-[999px] top-[457px]"
            data-node-id="1942:4399"
            data-name="Chip · Step 05"
          >
            <p
              className="[word-break:break-word] font-['Instrument_Sans:Medium'] font-medium leading-[1.33] relative shrink-0 text-[#fcfcfc] text-[12px] tracking-[0.48px] uppercase whitespace-nowrap"
              data-node-id="1942:4400"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              Step 05
            </p>
          </div>
          <div className="hop-x" aria-hidden="true" data-name="Jumping O">
            <div className="hop-y">
              <img alt="" className="hop-ball" src={imgOwlMark} />
            </div>
          </div>
        </div>
      </div>
      <div
        className="bg-black content-stretch flex flex-col items-start overflow-clip px-[150px] py-[100px] relative shrink-0 w-full"
        data-node-id="1980:8520"
        data-name="Footer V4 · Framed card on image"
      >
        <div
          className="absolute inset-0 overflow-clip"
          data-node-id="1980:8521"
          style={{
            backgroundImage:
              "linear-gradient(152.17590361574673deg, rgb(65, 12, 2) 8.3333%, rgb(18, 2, 0) 91.667%)",
          }}
          data-name="Silk · hero red"
        >
          <div
            className="absolute flex h-[2259.916px] items-center justify-center left-[-1066.73px] top-[-200px] w-[1391.616px]"
            data-node-id="1980:8522"
          >
            <div className="flex-none rotate-28">
              <div
                className="blur-[11px] h-[2400px] relative w-[300px]"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, rgba(47, 8, 3, 0) 0%, rgba(130, 34, 17, 0.675) 38%, rgba(196, 68, 28, 0.765) 50%, rgba(153, 41, 15, 0.54) 60%, rgba(47, 8, 3, 0) 100%)",
                }}
                data-name="Fold"
              />
            </div>
          </div>
          <div
            className="absolute flex h-[2203.579px] items-center justify-center left-[-746.73px] top-[-200px] w-[1285.662px]"
            data-node-id="1980:8523"
          >
            <div className="flex-none rotate-28">
              <div
                className="blur-[11px] h-[2400px] relative w-[180px]"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, rgba(47, 8, 3, 0) 0%, rgba(130, 34, 17, 0.412) 38%, rgba(196, 68, 28, 0.468) 50%, rgba(153, 41, 15, 0.33) 60%, rgba(47, 8, 3, 0) 100%)",
                }}
                data-name="Fold"
              />
            </div>
          </div>
          <div
            className="absolute flex h-[2278.695px] items-center justify-center left-[-506.73px] top-[-200px] w-[1426.934px]"
            data-node-id="1980:8524"
          >
            <div className="flex-none rotate-28">
              <div
                className="blur-[11px] h-[2400px] relative w-[340px]"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, rgba(47, 8, 3, 0) 0%, rgba(130, 34, 17, 0.75) 38%, rgba(196, 68, 28, 0.85) 50%, rgba(153, 41, 15, 0.6) 60%, rgba(47, 8, 3, 0) 100%)",
                }}
                data-name="Fold"
              />
            </div>
          </div>
          <div
            className="absolute flex h-[2194.19px] items-center justify-center left-[-166.73px] top-[-200px] w-[1268.003px]"
            data-node-id="1980:8525"
          >
            <div className="flex-none rotate-28">
              <div
                className="blur-[11px] h-[2400px] relative w-[160px]"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, rgba(47, 8, 3, 0) 0%, rgba(130, 34, 17, 0.338) 38%, rgba(196, 68, 28, 0.382) 50%, rgba(153, 41, 15, 0.27) 60%, rgba(47, 8, 3, 0) 100%)",
                }}
                data-name="Fold"
              />
            </div>
          </div>
          <div
            className="absolute flex h-[2250.526px] items-center justify-center left-[73.27px] top-[-200px] w-[1373.957px]"
            data-node-id="1980:8526"
          >
            <div className="flex-none rotate-28">
              <div
                className="blur-[11px] h-[2400px] relative w-[280px]"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, rgba(47, 8, 3, 0) 0%, rgba(130, 34, 17, 0.6) 38%, rgba(196, 68, 28, 0.68) 50%, rgba(153, 41, 15, 0.48) 60%, rgba(47, 8, 3, 0) 100%)",
                }}
                data-name="Fold"
              />
            </div>
          </div>
          <div
            className="absolute flex h-[2212.969px] items-center justify-center left-[373.27px] top-[-200px] w-[1303.321px]"
            data-node-id="1980:8527"
          >
            <div className="flex-none rotate-28">
              <div
                className="blur-[11px] h-[2400px] relative w-[200px]"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, rgba(47, 8, 3, 0) 0%, rgba(130, 34, 17, 0.45) 38%, rgba(196, 68, 28, 0.51) 50%, rgba(153, 41, 15, 0.36) 60%, rgba(47, 8, 3, 0) 100%)",
                }}
                data-name="Fold"
              />
            </div>
          </div>
          <div
            className="absolute flex h-[2269.305px] items-center justify-center left-[633.27px] top-[-200px] w-[1409.275px]"
            data-node-id="1980:8528"
          >
            <div className="flex-none rotate-28">
              <div
                className="blur-[11px] h-[2400px] relative w-[320px]"
                style={{
                  backgroundImage:
                    "linear-gradient(90deg, rgba(47, 8, 3, 0) 0%, rgba(130, 34, 17, 0.675) 38%, rgba(196, 68, 28, 0.765) 50%, rgba(153, 41, 15, 0.54) 60%, rgba(47, 8, 3, 0) 100%)",
                }}
                data-name="Fold"
              />
            </div>
          </div>
        </div>
        <div
          className="absolute inset-0 mix-blend-overlay opacity-22"
          data-node-id="1980:8529"
          data-name="Background · Formeta grain"
        >
          <img
            alt=""
            className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
            src={imgBackgroundFormetaGrain}
          />
        </div>
        <div
          className="absolute bg-gradient-to-b from-[rgba(0,0,0,0.1)] inset-0 to-[rgba(0,0,0,0.45)]"
          data-node-id="1980:8530"
          data-name="Shade"
        />
        <div
          className="bg-[#171819] h-[560px] overflow-clip relative rounded-[14px] shrink-0 w-[1140px]"
          data-node-id="1980:8531"
          data-name="Card"
        >
          <div
            className="absolute h-[560px] left-0 top-0 w-[1140px]"
            data-node-id="1980:8532"
            data-name="Photo / hands holding tablet (Haptic 1675:414)"
          >
            <img
              alt=""
              className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
              src={imgPhotoHandsHoldingTabletHaptic1675414}
            />
          </div>
          <div
            className="absolute bg-gradient-to-r from-[rgba(0,0,0,0.9)] h-[560px] left-0 to-[65%] to-[rgba(0,0,0,0)] top-0 via-[40%] via-[rgba(0,0,0,0.6)] w-[1140px]"
            data-node-id="1980:8533"
            data-name="Shade (left, for copy)"
          />
          <div
            className="absolute bg-gradient-to-b from-1/2 from-[rgba(0,0,0,0)] h-[560px] left-0 to-[rgba(0,0,0,0.55)] top-0 w-[1140px]"
            data-node-id="1980:8534"
            data-name="Shade (bottom)"
          />
          <div
            className="absolute content-stretch flex gap-[3.13px] h-[36px] items-end left-[48px] overflow-clip top-[40px]"
            data-node-id="1980:8535"
            data-name="Logo"
          >
            <div
              className="h-[31.249px] relative shrink-0 w-[20.356px]"
              data-node-id="I1980:8535;1618:3"
              data-name="Owl mark"
            >
              <div className="absolute inset-[-10.42%_-1.55%_-1.01%_-1.55%]">
                <img alt="" className="block max-w-none size-full" src={imgOwlMark} />
              </div>
            </div>
            <p
              className="[word-break:break-word] font-['Instrument_Sans:Medium'] font-medium leading-[normal] relative shrink-0 text-[18px] text-white tracking-[-0.36px] whitespace-nowrap"
              data-node-id="I1980:8535;1618:16"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              925 Studios
            </p>
          </div>
          <div
            className="absolute content-stretch flex flex-col gap-[24px] items-start left-[48px] overflow-clip top-[220px]"
            data-node-id="1980:8536"
            data-name="Copy"
          >
            <p
              className="[word-break:break-word] font-['Instrument_Serif:Regular'] leading-[0] not-italic relative shrink-0 text-[0px] text-white tracking-[-1.92px] w-[600px]"
              data-node-id="1980:8537"
            >
              <span className="leading-[1.05] text-[64px]">{`Creative partners for founders who `}</span>
              <span className="font-['Instrument_Serif:Italic'] italic leading-[1.05] text-[#e11438] text-[64px]">
                refuse
              </span>
              <span className="leading-[1.05] text-[64px]">{` to blend in.`}</span>
            </p>
            <p
              className="[word-break:break-word] font-['Instrument_Sans:Regular'] font-normal leading-[1.6] relative shrink-0 text-[16px] text-[rgba(255,255,255,0.72)] tracking-[-0.16px] w-[440px]"
              data-node-id="1980:8538"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              Websites, branding and product design. Leave your email and we’ll set up a call.
            </p>
            <div
              className="bg-[rgba(255,255,255,0.12)] border border-[rgba(255,255,255,0.2)] border-solid content-stretch flex h-[58px] items-center justify-between overflow-clip pl-[24px] pr-[4px] py-[4px] relative rounded-[999px] shrink-0 w-[460px]"
              data-node-id="1980:8539"
              data-name="Email form"
            >
              <input
                type="email"
                className="[word-break:break-word] font-['Instrument_Sans:Regular'] font-normal leading-[1.6] relative min-w-0 flex-1 text-[16px] text-white placeholder:text-[rgba(255,255,255,0.6)] tracking-[-0.16px] whitespace-nowrap bg-transparent outline-none"
                data-node-id="1980:8540"
                placeholder="Enter your work email"
                aria-label="Work email"
                style={{ fontVariationSettings: '"wdth" 100' }}
              />
              <div
                className="bg-[#e11438] content-stretch flex h-[50px] items-center justify-center overflow-clip px-[20px] py-[12px] relative rounded-[999px] shrink-0"
                data-node-id="1980:8541"
                data-name="Button / Book a call"
              >
                <p
                  className="[word-break:break-word] font-['Instrument_Sans:Medium'] font-medium leading-[1.6] relative shrink-0 text-[16px] text-[#fcfcfc] tracking-[-0.16px] whitespace-nowrap"
                  data-node-id="1980:8542"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  Book a call
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        className="bg-black content-stretch flex flex-col gap-[64px] items-start overflow-clip px-[150px] py-[100px] relative shrink-0 w-full"
        data-node-id="2020:11739"
        data-name="Award V14 · Tabbed staggered awards · V1 style"
      >
        <div
          className="[word-break:break-word] content-stretch flex items-end justify-between overflow-clip relative shrink-0 w-full"
          data-node-id="2020:11740"
          data-name="Header"
        >
          <div
            className="content-stretch flex flex-col gap-[24px] items-start overflow-clip relative shrink-0 whitespace-nowrap"
            data-node-id="2020:11741"
            data-name="Title"
          >
            <p
              className="font-['Instrument_Sans:Medium'] font-medium leading-[1.33] relative shrink-0 text-[#ababab] text-[12px] tracking-[0.48px] uppercase"
              data-node-id="2020:11742"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              RECOGNITION
            </p>
            <p
              className="font-['Instrument_Serif:Regular'] leading-[0] not-italic relative shrink-0 text-[#fcfcfc] text-[0px] tracking-[-1.92px]"
              data-node-id="2020:11743"
            >
              <span className="leading-[1.05] text-[64px]">{`Awards & `}</span>
              <span className="font-['Instrument_Serif:Italic'] italic leading-[1.05] text-[#e11438] text-[64px]">
                honours.
              </span>
            </p>
          </div>
          <p
            className="font-['Instrument_Sans:Regular'] font-normal leading-[1.6] relative shrink-0 text-[#ababab] text-[16px] tracking-[-0.16px] w-[360px]"
            data-node-id="2020:11744"
            style={{ fontVariationSettings: '"wdth" 100' }}
          >
            Independent juries and verified client reviews. The proof behind the work, kept plain
            and readable.
          </p>
        </div>
        <div
          className="award-stagger relative h-[494px] shrink-0 w-full"
          data-node-id="2020:11745"
          data-name="Card"
        >
          <div className="award-tile absolute w-[249px]" style={{ left: 0, top: 0 }}>
            <img
              alt="The SaaS-ies award"
              className="block h-[216px] w-[249px] object-cover rounded-[4px]"
              data-node-id="2020:11746"
              src={`${assetPathPrefix}/award-1.jpg`}
            />
            <p
              className="font-['Instrument_Sans:Regular'] font-normal leading-[1.6] mt-[16px] text-[#fcfcfc] text-[16px] tracking-[-0.16px]"
              data-node-id="2020:11747"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              Best AI SaaS & Web3 UI/UX Design Studio, The SaaS-ies
            </p>
            <p
              className="font-['Doto:SemiBold'] font-semibold leading-[1.6] mt-[24px] text-[#ababab] text-[16px]"
              data-node-id="2020:11748"
            >
              ~2026~
            </p>
          </div>
          <div className="award-tile absolute w-[249px]" style={{ left: 297, top: 80 }}>
            <img
              alt="Clutch award"
              className="block h-[216px] w-[249px] object-cover rounded-[4px]"
              data-node-id="2020:11749"
              src={`${assetPathPrefix}/award-2.jpg`}
            />
            <p
              className="font-['Instrument_Sans:Regular'] font-normal leading-[1.6] mt-[16px] text-[#fcfcfc] text-[16px] tracking-[-0.16px]"
              data-node-id="2020:11750"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              5.0 overall rating from verified client reviews on Clutch
            </p>
            <p
              className="font-['Doto:SemiBold'] font-semibold leading-[1.6] mt-[24px] text-[#ababab] text-[16px]"
              data-node-id="2020:11751"
            >
              ~2026~
            </p>
          </div>
          <div className="award-tile absolute w-[249px]" style={{ left: 594, top: 160 }}>
            <img
              alt="DesignRush award"
              className="block h-[216px] w-[249px] object-cover rounded-[4px]"
              data-node-id="2020:11752"
              src={`${assetPathPrefix}/award-3.jpg`}
            />
            <p
              className="font-['Instrument_Sans:Regular'] font-normal leading-[1.6] mt-[16px] text-[#fcfcfc] text-[16px] tracking-[-0.16px]"
              data-node-id="2020:11753"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              5.0 rated agency profile on DesignRush
            </p>
            <p
              className="font-['Doto:SemiBold'] font-semibold leading-[1.6] mt-[24px] text-[#ababab] text-[16px]"
              data-node-id="2020:11754"
            >
              ~2026~
            </p>
          </div>
          <div className="award-tile absolute w-[249px]" style={{ left: 891, top: 0 }}>
            <img
              alt="Behance award"
              className="block h-[216px] w-[249px] object-cover rounded-[4px]"
              data-node-id="2020:11755"
              src={`${assetPathPrefix}/award-4.jpg`}
            />
            <p
              className="font-['Instrument_Sans:Regular'] font-normal leading-[1.6] mt-[16px] text-[#fcfcfc] text-[16px] tracking-[-0.16px]"
              data-node-id="2020:11756"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              Product and web design portfolio on Behance
            </p>
            <p
              className="font-['Doto:SemiBold'] font-semibold leading-[1.6] mt-[24px] text-[#ababab] text-[16px]"
              data-node-id="2020:11757"
            >
              ~2026~
            </p>
          </div>
        </div>
      </div>
      <div
        className="bg-black content-stretch flex flex-col gap-[64px] items-start overflow-clip py-[100px] relative shrink-0 w-full"
        data-node-id="1942:4462"
        data-name="Gallery · V2 · Offset wall"
      >
        <div
          className="[word-break:break-word] content-stretch flex items-end justify-between overflow-clip px-[150px] relative shrink-0 w-full"
          data-node-id="1942:4463"
          data-name="Header"
        >
          <div
            className="content-stretch flex flex-col gap-[24px] items-start overflow-clip relative shrink-0 whitespace-nowrap"
            data-node-id="1942:4464"
            data-name="Heading"
          >
            <p
              className="font-['Instrument_Sans:Medium'] font-medium leading-[1.33] relative shrink-0 text-[#ababab] text-[12px] tracking-[0.48px] uppercase"
              data-node-id="1942:4465"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              Gallery
            </p>
            <p
              className="font-['Instrument_Serif:Italic'] italic leading-[1.05] relative shrink-0 text-[#e11438] text-[64px] tracking-[-1.92px]"
              data-node-id="1942:4466"
            >
              Shot, shipped and shared
            </p>
          </div>
          <p
            className="font-['Instrument_Sans:Regular'] font-normal leading-[1.6] relative shrink-0 text-[#ababab] text-[16px] tracking-[-0.16px] w-[360px]"
            data-node-id="1942:4467"
            style={{ fontVariationSettings: '"wdth" 100' }}
          >
            A running wall of product screens, brand pieces and campaign stills from the studio.
          </p>
        </div>
        <Marquee
          className="gallery-marquee h-[312px]"
          data-node-id="1942:4468"
          data-name="Circles"
          groupClassName="relative h-[312px] w-[1794px]"
        >
          <div className="absolute inset-y-0 left-[150px]">
            <div
              className="absolute left-[-150px] size-[312px] top-0"
              data-node-id="1942:4469"
              data-name="Photo · Big · bleed left"
            >
              <img
                alt=""
                className="absolute block inset-0 max-w-none size-full"
                height="312"
                src={imgPhotoBigBleedLeft}
                width="312"
              />
            </div>
            <div
              className="absolute left-[174px] size-[150px] top-0"
              data-node-id="1942:4470"
              data-name="Photo · Small"
            >
              <img
                alt=""
                className="absolute block inset-0 max-w-none size-full"
                height="150"
                src={imgPhotoSmall}
                width="150"
              />
            </div>
            <div
              className="absolute left-[174px] size-[150px] top-[162px]"
              data-node-id="1942:4471"
              data-name="Photo · Small"
            >
              <img
                alt=""
                className="absolute block inset-0 max-w-none size-full"
                height="150"
                src={imgPhotoSmall1}
                width="150"
              />
            </div>
            <div
              className="absolute left-[336px] size-[150px] top-0"
              data-node-id="1942:4472"
              data-name="Photo · Small"
            >
              <img
                alt=""
                className="absolute block inset-0 max-w-none size-full"
                height="150"
                src={imgPhotoSmall2}
                width="150"
              />
            </div>
            <div
              className="absolute left-[336px] size-[150px] top-[162px]"
              data-node-id="1942:4473"
              data-name="Photo · Small"
            >
              <img
                alt=""
                className="absolute block inset-0 max-w-none size-full"
                height="150"
                src={imgPhotoSmall3}
                width="150"
              />
            </div>
            <div
              className="absolute left-[510px] size-[312px] top-0"
              data-node-id="1942:4474"
              data-name="Photo · Big"
            >
              <img
                alt=""
                className="absolute block inset-0 max-w-none size-full"
                height="312"
                src={imgPhotoBig}
                width="312"
              />
            </div>
            <div
              className="absolute left-[834px] size-[312px] top-0"
              data-node-id="1942:4475"
              data-name="Photo · Big"
            >
              <img
                alt=""
                className="absolute block inset-0 max-w-none size-full"
                height="312"
                src={imgPhotoBig1}
                width="312"
              />
            </div>
            <div
              className="absolute left-[1158px] size-[150px] top-0"
              data-node-id="1942:4476"
              data-name="Photo · Small"
            >
              <img
                alt=""
                className="absolute block inset-0 max-w-none size-full"
                height="150"
                src={imgPhotoSmall4}
                width="150"
              />
            </div>
            <div
              className="absolute left-[1158px] size-[150px] top-[162px]"
              data-node-id="1942:4477"
              data-name="Photo · Small"
            >
              <img
                alt=""
                className="absolute block inset-0 max-w-none size-full"
                height="150"
                src={imgPhotoSmall5}
                width="150"
              />
            </div>
            <div
              className="absolute left-[1320px] size-[312px] top-0"
              data-node-id="1942:4478"
              data-name="Photo · Big · bleed right"
            >
              <img
                alt=""
                className="absolute block inset-0 max-w-none size-full"
                height="312"
                src={imgPhotoBigBleedRight}
                width="312"
              />
            </div>
          </div>
        </Marquee>
        <div
          className="[word-break:break-word] content-stretch flex font-['Instrument_Sans:Medium'] font-medium items-center justify-between leading-[1.33] overflow-clip px-[150px] relative shrink-0 text-[12px] tracking-[0.48px] uppercase w-full whitespace-nowrap"
          data-node-id="1942:4479"
          data-name="Footer"
        >
          <div
            className="content-stretch flex gap-[24px] items-start overflow-clip relative shrink-0 text-[#ababab]"
            data-node-id="1942:4480"
            data-name="Social"
          >
            <p
              className="relative shrink-0"
              data-node-id="1942:4481"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              Instagram
            </p>
            <p
              className="relative shrink-0"
              data-node-id="1942:4482"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              Behance
            </p>
            <p
              className="relative shrink-0"
              data-node-id="1942:4483"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              Dribbble
            </p>
          </div>
          <div
            className="content-stretch flex gap-[32px] items-start overflow-clip relative shrink-0"
            data-node-id="1942:4484"
            data-name="Filter"
          >
            <p
              className="relative shrink-0 text-[#fcfcfc]"
              data-node-id="1942:4485"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              All
            </p>
            <p
              className="relative shrink-0 text-[#6b6b69]"
              data-node-id="1942:4486"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              Websites
            </p>
            <p
              className="relative shrink-0 text-[#6b6b69]"
              data-node-id="1942:4487"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              Apps
            </p>
            <p
              className="relative shrink-0 text-[#6b6b69]"
              data-node-id="1942:4488"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              Branding
            </p>
            <p
              className="relative shrink-0 text-[#6b6b69]"
              data-node-id="1942:4489"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              Video
            </p>
          </div>
        </div>
      </div>
      <div
        className="bg-black content-stretch flex flex-col gap-[64px] items-start overflow-clip px-[150px] py-[100px] relative shrink-0 w-full"
        data-node-id="1942:4490"
        data-name="Testimonials V4 · Numbered cards"
      >
        <div
          className="content-stretch flex items-end justify-between overflow-clip relative shrink-0 w-full"
          data-node-id="1942:4491"
          data-name="Header"
        >
          <div
            className="[word-break:break-word] content-stretch flex flex-col gap-[24px] items-start overflow-clip relative shrink-0 whitespace-nowrap"
            data-node-id="1942:4492"
            data-name="Heading"
          >
            <p
              className="font-['Instrument_Sans:Medium'] font-medium leading-[1.33] relative shrink-0 text-[#ababab] text-[12px] tracking-[0.48px] uppercase"
              data-node-id="1942:4493"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              TESTIMONIALS
            </p>
            <p
              className="font-['Instrument_Serif:Regular'] leading-[1.05] not-italic relative shrink-0 text-[#fcfcfc] text-[64px] tracking-[-1.92px]"
              data-node-id="1942:4494"
            >
              Experiences.
            </p>
            <p
              className="font-['Instrument_Sans:Regular'] font-normal leading-[1.6] relative shrink-0 text-[#ababab] text-[16px] tracking-[-0.16px]"
              data-node-id="1942:4495"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              Hear what founders are saying about us!
            </p>
          </div>
          <div
            className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0"
            data-node-id="1942:4496"
            data-name="Arrows"
          >
            <div
              className="relative shrink-0 size-[44px]"
              data-node-id="1942:4497"
              data-name="Previous"
            >
              <img
                alt=""
                className="absolute block inset-0 max-w-none size-full"
                src={imgPrevious}
              />
            </div>
            <div
              className="relative shrink-0 size-[44px]"
              data-node-id="1942:4499"
              data-name="Next"
            >
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgNext} />
            </div>
          </div>
        </div>
        <div
          className="content-stretch flex gap-[24px] items-start relative shrink-0"
          data-node-id="1942:4501"
          data-name="Cards"
        >
          <div
            className="bg-[#171819] content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[548px]"
            data-node-id="1942:4502"
            data-name="Card / Mohammed"
          >
            <div
              className="[word-break:break-word] content-stretch flex flex-col gap-[24px] h-[300px] items-start overflow-clip p-[40px] relative shrink-0 w-full"
              data-node-id="1942:4503"
              data-name="Quote"
            >
              <p
                className="font-['Doto:SemiBold'] font-semibold leading-[1.2] relative shrink-0 text-[#ababab] text-[24px] whitespace-nowrap"
                data-node-id="1942:4504"
                style={{ fontVariationSettings: '"ROND" 0' }}
              >
                01
              </p>
              <p
                className="font-['Instrument_Sans:Regular'] font-normal leading-[1.5] min-w-full relative shrink-0 text-[#fcfcfc] text-[20px] tracking-[-0.2px] w-[min-content]"
                data-node-id="1942:4505"
                style={{ fontVariationSettings: '"wdth" 100' }}
              >
                “925 Studios partnered with us for over a year, and the results speak for
                themselves. Thanks to their work, the platform now serves over 100,000 active
                users.”
              </p>
            </div>
            <div
              className="border-black border-solid border-t content-stretch flex items-start overflow-clip relative shrink-0 w-full"
              data-node-id="1942:4506"
              data-name="Person"
            >
              <div
                className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start justify-center min-w-px overflow-clip pl-[40px] relative self-stretch whitespace-nowrap"
                data-node-id="1942:4507"
                data-name="Name"
              >
                <p
                  className="font-['Instrument_Sans:Medium'] font-medium leading-[1.6] relative shrink-0 text-[#fcfcfc] text-[16px] tracking-[-0.16px]"
                  data-node-id="1942:4508"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  Mohammed
                </p>
                <p
                  className="font-['Instrument_Sans:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#ababab] text-[14px]"
                  data-node-id="1942:4509"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  CTO, offa
                </p>
              </div>
              <div
                className="border border-black border-solid relative shrink-0 size-[140px]"
                data-node-id="1942:4510"
                data-name="Photo / Mohammed"
              >
                <img
                  alt=""
                  className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
                  src={imgPhotoMohammed}
                />
              </div>
            </div>
            <div
              className="bg-[#e11438] h-[8px] relative shrink-0 w-full"
              data-node-id="1942:4511"
              data-name="Accent bar"
            />
          </div>
          <div
            className="bg-[#171819] content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[548px]"
            data-node-id="1942:4512"
            data-name="Card / Rayen"
          >
            <div
              className="[word-break:break-word] content-stretch flex flex-col gap-[24px] h-[300px] items-start overflow-clip p-[40px] relative shrink-0 w-full"
              data-node-id="1942:4513"
              data-name="Quote"
            >
              <p
                className="font-['Doto:SemiBold'] font-semibold leading-[1.2] relative shrink-0 text-[#ababab] text-[24px] whitespace-nowrap"
                data-node-id="1942:4514"
                style={{ fontVariationSettings: '"ROND" 0' }}
              >
                02
              </p>
              <p
                className="font-['Instrument_Sans:Regular'] font-normal leading-[1.5] min-w-full relative shrink-0 text-[#fcfcfc] text-[20px] tracking-[-0.2px] w-[min-content]"
                data-node-id="1942:4515"
                style={{ fontVariationSettings: '"wdth" 100' }}
              >
                “It was a fantastic experience working with 925studios! Great communication and
                handled feedback sharply. Overall a smooth experience. Highly recommend!”
              </p>
            </div>
            <div
              className="border-black border-solid border-t content-stretch flex items-start overflow-clip relative shrink-0 w-full"
              data-node-id="1942:4516"
              data-name="Person"
            >
              <div
                className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start justify-center min-w-px overflow-clip pl-[40px] relative self-stretch whitespace-nowrap"
                data-node-id="1942:4517"
                data-name="Name"
              >
                <p
                  className="font-['Instrument_Sans:Medium'] font-medium leading-[1.6] relative shrink-0 text-[#fcfcfc] text-[16px] tracking-[-0.16px]"
                  data-node-id="1942:4518"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  Rayen
                </p>
                <p
                  className="font-['Instrument_Sans:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#ababab] text-[14px]"
                  data-node-id="1942:4519"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  Lead Dev, Diil
                </p>
              </div>
              <div
                className="border border-black border-solid relative shrink-0 size-[140px]"
                data-node-id="1942:4520"
                data-name="Photo / Rayen"
              >
                <img
                  alt=""
                  className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
                  src={imgPhotoRayen}
                />
              </div>
            </div>
            <div
              className="bg-[#e11438] h-[8px] opacity-55 relative shrink-0 w-full"
              data-node-id="1942:4521"
              data-name="Accent bar"
            />
          </div>
          <div
            className="bg-[#171819] content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[548px]"
            data-node-id="1942:4522"
            data-name="Card / Oliver Zemans"
          >
            <div
              className="[word-break:break-word] content-stretch flex flex-col gap-[24px] h-[300px] items-start overflow-clip p-[40px] relative shrink-0 w-full"
              data-node-id="1942:4523"
              data-name="Quote"
            >
              <p
                className="font-['Doto:SemiBold'] font-semibold leading-[1.2] relative shrink-0 text-[#ababab] text-[24px] whitespace-nowrap"
                data-node-id="1942:4524"
                style={{ fontVariationSettings: '"ROND" 0' }}
              >
                03
              </p>
              <p
                className="font-['Instrument_Sans:Regular'] font-normal leading-[1.5] min-w-full relative shrink-0 text-[#fcfcfc] text-[20px] tracking-[-0.2px] w-[min-content]"
                data-node-id="1942:4525"
                style={{ fontVariationSettings: '"wdth" 100' }}
              >
                “They were amazing. Super responsive, understanding, and they just got it. I would
                highly recommend 925studios to anybody looking for a product designer.”
              </p>
            </div>
            <div
              className="border-black border-solid border-t content-stretch flex items-start overflow-clip relative shrink-0 w-full"
              data-node-id="1942:4526"
              data-name="Person"
            >
              <div
                className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start justify-center min-w-px overflow-clip pl-[40px] relative self-stretch whitespace-nowrap"
                data-node-id="1942:4527"
                data-name="Name"
              >
                <p
                  className="font-['Instrument_Sans:Medium'] font-medium leading-[1.6] relative shrink-0 text-[#fcfcfc] text-[16px] tracking-[-0.16px]"
                  data-node-id="1942:4528"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  Oliver Zemans
                </p>
                <p
                  className="font-['Instrument_Sans:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#ababab] text-[14px]"
                  data-node-id="1942:4529"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  Founder, Hoppin
                </p>
              </div>
              <div
                className="border border-black border-solid relative shrink-0 size-[140px]"
                data-node-id="1942:4530"
                data-name="Photo / Oliver Zemans"
              >
                <img
                  alt=""
                  className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
                  src={imgPhotoOliverZemans}
                />
              </div>
            </div>
            <div
              className="bg-[#e11438] h-[8px] opacity-55 relative shrink-0 w-full"
              data-node-id="1942:4531"
              data-name="Accent bar"
            />
          </div>
        </div>
      </div>
      <div
        className="bg-black content-stretch flex flex-col gap-[64px] h-[1365px] items-start overflow-clip px-[150px] py-[100px] relative shrink-0 w-full"
        data-node-id="1980:8661"
        data-name="V7 · Bundles (Eleveight structure) · Dark"
      >
        <div
          className="[word-break:break-word] content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full"
          data-node-id="1980:8662"
          data-name="Header"
        >
          <p
            className="font-['Instrument_Serif:Regular'] leading-[1.05] not-italic relative shrink-0 text-[#fcfcfc] text-[64px] tracking-[-1.92px] whitespace-nowrap"
            data-node-id="1980:8663"
          >
            Pricing
          </p>
          <p
            className="font-['Instrument_Sans:Regular'] font-normal leading-[1.5] min-w-full relative shrink-0 text-[#ababab] text-[20px] tracking-[-0.2px] w-[min-content]"
            data-node-id="1980:8664"
            style={{ fontVariationSettings: '"wdth" 100' }}
          >
            Elevate your brand with our in-house design team, trusted by 20+ funded startups.
          </p>
        </div>
        <div
          className="bg-[#171819] content-stretch flex gap-[8px] h-[1020px] items-start p-[8px] relative rounded-[24px] shrink-0 w-full"
          data-node-id="1980:8665"
          data-name="Pricing cards"
        >
          <div
            className="bg-black content-stretch flex flex-[1_0_0] flex-col gap-[24px] h-full items-start min-w-px pb-[32px] pt-[24px] px-[24px] relative rounded-[16px]"
            data-node-id="1980:8666"
            data-name="Card / Websites"
          >
            <div
              className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full"
              data-node-id="1980:8667"
              data-name="Title"
            >
              <p
                className="font-['Instrument_Sans:Medium'] font-medium leading-[1.2] relative shrink-0 text-[#fcfcfc] text-[24px] tracking-[-0.24px] whitespace-nowrap"
                data-node-id="1980:8668"
                style={{ fontVariationSettings: '"wdth" 100' }}
              >
                Websites
              </p>
              <p
                className="font-['Instrument_Sans:Regular'] font-normal leading-[1.6] min-w-full relative shrink-0 text-[#ababab] text-[16px] tracking-[-0.16px] w-[min-content]"
                data-node-id="1980:8669"
                style={{ fontVariationSettings: '"wdth" 100' }}
              >
                A landing page designed for conversion. Switch on development and we build it too.
              </p>
            </div>
            <div
              className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start relative shrink-0 whitespace-nowrap"
              data-node-id="1980:8670"
              data-name="Price"
            >
              <p
                className="font-['Instrument_Serif:Regular'] leading-[1.05] not-italic relative shrink-0 text-[#fcfcfc] text-[64px] tracking-[-1.92px]"
                data-node-id="1980:8671"
              >
                $3,000
              </p>
              <p
                className="font-['Instrument_Sans:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#ababab] text-[14px]"
                data-node-id="1980:8672"
                style={{ fontVariationSettings: '"wdth" 100' }}
              >
                Landing page design
              </p>
            </div>
            <div
              className="content-stretch flex flex-col gap-[16px] items-start overflow-clip relative shrink-0 w-full"
              data-node-id="1980:8673"
              data-name="Website options"
            >
              <div
                className="content-stretch flex gap-[10px] items-center overflow-clip relative shrink-0 w-full"
                data-node-id="1980:8674"
                data-name="Add development"
              >
                <div
                  className="h-[26px] relative shrink-0 w-[48px]"
                  data-node-id="1980:8675"
                  data-name="Switch · Off"
                >
                  <img
                    alt=""
                    className="absolute block inset-0 max-w-none size-full"
                    src={imgSwitchOff}
                  />
                </div>
                <div
                  className="[word-break:break-word] content-stretch flex flex-col items-start overflow-clip relative shrink-0 whitespace-nowrap"
                  data-node-id="1980:8677"
                  data-name="Development copy"
                >
                  <p
                    className="font-['Instrument_Sans:Medium'] font-medium leading-[1.6] relative shrink-0 text-[#fcfcfc] text-[16px] tracking-[-0.16px]"
                    data-node-id="1980:8678"
                    style={{ fontVariationSettings: '"wdth" 100' }}
                  >
                    Add development (+$1,500)
                  </p>
                  <p
                    className="font-['Instrument_Sans:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#ababab] text-[14px]"
                    data-node-id="1980:8679"
                    style={{ fontVariationSettings: '"wdth" 100' }}
                  >
                    Framer or Webflow
                  </p>
                </div>
              </div>
              <div
                className="[word-break:break-word] bg-[#171819] content-stretch flex flex-col gap-[8px] items-start overflow-clip px-[14px] py-[12px] relative rounded-[10px] shrink-0 w-full whitespace-nowrap"
                data-node-id="1980:8680"
                data-name="Website add-ons"
              >
                <p
                  className="font-['Instrument_Sans:Medium'] font-medium leading-[1.33] relative shrink-0 text-[#ababab] text-[12px] tracking-[0.48px] uppercase"
                  data-node-id="1980:8681"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  Add-ons
                </p>
                <div
                  className="content-stretch flex font-['Instrument_Sans:Regular'] font-normal items-center justify-between leading-[1.5] overflow-clip relative shrink-0 text-[#fcfcfc] text-[14px] w-full"
                  data-node-id="1980:8682"
                  data-name="Extra page design"
                >
                  <p
                    className="relative shrink-0"
                    data-node-id="1980:8683"
                    style={{ fontVariationSettings: '"wdth" 100' }}
                  >
                    Extra page design
                  </p>
                  <p
                    className="relative shrink-0"
                    data-node-id="1980:8684"
                    style={{ fontVariationSettings: '"wdth" 100' }}
                  >
                    +$600 / page
                  </p>
                </div>
                <div
                  className="content-stretch flex font-['Instrument_Sans:Regular'] font-normal items-center justify-between leading-[1.5] overflow-clip relative shrink-0 text-[#fcfcfc] text-[14px] w-full"
                  data-node-id="1980:8685"
                  data-name="Extra page development"
                >
                  <p
                    className="relative shrink-0"
                    data-node-id="1980:8686"
                    style={{ fontVariationSettings: '"wdth" 100' }}
                  >
                    Extra page development
                  </p>
                  <p
                    className="relative shrink-0"
                    data-node-id="1980:8687"
                    style={{ fontVariationSettings: '"wdth" 100' }}
                  >
                    +$200 / page
                  </p>
                </div>
                <div
                  className="content-stretch flex font-['Instrument_Sans:Regular'] font-normal items-center justify-between leading-[1.5] overflow-clip relative shrink-0 text-[#fcfcfc] text-[14px] w-full"
                  data-node-id="1980:8688"
                  data-name="Custom animation"
                >
                  <p
                    className="relative shrink-0"
                    data-node-id="1980:8689"
                    style={{ fontVariationSettings: '"wdth" 100' }}
                  >
                    Custom animation
                  </p>
                  <p
                    className="relative shrink-0"
                    data-node-id="1980:8690"
                    style={{ fontVariationSettings: '"wdth" 100' }}
                  >
                    +$550 / piece
                  </p>
                </div>
              </div>
            </div>
            <div
              className="bg-[#39393b] h-px relative shrink-0 w-full"
              data-node-id="1980:8691"
              data-name="Divider"
            />
            <div
              className="bg-[#e11438] content-stretch flex items-center justify-center px-[20px] py-[12px] relative rounded-[999px] shrink-0 w-full"
              data-node-id="1980:8692"
              data-name="Button"
            >
              <p
                className="[word-break:break-word] font-['Instrument_Sans:Medium'] font-medium leading-[1.6] relative shrink-0 text-[#fcfcfc] text-[16px] tracking-[-0.16px] whitespace-nowrap"
                data-node-id="1980:8693"
                style={{ fontVariationSettings: '"wdth" 100' }}
              >
                Book a Call
              </p>
            </div>
            <div
              className="content-stretch flex flex-col gap-[16px] items-start pt-[8px] relative shrink-0 w-full"
              data-node-id="1980:8694"
              data-name="Included"
            >
              <p
                className="[word-break:break-word] font-['Instrument_Sans:Medium'] font-medium leading-[1.33] relative shrink-0 text-[#ababab] text-[12px] tracking-[0.48px] uppercase whitespace-nowrap"
                data-node-id="1980:8695"
                style={{ fontVariationSettings: '"wdth" 100' }}
              >
                Plan includes
              </p>
              <div
                className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full"
                data-node-id="1980:8696"
                data-name="Item"
              >
                <div
                  className="relative shrink-0 size-[8px]"
                  data-node-id="1980:8697"
                  data-name="Plus"
                >
                  <img
                    alt=""
                    className="absolute block inset-0 max-w-none size-full"
                    src={imgPlus}
                  />
                </div>
                <p
                  className="[word-break:break-word] flex-[1_0_0] font-['Instrument_Sans:Regular'] font-normal leading-[1.6] min-w-px relative text-[#d6d6d6] text-[16px] tracking-[-0.16px]"
                  data-node-id="1980:8699"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  Custom design for desktop, tablet and mobile
                </p>
              </div>
              <div
                className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full"
                data-node-id="1980:8700"
                data-name="Item"
              >
                <div
                  className="relative shrink-0 size-[8px]"
                  data-node-id="1980:8701"
                  data-name="Plus"
                >
                  <img
                    alt=""
                    className="absolute block inset-0 max-w-none size-full"
                    src={imgPlus}
                  />
                </div>
                <p
                  className="[word-break:break-word] flex-[1_0_0] font-['Instrument_Sans:Regular'] font-normal leading-[1.6] min-w-px relative text-[#d6d6d6] text-[16px] tracking-[-0.16px]"
                  data-node-id="1980:8703"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  Built in Framer or Webflow when you add development
                </p>
              </div>
              <div
                className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full"
                data-node-id="1980:8704"
                data-name="Item"
              >
                <div
                  className="relative shrink-0 size-[8px]"
                  data-node-id="1980:8705"
                  data-name="Plus"
                >
                  <img
                    alt=""
                    className="absolute block inset-0 max-w-none size-full"
                    src={imgPlus}
                  />
                </div>
                <p
                  className="[word-break:break-word] flex-[1_0_0] font-['Instrument_Sans:Regular'] font-normal leading-[1.6] min-w-px relative text-[#d6d6d6] text-[16px] tracking-[-0.16px]"
                  data-node-id="1980:8707"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  Clearly defined scope with a brief description
                </p>
              </div>
              <div
                className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full"
                data-node-id="1980:8708"
                data-name="Item"
              >
                <div
                  className="relative shrink-0 size-[8px]"
                  data-node-id="1980:8709"
                  data-name="Plus"
                >
                  <img
                    alt=""
                    className="absolute block inset-0 max-w-none size-full"
                    src={imgPlus}
                  />
                </div>
                <p
                  className="[word-break:break-word] flex-[1_0_0] font-['Instrument_Sans:Regular'] font-normal leading-[1.6] min-w-px relative text-[#d6d6d6] text-[16px] tracking-[-0.16px]"
                  data-node-id="1980:8711"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  Milestone-based delivery (2 to 12 weeks)
                </p>
              </div>
              <div
                className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full"
                data-node-id="1980:8712"
                data-name="Item"
              >
                <div
                  className="relative shrink-0 size-[8px]"
                  data-node-id="1980:8713"
                  data-name="Plus"
                >
                  <img
                    alt=""
                    className="absolute block inset-0 max-w-none size-full"
                    src={imgPlus}
                  />
                </div>
                <p
                  className="[word-break:break-word] flex-[1_0_0] font-['Instrument_Sans:Regular'] font-normal leading-[1.6] min-w-px relative text-[#d6d6d6] text-[16px] tracking-[-0.16px]"
                  data-node-id="1980:8715"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  Full project support from start to finish
                </p>
              </div>
              <div
                className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full"
                data-node-id="1980:8716"
                data-name="Item"
              >
                <div
                  className="relative shrink-0 size-[8px]"
                  data-node-id="1980:8717"
                  data-name="Plus"
                >
                  <img
                    alt=""
                    className="absolute block inset-0 max-w-none size-full"
                    src={imgPlus}
                  />
                </div>
                <p
                  className="[word-break:break-word] flex-[1_0_0] font-['Instrument_Sans:Regular'] font-normal leading-[1.6] min-w-px relative text-[#d6d6d6] text-[16px] tracking-[-0.16px]"
                  data-node-id="1980:8719"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  Industry expertise in AI, SaaS and tech
                </p>
              </div>
              <div
                className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full"
                data-node-id="1980:8720"
                data-name="Item"
              >
                <div
                  className="relative shrink-0 size-[8px]"
                  data-node-id="1980:8721"
                  data-name="Plus"
                >
                  <img
                    alt=""
                    className="absolute block inset-0 max-w-none size-full"
                    src={imgPlus}
                  />
                </div>
                <p
                  className="[word-break:break-word] flex-[1_0_0] font-['Instrument_Sans:Regular'] font-normal leading-[1.6] min-w-px relative text-[#d6d6d6] text-[16px] tracking-[-0.16px]"
                  data-node-id="1980:8723"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  Slack, Google Meet and Discord, plus Loom updates every 24 to 48 hours
                </p>
              </div>
            </div>
          </div>
          <div
            className="bg-black content-stretch flex flex-[1_0_0] flex-col gap-[24px] h-full items-start min-w-px pb-[32px] pt-[24px] px-[24px] relative rounded-[16px]"
            data-node-id="1980:8724"
            data-name="Card / Branding"
          >
            <div
              className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full"
              data-node-id="1980:8725"
              data-name="Title"
            >
              <p
                className="font-['Instrument_Sans:Medium'] font-medium leading-[1.2] relative shrink-0 text-[#fcfcfc] text-[24px] tracking-[-0.24px] whitespace-nowrap"
                data-node-id="1980:8726"
                style={{ fontVariationSettings: '"wdth" 100' }}
              >
                Branding
              </p>
              <p
                className="font-['Instrument_Sans:Regular'] font-normal leading-[1.6] min-w-full relative shrink-0 text-[#ababab] text-[16px] tracking-[-0.16px] w-[min-content]"
                data-node-id="1980:8727"
                style={{ fontVariationSettings: '"wdth" 100' }}
              >
                An identity that makes your AI company look as serious as it is.
              </p>
            </div>
            <div
              className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start relative shrink-0 whitespace-nowrap"
              data-node-id="1980:8728"
              data-name="Price"
            >
              <p
                className="font-['Instrument_Serif:Regular'] leading-[1.05] not-italic relative shrink-0 text-[#fcfcfc] text-[64px] tracking-[-1.92px]"
                data-node-id="1980:8729"
              >
                $3,000
              </p>
              <p
                className="font-['Instrument_Sans:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#ababab] text-[14px]"
                data-node-id="1980:8730"
                style={{ fontVariationSettings: '"wdth" 100' }}
              >
                Starting price, brand identity
              </p>
            </div>
            <div
              className="bg-[#39393b] h-px relative shrink-0 w-full"
              data-node-id="1980:8731"
              data-name="Divider"
            />
            <div
              className="bg-[#e11438] content-stretch flex items-center justify-center px-[20px] py-[12px] relative rounded-[999px] shrink-0 w-full"
              data-node-id="1980:8732"
              data-name="Button"
            >
              <p
                className="[word-break:break-word] font-['Instrument_Sans:Medium'] font-medium leading-[1.6] relative shrink-0 text-[#fcfcfc] text-[16px] tracking-[-0.16px] whitespace-nowrap"
                data-node-id="1980:8733"
                style={{ fontVariationSettings: '"wdth" 100' }}
              >
                Book a Call
              </p>
            </div>
            <div
              className="content-stretch flex flex-col gap-[16px] items-start pt-[8px] relative shrink-0 w-full"
              data-node-id="1980:8734"
              data-name="Included"
            >
              <p
                className="[word-break:break-word] font-['Instrument_Sans:Medium'] font-medium leading-[1.33] relative shrink-0 text-[#ababab] text-[12px] tracking-[0.48px] uppercase whitespace-nowrap"
                data-node-id="1980:8735"
                style={{ fontVariationSettings: '"wdth" 100' }}
              >
                Plan includes
              </p>
              <div
                className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full"
                data-node-id="1980:8736"
                data-name="Item"
              >
                <div
                  className="relative shrink-0 size-[8px]"
                  data-node-id="1980:8737"
                  data-name="Plus"
                >
                  <img
                    alt=""
                    className="absolute block inset-0 max-w-none size-full"
                    src={imgPlus}
                  />
                </div>
                <p
                  className="[word-break:break-word] flex-[1_0_0] font-['Instrument_Sans:Regular'] font-normal leading-[1.6] min-w-px relative text-[#d6d6d6] text-[16px] tracking-[-0.16px]"
                  data-node-id="1980:8739"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  Logo and visual identity
                </p>
              </div>
              <div
                className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full"
                data-node-id="1980:8740"
                data-name="Item"
              >
                <div
                  className="relative shrink-0 size-[8px]"
                  data-node-id="1980:8741"
                  data-name="Plus"
                >
                  <img
                    alt=""
                    className="absolute block inset-0 max-w-none size-full"
                    src={imgPlus}
                  />
                </div>
                <p
                  className="[word-break:break-word] flex-[1_0_0] font-['Instrument_Sans:Regular'] font-normal leading-[1.6] min-w-px relative text-[#d6d6d6] text-[16px] tracking-[-0.16px]"
                  data-node-id="1980:8743"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  Colour and type system
                </p>
              </div>
              <div
                className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full"
                data-node-id="1980:8744"
                data-name="Item"
              >
                <div
                  className="relative shrink-0 size-[8px]"
                  data-node-id="1980:8745"
                  data-name="Plus"
                >
                  <img
                    alt=""
                    className="absolute block inset-0 max-w-none size-full"
                    src={imgPlus}
                  />
                </div>
                <p
                  className="[word-break:break-word] flex-[1_0_0] font-['Instrument_Sans:Regular'] font-normal leading-[1.6] min-w-px relative text-[#d6d6d6] text-[16px] tracking-[-0.16px]"
                  data-node-id="1980:8747"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  Brand guidelines your team can use
                </p>
              </div>
              <div
                className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full"
                data-node-id="1980:8748"
                data-name="Item"
              >
                <div
                  className="relative shrink-0 size-[8px]"
                  data-node-id="1980:8749"
                  data-name="Plus"
                >
                  <img
                    alt=""
                    className="absolute block inset-0 max-w-none size-full"
                    src={imgPlus}
                  />
                </div>
                <p
                  className="[word-break:break-word] flex-[1_0_0] font-['Instrument_Sans:Regular'] font-normal leading-[1.6] min-w-px relative text-[#d6d6d6] text-[16px] tracking-[-0.16px]"
                  data-node-id="1980:8751"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  Full project support from start to finish
                </p>
              </div>
              <div
                className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full"
                data-node-id="1980:8752"
                data-name="Item"
              >
                <div
                  className="relative shrink-0 size-[8px]"
                  data-node-id="1980:8753"
                  data-name="Plus"
                >
                  <img
                    alt=""
                    className="absolute block inset-0 max-w-none size-full"
                    src={imgPlus}
                  />
                </div>
                <p
                  className="[word-break:break-word] flex-[1_0_0] font-['Instrument_Sans:Regular'] font-normal leading-[1.6] min-w-px relative text-[#d6d6d6] text-[16px] tracking-[-0.16px]"
                  data-node-id="1980:8755"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  Slack, Google Meet and Discord, plus Loom updates every 24 to 48 hours
                </p>
              </div>
            </div>
          </div>
          <div
            className="bg-[#e11438] content-stretch flex flex-[1_0_0] flex-col gap-[24px] h-full items-start min-w-px pb-[32px] pt-[24px] px-[24px] relative rounded-[16px]"
            data-node-id="1980:8756"
            data-name="Card / Product design retainer"
          >
            <div
              className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full"
              data-node-id="1980:8757"
              data-name="Title"
            >
              <p
                className="font-['Instrument_Sans:Medium'] font-medium leading-[1.2] relative shrink-0 text-[#fcfcfc] text-[24px] tracking-[-0.24px] whitespace-nowrap"
                data-node-id="1980:8758"
                style={{ fontVariationSettings: '"wdth" 100' }}
              >
                Product design retainer
              </p>
              <p
                className="font-['Instrument_Sans:Regular'] font-normal leading-[1.6] min-w-full relative shrink-0 text-[#fcfcfc] text-[16px] tracking-[-0.16px] w-[min-content]"
                data-node-id="1980:8759"
                style={{ fontVariationSettings: '"wdth" 100' }}
              >
                A dedicated designer on your AI product, month to month.
              </p>
            </div>
            <div
              className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start relative shrink-0 whitespace-nowrap"
              data-node-id="1980:8760"
              data-name="Price"
            >
              <p
                className="font-['Instrument_Serif:Regular'] leading-[1.05] not-italic relative shrink-0 text-[#fcfcfc] text-[64px] tracking-[-1.92px]"
                data-node-id="1980:8761"
              >
                $5,999
              </p>
              <p
                className="font-['Instrument_Sans:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#fcfcfc] text-[14px]"
                data-node-id="1980:8762"
                style={{ fontVariationSettings: '"wdth" 100' }}
              >
                Per month
              </p>
            </div>
            <div
              className="bg-[#fcfcfc] h-px relative shrink-0 w-full"
              data-node-id="1980:8763"
              data-name="Divider"
            />
            <div
              className="bg-[#fcfcfc] content-stretch flex items-center justify-center px-[20px] py-[12px] relative rounded-[999px] shrink-0 w-full"
              data-node-id="1980:8764"
              data-name="Button"
            >
              <p
                className="[word-break:break-word] font-['Instrument_Sans:Medium'] font-medium leading-[1.6] relative shrink-0 text-[#e11438] text-[16px] tracking-[-0.16px] whitespace-nowrap"
                data-node-id="1980:8765"
                style={{ fontVariationSettings: '"wdth" 100' }}
              >
                Book a Call
              </p>
            </div>
            <div
              className="content-stretch flex flex-col gap-[16px] items-start pt-[8px] relative shrink-0 w-full"
              data-node-id="1980:8766"
              data-name="Included"
            >
              <p
                className="[word-break:break-word] font-['Instrument_Sans:Medium'] font-medium leading-[1.33] relative shrink-0 text-[#fcfcfc] text-[12px] tracking-[0.48px] uppercase whitespace-nowrap"
                data-node-id="1980:8767"
                style={{ fontVariationSettings: '"wdth" 100' }}
              >
                Plan includes
              </p>
              <div
                className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full"
                data-node-id="1980:8768"
                data-name="Item"
              >
                <div
                  className="relative shrink-0 size-[8px]"
                  data-node-id="1980:8769"
                  data-name="Plus"
                >
                  <img
                    alt=""
                    className="absolute block inset-0 max-w-none size-full"
                    src={imgPlus}
                  />
                </div>
                <p
                  className="[word-break:break-word] flex-[1_0_0] font-['Instrument_Sans:Regular'] font-normal leading-[1.6] min-w-px relative text-[#fcfcfc] text-[16px] tracking-[-0.16px]"
                  data-node-id="1980:8771"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  A dedicated product designer
                </p>
              </div>
              <div
                className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full"
                data-node-id="1980:8772"
                data-name="Item"
              >
                <div
                  className="relative shrink-0 size-[8px]"
                  data-node-id="1980:8773"
                  data-name="Plus"
                >
                  <img
                    alt=""
                    className="absolute block inset-0 max-w-none size-full"
                    src={imgPlus}
                  />
                </div>
                <p
                  className="[word-break:break-word] flex-[1_0_0] font-['Instrument_Sans:Regular'] font-normal leading-[1.6] min-w-px relative text-[#fcfcfc] text-[16px] tracking-[-0.16px]"
                  data-node-id="1980:8775"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  Guidance from the founders
                </p>
              </div>
              <div
                className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full"
                data-node-id="1980:8776"
                data-name="Item"
              >
                <div
                  className="relative shrink-0 size-[8px]"
                  data-node-id="1980:8777"
                  data-name="Plus"
                >
                  <img
                    alt=""
                    className="absolute block inset-0 max-w-none size-full"
                    src={imgPlus}
                  />
                </div>
                <p
                  className="[word-break:break-word] flex-[1_0_0] font-['Instrument_Sans:Regular'] font-normal leading-[1.6] min-w-px relative text-[#fcfcfc] text-[16px] tracking-[-0.16px]"
                  data-node-id="1980:8779"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  Unlimited design requests and revisions
                </p>
              </div>
              <div
                className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full"
                data-node-id="1980:8780"
                data-name="Item"
              >
                <div
                  className="relative shrink-0 size-[8px]"
                  data-node-id="1980:8781"
                  data-name="Plus"
                >
                  <img
                    alt=""
                    className="absolute block inset-0 max-w-none size-full"
                    src={imgPlus}
                  />
                </div>
                <p
                  className="[word-break:break-word] flex-[1_0_0] font-['Instrument_Sans:Regular'] font-normal leading-[1.6] min-w-px relative text-[#fcfcfc] text-[16px] tracking-[-0.16px]"
                  data-node-id="1980:8783"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  We adapt to the structure and process you already run
                </p>
              </div>
              <div
                className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full"
                data-node-id="1980:8784"
                data-name="Item"
              >
                <div
                  className="relative shrink-0 size-[8px]"
                  data-node-id="1980:8785"
                  data-name="Plus"
                >
                  <img
                    alt=""
                    className="absolute block inset-0 max-w-none size-full"
                    src={imgPlus}
                  />
                </div>
                <p
                  className="[word-break:break-word] flex-[1_0_0] font-['Instrument_Sans:Regular'] font-normal leading-[1.6] min-w-px relative text-[#fcfcfc] text-[16px] tracking-[-0.16px]"
                  data-node-id="1980:8787"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  Fast turnaround, built for fast-moving product teams
                </p>
              </div>
              <div
                className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full"
                data-node-id="1980:8788"
                data-name="Item"
              >
                <div
                  className="relative shrink-0 size-[8px]"
                  data-node-id="1980:8789"
                  data-name="Plus"
                >
                  <img
                    alt=""
                    className="absolute block inset-0 max-w-none size-full"
                    src={imgPlus}
                  />
                </div>
                <p
                  className="[word-break:break-word] flex-[1_0_0] font-['Instrument_Sans:Regular'] font-normal leading-[1.6] min-w-px relative text-[#fcfcfc] text-[16px] tracking-[-0.16px]"
                  data-node-id="1980:8791"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  Slack, Google Meet and Discord, plus Loom updates every 24 to 48 hours
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        className="bg-black content-stretch flex flex-col gap-[64px] items-start overflow-clip px-[150px] py-[100px] relative shrink-0 w-full"
        data-node-id="1942:4628"
        data-name="Blog · V3 · Thumbnail cards · Dark"
      >
        <div
          className="content-stretch flex items-end justify-between overflow-clip relative shrink-0 w-full"
          data-node-id="1942:4629"
          data-name="Header"
        >
          <div
            className="[word-break:break-word] content-stretch flex flex-col gap-[24px] items-start overflow-clip relative shrink-0"
            data-node-id="1942:4630"
            data-name="Heading"
          >
            <p
              className="font-['Instrument_Sans:Medium'] font-medium leading-[1.33] relative shrink-0 text-[#ababab] text-[12px] tracking-[0.48px] uppercase whitespace-nowrap"
              data-node-id="1942:4631"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              BLOG
            </p>
            <p
              className="font-['Instrument_Serif:Regular'] leading-[0] not-italic relative shrink-0 text-[#fcfcfc] text-[0px] tracking-[-1.92px] whitespace-nowrap"
              data-node-id="1942:4632"
            >
              <span className="leading-[1.05] text-[64px]">{`Expert `}</span>
              <span className="font-['Instrument_Serif:Italic'] italic leading-[1.05] text-[#e11438] text-[64px]">
                insights.
              </span>
            </p>
            <p
              className="font-['Instrument_Sans:Regular'] font-normal leading-[1.6] relative shrink-0 text-[#ababab] text-[16px] tracking-[-0.16px] w-[420px]"
              data-node-id="1942:4633"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              Guides, breakdowns and agency comparisons for founders building AI and B2B SaaS.
            </p>
          </div>
          <div
            className="bg-[#e11438] content-stretch flex gap-[8px] h-[50px] items-center justify-center overflow-clip px-[20px] py-[12px] relative rounded-[999px] shrink-0"
            data-node-id="1942:4634"
            data-name="Button"
          >
            <p
              className="[word-break:break-word] font-['Instrument_Sans:Medium'] font-medium leading-[1.6] relative shrink-0 text-[#fcfcfc] text-[16px] tracking-[-0.16px] whitespace-nowrap"
              data-node-id="1942:4635"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              View all articles
            </p>
            <div
              className="relative shrink-0 size-[10px]"
              data-node-id="1942:4636"
              data-name="Arrow"
            >
              <div className="absolute inset-[-7.5%]">
                <img alt="" className="block max-w-none size-full" src={imgArrow} />
              </div>
            </div>
          </div>
        </div>
        <div
          className="content-start flex flex-wrap gap-[24px] items-start overflow-clip relative shrink-0 w-full"
          data-node-id="1942:4637"
          data-name="Grid"
        >
          <div
            className="bg-[#171819] content-stretch flex gap-[24px] items-start overflow-clip p-[24px] relative rounded-[14px] shrink-0 w-[558px]"
            data-node-id="1942:4638"
            data-name="Article card"
          >
            <div
              className="h-[200px] relative rounded-[4px] shrink-0 w-[180px]"
              data-node-id="1942:4639"
              data-name="Thumbnail"
            >
              <img
                alt=""
                className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[4px] size-full"
                src={imgThumbnail}
              />
            </div>
            <div
              className="content-stretch flex flex-[1_0_0] flex-col items-start justify-between min-w-px overflow-clip relative self-stretch"
              data-node-id="1942:4640"
              data-name="Text"
            >
              <div
                className="content-stretch flex flex-col gap-[16px] items-start overflow-clip relative shrink-0 w-full"
                data-node-id="1942:4641"
                data-name="Top"
              >
                <div
                  className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0"
                  data-node-id="1942:4642"
                  data-name="Meta"
                >
                  <p
                    className="[word-break:break-word] font-['Instrument_Sans:Medium'] font-medium leading-[1.33] relative shrink-0 text-[#ababab] text-[12px] tracking-[0.48px] uppercase whitespace-nowrap"
                    data-node-id="1942:4643"
                    style={{ fontVariationSettings: '"wdth" 100' }}
                  >
                    PRICING
                  </p>
                  <div
                    className="bg-[#ababab] h-[10px] relative shrink-0 w-px"
                    data-node-id="1942:4644"
                    data-name="Divider"
                  />
                  <p
                    className="[word-break:break-word] font-['Instrument_Sans:Medium'] font-medium leading-[1.33] relative shrink-0 text-[#ababab] text-[12px] tracking-[0.48px] uppercase whitespace-nowrap"
                    data-node-id="1942:4645"
                    style={{ fontVariationSettings: '"wdth" 100' }}
                  >
                    30 NOV
                  </p>
                </div>
                <p
                  className="[word-break:break-word] font-['Instrument_Sans:Regular'] font-normal leading-[1.5] min-w-full relative shrink-0 text-[#fcfcfc] text-[20px] tracking-[-0.2px] w-[min-content]"
                  data-node-id="1942:4646"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  AI Product Design Retainer at $5,999 a Month: What You Get (2026)
                </p>
              </div>
              <div
                className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0"
                data-node-id="1942:4647"
                data-name="Read link"
              >
                <p
                  className="[word-break:break-word] font-['Instrument_Sans:Medium'] font-medium leading-[1.6] relative shrink-0 text-[#fcfcfc] text-[16px] tracking-[-0.16px] whitespace-nowrap"
                  data-node-id="1942:4648"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  Read article
                </p>
                <div
                  className="relative shrink-0 size-[10px]"
                  data-node-id="1942:4649"
                  data-name="Arrow"
                >
                  <div className="absolute inset-[-7.5%]">
                    <img alt="" className="block max-w-none size-full" src={imgArrow1} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className="bg-[#171819] content-stretch flex gap-[24px] items-start overflow-clip p-[24px] relative rounded-[14px] shrink-0 w-[558px]"
            data-node-id="1942:4650"
            data-name="Article card"
          >
            <div
              className="h-[200px] relative rounded-[4px] shrink-0 w-[180px]"
              data-node-id="1942:4651"
              data-name="Thumbnail"
            >
              <img
                alt=""
                className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[4px] size-full"
                src={imgThumbnail1}
              />
            </div>
            <div
              className="content-stretch flex flex-[1_0_0] flex-col items-start justify-between min-w-px overflow-clip relative self-stretch"
              data-node-id="1942:4652"
              data-name="Text"
            >
              <div
                className="content-stretch flex flex-col gap-[16px] items-start overflow-clip relative shrink-0 w-full"
                data-node-id="1942:4653"
                data-name="Top"
              >
                <div
                  className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0"
                  data-node-id="1942:4654"
                  data-name="Meta"
                >
                  <p
                    className="[word-break:break-word] font-['Instrument_Sans:Medium'] font-medium leading-[1.33] relative shrink-0 text-[#ababab] text-[12px] tracking-[0.48px] uppercase whitespace-nowrap"
                    data-node-id="1942:4655"
                    style={{ fontVariationSettings: '"wdth" 100' }}
                  >
                    AGENCIES
                  </p>
                  <div
                    className="bg-[#ababab] h-[10px] relative shrink-0 w-px"
                    data-node-id="1942:4656"
                    data-name="Divider"
                  />
                  <p
                    className="[word-break:break-word] font-['Instrument_Sans:Medium'] font-medium leading-[1.33] relative shrink-0 text-[#ababab] text-[12px] tracking-[0.48px] uppercase whitespace-nowrap"
                    data-node-id="1942:4657"
                    style={{ fontVariationSettings: '"wdth" 100' }}
                  >
                    20 NOV
                  </p>
                </div>
                <p
                  className="[word-break:break-word] font-['Instrument_Sans:Regular'] font-normal leading-[1.5] min-w-full relative shrink-0 text-[#fcfcfc] text-[20px] tracking-[-0.2px] w-[min-content]"
                  data-node-id="1942:4658"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  7 Best Boutique Design Studios, With Prices (2026)
                </p>
              </div>
              <div
                className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0"
                data-node-id="1942:4659"
                data-name="Read link"
              >
                <p
                  className="[word-break:break-word] font-['Instrument_Sans:Medium'] font-medium leading-[1.6] relative shrink-0 text-[#fcfcfc] text-[16px] tracking-[-0.16px] whitespace-nowrap"
                  data-node-id="1942:4660"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  Read article
                </p>
                <div
                  className="relative shrink-0 size-[10px]"
                  data-node-id="1942:4661"
                  data-name="Arrow"
                >
                  <div className="absolute inset-[-7.5%]">
                    <img alt="" className="block max-w-none size-full" src={imgArrow1} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className="bg-[#171819] content-stretch flex gap-[24px] items-start overflow-clip p-[24px] relative rounded-[14px] shrink-0 w-[558px]"
            data-node-id="1942:4662"
            data-name="Article card"
          >
            <div
              className="h-[200px] relative rounded-[4px] shrink-0 w-[180px]"
              data-node-id="1942:4663"
              data-name="Thumbnail"
            >
              <img
                alt=""
                className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[4px] size-full"
                src={imgThumbnail2}
              />
            </div>
            <div
              className="content-stretch flex flex-[1_0_0] flex-col items-start justify-between min-w-px overflow-clip relative self-stretch"
              data-node-id="1942:4664"
              data-name="Text"
            >
              <div
                className="content-stretch flex flex-col gap-[16px] items-start overflow-clip relative shrink-0 w-full"
                data-node-id="1942:4665"
                data-name="Top"
              >
                <div
                  className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0"
                  data-node-id="1942:4666"
                  data-name="Meta"
                >
                  <p
                    className="[word-break:break-word] font-['Instrument_Sans:Medium'] font-medium leading-[1.33] relative shrink-0 text-[#ababab] text-[12px] tracking-[0.48px] uppercase whitespace-nowrap"
                    data-node-id="1942:4667"
                    style={{ fontVariationSettings: '"wdth" 100' }}
                  >
                    AI UX
                  </p>
                  <div
                    className="bg-[#ababab] h-[10px] relative shrink-0 w-px"
                    data-node-id="1942:4668"
                    data-name="Divider"
                  />
                  <p
                    className="[word-break:break-word] font-['Instrument_Sans:Medium'] font-medium leading-[1.33] relative shrink-0 text-[#ababab] text-[12px] tracking-[0.48px] uppercase whitespace-nowrap"
                    data-node-id="1942:4669"
                    style={{ fontVariationSettings: '"wdth" 100' }}
                  >
                    6 NOV
                  </p>
                </div>
                <p
                  className="[word-break:break-word] font-['Instrument_Sans:Regular'] font-normal leading-[1.5] min-w-full relative shrink-0 text-[#fcfcfc] text-[20px] tracking-[-0.2px] w-[min-content]"
                  data-node-id="1942:4670"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  7 Best Studios for Agentic Experiences, With Prices (2026)
                </p>
              </div>
              <div
                className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0"
                data-node-id="1942:4671"
                data-name="Read link"
              >
                <p
                  className="[word-break:break-word] font-['Instrument_Sans:Medium'] font-medium leading-[1.6] relative shrink-0 text-[#fcfcfc] text-[16px] tracking-[-0.16px] whitespace-nowrap"
                  data-node-id="1942:4672"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  Read article
                </p>
                <div
                  className="relative shrink-0 size-[10px]"
                  data-node-id="1942:4673"
                  data-name="Arrow"
                >
                  <div className="absolute inset-[-7.5%]">
                    <img alt="" className="block max-w-none size-full" src={imgArrow1} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className="bg-[#171819] content-stretch flex gap-[24px] items-start overflow-clip p-[24px] relative rounded-[14px] shrink-0 w-[558px]"
            data-node-id="1942:4674"
            data-name="Article card"
          >
            <div
              className="h-[200px] relative rounded-[4px] shrink-0 w-[180px]"
              data-node-id="1942:4675"
              data-name="Thumbnail"
            >
              <img
                alt=""
                className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[4px] size-full"
                src={imgThumbnail3}
              />
            </div>
            <div
              className="content-stretch flex flex-[1_0_0] flex-col items-start justify-between min-w-px overflow-clip relative self-stretch"
              data-node-id="1942:4676"
              data-name="Text"
            >
              <div
                className="content-stretch flex flex-col gap-[16px] items-start overflow-clip relative shrink-0 w-full"
                data-node-id="1942:4677"
                data-name="Top"
              >
                <div
                  className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0"
                  data-node-id="1942:4678"
                  data-name="Meta"
                >
                  <p
                    className="[word-break:break-word] font-['Instrument_Sans:Medium'] font-medium leading-[1.33] relative shrink-0 text-[#ababab] text-[12px] tracking-[0.48px] uppercase whitespace-nowrap"
                    data-node-id="1942:4679"
                    style={{ fontVariationSettings: '"wdth" 100' }}
                  >
                    GUIDES
                  </p>
                  <div
                    className="bg-[#ababab] h-[10px] relative shrink-0 w-px"
                    data-node-id="1942:4680"
                    data-name="Divider"
                  />
                  <p
                    className="[word-break:break-word] font-['Instrument_Sans:Medium'] font-medium leading-[1.33] relative shrink-0 text-[#ababab] text-[12px] tracking-[0.48px] uppercase whitespace-nowrap"
                    data-node-id="1942:4681"
                    style={{ fontVariationSettings: '"wdth" 100' }}
                  >
                    16 OCT
                  </p>
                </div>
                <p
                  className="[word-break:break-word] font-['Instrument_Sans:Regular'] font-normal leading-[1.5] min-w-full relative shrink-0 text-[#fcfcfc] text-[20px] tracking-[-0.2px] w-[min-content]"
                  data-node-id="1942:4682"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  Website Design vs Development: What Founders Need to Ship
                </p>
              </div>
              <div
                className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0"
                data-node-id="1942:4683"
                data-name="Read link"
              >
                <p
                  className="[word-break:break-word] font-['Instrument_Sans:Medium'] font-medium leading-[1.6] relative shrink-0 text-[#fcfcfc] text-[16px] tracking-[-0.16px] whitespace-nowrap"
                  data-node-id="1942:4684"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  Read article
                </p>
                <div
                  className="relative shrink-0 size-[10px]"
                  data-node-id="1942:4685"
                  data-name="Arrow"
                >
                  <div className="absolute inset-[-7.5%]">
                    <img alt="" className="block max-w-none size-full" src={imgArrow1} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        className="bg-black content-stretch flex flex-col items-start overflow-clip px-[150px] py-[100px] relative shrink-0 w-full"
        data-node-id="1942:4686"
        data-name="FAQ · V1 · Divider list · Dark"
      >
        <div
          className="content-stretch flex gap-[80px] items-start relative shrink-0 w-full"
          data-node-id="1942:4687"
          data-name="Columns"
        >
          <div
            className="content-stretch flex flex-col items-start relative shrink-0 w-[420px]"
            data-node-id="1942:4688"
            data-name="Left"
          >
            <div
              className="[word-break:break-word] content-stretch flex flex-col gap-[24px] items-start relative shrink-0 w-full"
              data-node-id="1942:4689"
              data-name="Header"
            >
              <p
                className="font-['Instrument_Sans:Medium'] font-medium leading-[1.33] relative shrink-0 text-[#ababab] text-[12px] tracking-[0.48px] uppercase whitespace-nowrap"
                data-node-id="1942:4690"
                style={{ fontVariationSettings: '"wdth" 100' }}
              >
                FAQs
              </p>
              <p
                className="font-['Instrument_Serif:Regular'] leading-[0] min-w-full not-italic relative shrink-0 text-[#fcfcfc] text-[0px] tracking-[-1.92px] w-[min-content]"
                data-node-id="1942:4691"
              >
                <span className="leading-[1.05] text-[64px]">{`Frequently asked `}</span>
                <span className="font-['Instrument_Serif:Italic'] italic leading-[1.05] text-[#e11438] text-[64px]">
                  questions
                </span>
              </p>
              <p
                className="font-['Instrument_Sans:Regular'] font-normal leading-[1.6] relative shrink-0 text-[#ababab] text-[16px] tracking-[-0.16px] whitespace-nowrap"
                data-node-id="1942:4692"
                style={{ fontVariationSettings: '"wdth" 100' }}
              >
                Have questions? Here are quick answers.
              </p>
            </div>
          </div>
          <div
            className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative"
            data-node-id="1942:4693"
            data-name="List"
          >
            <div
              className="bg-[#39393b] h-px relative shrink-0 w-full"
              data-node-id="1942:4694"
              data-name="Rule"
            />
            <div
              className="content-stretch flex flex-col gap-[8px] items-start py-[24px] relative shrink-0 w-full"
              data-node-id="1942:4695"
              data-name="Item / open"
            >
              <div
                className="content-stretch flex gap-[24px] items-center relative shrink-0 w-full"
                data-node-id="1942:4696"
                data-name="Row"
              >
                <p
                  className="[word-break:break-word] flex-[1_0_0] font-['Instrument_Sans:Regular'] font-normal leading-[1.5] min-w-px relative text-[#fcfcfc] text-[20px] tracking-[-0.2px]"
                  data-node-id="1942:4697"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  What services does 925 offer?
                </p>
                <div
                  className="relative shrink-0 size-[16px]"
                  data-node-id="1942:4698"
                  data-name="Icon / minus"
                >
                  <div
                    className="absolute bg-[#fcfcfc] h-[1.5px] left-0 top-[7.25px] w-[16px]"
                    data-node-id="1942:4699"
                    data-name="H"
                  />
                </div>
              </div>
              <div
                className="content-stretch flex items-start pr-[40px] relative shrink-0 w-full"
                data-node-id="1942:4700"
                data-name="Answer"
              >
                <p
                  className="[word-break:break-word] flex-[1_0_0] font-['Instrument_Sans:Regular'] font-normal leading-[1.6] min-w-px relative self-stretch text-[#ababab] text-[16px] tracking-[-0.16px]"
                  data-node-id="1942:4701"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  Websites, applications, product redesign, founder videos, branding and animation
                  videos. One creative partner, instead of three separate hires.
                </p>
              </div>
            </div>
            <div
              className="bg-[#39393b] h-px relative shrink-0 w-full"
              data-node-id="1942:4702"
              data-name="Rule"
            />
            <div
              className="content-stretch flex flex-col items-start py-[24px] relative shrink-0 w-full"
              data-node-id="1942:4703"
              data-name="Item / closed"
            >
              <div
                className="content-stretch flex gap-[24px] items-center relative shrink-0 w-full"
                data-node-id="1942:4704"
                data-name="Row"
              >
                <p
                  className="[word-break:break-word] flex-[1_0_0] font-['Instrument_Sans:Regular'] font-normal leading-[1.5] min-w-px relative text-[#fcfcfc] text-[20px] tracking-[-0.2px]"
                  data-node-id="1942:4705"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  Who do you work with?
                </p>
                <div
                  className="relative shrink-0 size-[16px]"
                  data-node-id="1942:4706"
                  data-name="Icon / plus"
                >
                  <div
                    className="absolute bg-[#fcfcfc] h-[1.5px] left-0 top-[7.25px] w-[16px]"
                    data-node-id="1942:4707"
                    data-name="H"
                  />
                  <div
                    className="absolute bg-[#fcfcfc] h-[16px] left-[7.25px] top-0 w-[1.5px]"
                    data-node-id="1942:4708"
                    data-name="V"
                  />
                </div>
              </div>
            </div>
            <div
              className="bg-[#39393b] h-px relative shrink-0 w-full"
              data-node-id="1942:4709"
              data-name="Rule"
            />
            <div
              className="content-stretch flex flex-col items-start py-[24px] relative shrink-0 w-full"
              data-node-id="1942:4710"
              data-name="Item / closed"
            >
              <div
                className="content-stretch flex gap-[24px] items-center relative shrink-0 w-full"
                data-node-id="1942:4711"
                data-name="Row"
              >
                <p
                  className="[word-break:break-word] flex-[1_0_0] font-['Instrument_Sans:Regular'] font-normal leading-[1.5] min-w-px relative text-[#fcfcfc] text-[20px] tracking-[-0.2px]"
                  data-node-id="1942:4712"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  Can I try 925 before a bigger project?
                </p>
                <div
                  className="relative shrink-0 size-[16px]"
                  data-node-id="1942:4713"
                  data-name="Icon / plus"
                >
                  <div
                    className="absolute bg-[#fcfcfc] h-[1.5px] left-0 top-[7.25px] w-[16px]"
                    data-node-id="1942:4714"
                    data-name="H"
                  />
                  <div
                    className="absolute bg-[#fcfcfc] h-[16px] left-[7.25px] top-0 w-[1.5px]"
                    data-node-id="1942:4715"
                    data-name="V"
                  />
                </div>
              </div>
            </div>
            <div
              className="bg-[#39393b] h-px relative shrink-0 w-full"
              data-node-id="1942:4716"
              data-name="Rule"
            />
            <div
              className="content-stretch flex flex-col items-start py-[24px] relative shrink-0 w-full"
              data-node-id="1942:4717"
              data-name="Item / closed"
            >
              <div
                className="content-stretch flex gap-[24px] items-center relative shrink-0 w-full"
                data-node-id="1942:4718"
                data-name="Row"
              >
                <p
                  className="[word-break:break-word] flex-[1_0_0] font-['Instrument_Sans:Regular'] font-normal leading-[1.5] min-w-px relative text-[#fcfcfc] text-[20px] tracking-[-0.2px]"
                  data-node-id="1942:4719"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  Do you build the website too, or only design it?
                </p>
                <div
                  className="relative shrink-0 size-[16px]"
                  data-node-id="1942:4720"
                  data-name="Icon / plus"
                >
                  <div
                    className="absolute bg-[#fcfcfc] h-[1.5px] left-0 top-[7.25px] w-[16px]"
                    data-node-id="1942:4721"
                    data-name="H"
                  />
                  <div
                    className="absolute bg-[#fcfcfc] h-[16px] left-[7.25px] top-0 w-[1.5px]"
                    data-node-id="1942:4722"
                    data-name="V"
                  />
                </div>
              </div>
            </div>
            <div
              className="bg-[#39393b] h-px relative shrink-0 w-full"
              data-node-id="1942:4723"
              data-name="Rule"
            />
            <div
              className="content-stretch flex flex-col items-start py-[24px] relative shrink-0 w-full"
              data-node-id="1942:4724"
              data-name="Item / closed"
            >
              <div
                className="content-stretch flex gap-[24px] items-center relative shrink-0 w-full"
                data-node-id="1942:4725"
                data-name="Row"
              >
                <p
                  className="[word-break:break-word] flex-[1_0_0] font-['Instrument_Sans:Regular'] font-normal leading-[1.5] min-w-px relative text-[#fcfcfc] text-[20px] tracking-[-0.2px]"
                  data-node-id="1942:4726"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  Can you redesign our existing product?
                </p>
                <div
                  className="relative shrink-0 size-[16px]"
                  data-node-id="1942:4727"
                  data-name="Icon / plus"
                >
                  <div
                    className="absolute bg-[#fcfcfc] h-[1.5px] left-0 top-[7.25px] w-[16px]"
                    data-node-id="1942:4728"
                    data-name="H"
                  />
                  <div
                    className="absolute bg-[#fcfcfc] h-[16px] left-[7.25px] top-0 w-[1.5px]"
                    data-node-id="1942:4729"
                    data-name="V"
                  />
                </div>
              </div>
            </div>
            <div
              className="bg-[#39393b] h-px relative shrink-0 w-full"
              data-node-id="1942:4730"
              data-name="Rule"
            />
            <div
              className="content-stretch flex flex-col items-start py-[24px] relative shrink-0 w-full"
              data-node-id="1942:4731"
              data-name="Item / closed"
            >
              <div
                className="content-stretch flex gap-[24px] items-center relative shrink-0 w-full"
                data-node-id="1942:4732"
                data-name="Row"
              >
                <p
                  className="[word-break:break-word] flex-[1_0_0] font-['Instrument_Sans:Regular'] font-normal leading-[1.5] min-w-px relative text-[#fcfcfc] text-[20px] tracking-[-0.2px]"
                  data-node-id="1942:4733"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  How do I get started?
                </p>
                <div
                  className="relative shrink-0 size-[16px]"
                  data-node-id="1942:4734"
                  data-name="Icon / plus"
                >
                  <div
                    className="absolute bg-[#fcfcfc] h-[1.5px] left-0 top-[7.25px] w-[16px]"
                    data-node-id="1942:4735"
                    data-name="H"
                  />
                  <div
                    className="absolute bg-[#fcfcfc] h-[16px] left-[7.25px] top-0 w-[1.5px]"
                    data-node-id="1942:4736"
                    data-name="V"
                  />
                </div>
              </div>
            </div>
            <div
              className="bg-[#39393b] h-px relative shrink-0 w-full"
              data-node-id="1942:4737"
              data-name="Rule"
            />
          </div>
        </div>
      </div>
      <div
        className="bg-black content-stretch flex flex-col items-start overflow-clip px-[150px] py-[100px] relative shrink-0 w-full"
        data-node-id="1942:4738"
        data-name="Let's Talk V3 · Statement and form card · Ink (V1 style)"
      >
        <div
          className="bg-[#171819] content-stretch flex gap-[64px] items-start overflow-clip p-[48px] relative rounded-[14px] shrink-0 w-full"
          data-node-id="1942:4739"
          data-name="Panel"
        >
          <div
            className="absolute h-[1047px] left-0 opacity-18 top-[-120px] w-[700px]"
            data-node-id="1942:4740"
            data-name="Texture · Haptic pattern 1674:1155"
          >
            <img
              alt=""
              className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
              src={imgTextureHapticPattern16741155}
            />
          </div>
          <div
            className="absolute bg-gradient-to-r from-[rgba(23,24,25,0)] h-[1047px] left-0 to-[#171819] top-[-120px] w-[700px]"
            data-node-id="1942:4741"
            data-name="Texture fade"
          />
          <div
            className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col items-start justify-between min-w-px overflow-clip relative self-stretch"
            data-node-id="1942:4742"
            data-name="Left · statement"
          >
            <div
              className="content-stretch flex flex-col gap-[24px] items-start overflow-clip relative shrink-0 w-full"
              data-node-id="1942:4743"
              data-name="Frame"
            >
              <p
                className="font-['Instrument_Sans:Medium'] font-medium leading-[1.33] relative shrink-0 text-[#ababab] text-[12px] tracking-[0.48px] uppercase whitespace-nowrap"
                data-node-id="1942:4744"
                style={{ fontVariationSettings: '"wdth" 100' }}
              >
                LET’S TALK
              </p>
              <p
                className="font-['Instrument_Serif:Regular'] leading-[0] min-w-full not-italic relative shrink-0 text-[#fcfcfc] text-[0px] tracking-[-1.92px] w-[min-content]"
                data-node-id="1942:4745"
              >
                <span className="leading-[1.05] text-[64px]">{`Tell us what you’re building. We’ll show you how we’d `}</span>
                <span className="font-['Instrument_Serif:Italic'] italic leading-[1.05] text-[#e11438] text-[64px]">
                  ship it.
                </span>
              </p>
            </div>
            <div
              className="content-stretch flex flex-col gap-[16px] items-start overflow-clip relative shrink-0 w-full"
              data-node-id="1942:4746"
              data-name="Clutch review"
            >
              <p
                className="font-['Instrument_Sans:Medium'] font-medium leading-[1.33] relative shrink-0 text-[#fcfcfc] text-[12px] tracking-[0.48px] uppercase whitespace-pre"
                data-node-id="1942:4747"
                style={{ fontVariationSettings: '"wdth" 100' }}
              >{`★★★★★  5.0 ON CLUTCH`}</p>
              <p
                className="font-['Instrument_Sans:Regular'] font-normal leading-[1.5] min-w-full relative shrink-0 text-[#fcfcfc] text-[20px] tracking-[-0.2px] w-[min-content]"
                data-node-id="1942:4748"
                style={{ fontVariationSettings: '"wdth" 100' }}
              >
                “They met every deadline and were consistently communicative throughout the
                project.”
              </p>
              <div
                className="content-stretch flex font-['Instrument_Sans:Regular'] font-normal gap-[16px] items-start leading-[1.5] overflow-clip relative shrink-0 text-[14px] whitespace-nowrap"
                data-node-id="1942:4749"
                data-name="Frame"
              >
                <p
                  className="relative shrink-0 text-[#fcfcfc]"
                  data-node-id="1942:4750"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  UI/UX Lead, Arentha
                </p>
                <p
                  className="relative shrink-0 text-[#ababab]"
                  data-node-id="1942:4751"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  Verified review on Clutch ↗
                </p>
              </div>
            </div>
          </div>
          <div
            className="bg-[#fcfcfc] content-stretch flex flex-col gap-[24px] items-start overflow-clip p-[32px] relative rounded-[14px] shrink-0 w-[540px]"
            data-node-id="1942:4752"
            data-name="Form card"
          >
            <div
              className="content-stretch flex gap-[16px] items-start overflow-clip relative shrink-0 w-full"
              data-node-id="1942:4753"
              data-name="Frame"
            >
              <div
                className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px overflow-clip relative"
                data-node-id="1942:4754"
                data-name="Field · Your name*"
              >
                <p
                  className="[word-break:break-word] font-['Instrument_Sans:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#39393b] text-[14px] whitespace-nowrap"
                  data-node-id="1942:4755"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  Your name*
                </p>
                <div
                  className="bg-[#f2f2f2] content-stretch flex h-[48px] items-center overflow-clip px-[20px] relative rounded-[999px] shrink-0 w-full"
                  data-node-id="1942:4756"
                  data-name="Input"
                >
                  <input
                    className="[word-break:break-word] font-['Instrument_Sans:Regular'] font-normal leading-[1.6] relative shrink-0 text-[#171819] placeholder:text-[#6b6b69] text-[16px] tracking-[-0.16px] whitespace-nowrap bg-transparent outline-none w-full"
                    data-node-id="1942:4757"
                    placeholder="Your full name"
                    aria-label="Your full name"
                    style={{ fontVariationSettings: '"wdth" 100' }}
                  />
                </div>
              </div>
              <div
                className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px overflow-clip relative"
                data-node-id="1942:4758"
                data-name="Field · Work email*"
              >
                <p
                  className="[word-break:break-word] font-['Instrument_Sans:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#39393b] text-[14px] whitespace-nowrap"
                  data-node-id="1942:4759"
                  style={{ fontVariationSettings: '"wdth" 100' }}
                >
                  Work email*
                </p>
                <div
                  className="bg-[#f2f2f2] content-stretch flex h-[48px] items-center overflow-clip px-[20px] relative rounded-[999px] shrink-0 w-full"
                  data-node-id="1942:4760"
                  data-name="Input"
                >
                  <input
                    className="[word-break:break-word] font-['Instrument_Sans:Regular'] font-normal leading-[1.6] relative shrink-0 text-[#171819] placeholder:text-[#6b6b69] text-[16px] tracking-[-0.16px] whitespace-nowrap bg-transparent outline-none w-full"
                    data-node-id="1942:4761"
                    placeholder="you@company.com"
                    aria-label="you@company.com"
                    style={{ fontVariationSettings: '"wdth" 100' }}
                  />
                </div>
              </div>
            </div>
            <div
              className="content-stretch flex flex-col gap-[8px] items-start overflow-clip relative shrink-0 w-full"
              data-node-id="1942:4762"
              data-name="What do you need"
            >
              <p
                className="[word-break:break-word] font-['Instrument_Sans:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#39393b] text-[14px] whitespace-nowrap"
                data-node-id="1942:4763"
                style={{ fontVariationSettings: '"wdth" 100' }}
              >
                What do you need? (pick any)
              </p>
              <div
                className="content-start flex flex-wrap gap-[8px] items-start overflow-clip relative shrink-0 w-full"
                data-node-id="1942:4764"
                data-name="Frame"
              >
                <div
                  className="bg-black content-stretch flex items-center overflow-clip px-[16px] py-[8px] relative rounded-[999px] shrink-0"
                  data-node-id="1942:4765"
                  data-name="Chip · ✓  Marketing website"
                >
                  <p
                    className="[word-break:break-word] font-['Instrument_Sans:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#fcfcfc] text-[14px] whitespace-pre"
                    data-node-id="1942:4766"
                    style={{ fontVariationSettings: '"wdth" 100' }}
                  >{`✓  Marketing website`}</p>
                </div>
                <div
                  className="border border-[#d6d6d6] border-solid content-stretch flex items-center overflow-clip px-[16px] py-[8px] relative rounded-[999px] shrink-0"
                  data-node-id="1942:4767"
                  data-name="Chip · +  Product UI/UX"
                >
                  <p
                    className="[word-break:break-word] font-['Instrument_Sans:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#171819] text-[14px] whitespace-pre"
                    data-node-id="1942:4768"
                    style={{ fontVariationSettings: '"wdth" 100' }}
                  >{`+  Product UI/UX`}</p>
                </div>
                <div
                  className="border border-[#d6d6d6] border-solid content-stretch flex items-center overflow-clip px-[16px] py-[8px] relative rounded-[999px] shrink-0"
                  data-node-id="1942:4769"
                  data-name="Chip · +  Design system"
                >
                  <p
                    className="[word-break:break-word] font-['Instrument_Sans:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#171819] text-[14px] whitespace-pre"
                    data-node-id="1942:4770"
                    style={{ fontVariationSettings: '"wdth" 100' }}
                  >{`+  Design system`}</p>
                </div>
                <div
                  className="border border-[#d6d6d6] border-solid content-stretch flex items-center overflow-clip px-[16px] py-[8px] relative rounded-[999px] shrink-0"
                  data-node-id="1942:4771"
                  data-name="Chip · +  Not sure yet"
                >
                  <p
                    className="[word-break:break-word] font-['Instrument_Sans:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#171819] text-[14px] whitespace-pre"
                    data-node-id="1942:4772"
                    style={{ fontVariationSettings: '"wdth" 100' }}
                  >{`+  Not sure yet`}</p>
                </div>
              </div>
            </div>
            <div
              className="content-stretch flex flex-col gap-[8px] items-start overflow-clip relative shrink-0 w-full"
              data-node-id="1942:4773"
              data-name="Field · Tell us about your project"
            >
              <p
                className="[word-break:break-word] font-['Instrument_Sans:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#39393b] text-[14px] whitespace-nowrap"
                data-node-id="1942:4774"
                style={{ fontVariationSettings: '"wdth" 100' }}
              >
                Tell us about your project
              </p>
              <div
                className="bg-[#f2f2f2] content-stretch flex h-[120px] items-start overflow-clip px-[20px] py-[16px] relative rounded-[14px] shrink-0 w-full"
                data-node-id="1942:4775"
                data-name="Input"
              >
                <textarea
                  className="[word-break:break-word] flex-[1_0_0] font-['Instrument_Sans:Regular'] font-normal leading-[1.6] min-w-px relative text-[#171819] placeholder:text-[#6b6b69] text-[16px] tracking-[-0.16px] bg-transparent outline-none h-full resize-none"
                  data-node-id="1942:4776"
                  placeholder="A few lines on what you’re building and when you need it."
                  aria-label="A few lines on what you’re building and when you need it."
                  style={{ fontVariationSettings: '"wdth" 100' }}
                />
              </div>
            </div>
            <div
              className="content-stretch flex flex-col gap-[8px] items-start overflow-clip relative shrink-0 w-full"
              data-node-id="1942:4777"
              data-name="How did you find us"
            >
              <p
                className="[word-break:break-word] font-['Instrument_Sans:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#39393b] text-[14px] whitespace-nowrap"
                data-node-id="1942:4778"
                style={{ fontVariationSettings: '"wdth" 100' }}
              >
                How did you find us?
              </p>
              <div
                className="content-start flex flex-wrap gap-[8px] items-start overflow-clip relative shrink-0 w-full"
                data-node-id="1942:4779"
                data-name="Frame"
              >
                <div
                  className="border border-[#d6d6d6] border-solid content-stretch flex items-center overflow-clip px-[16px] py-[8px] relative rounded-[999px] shrink-0"
                  data-node-id="1942:4780"
                  data-name="Chip · ChatGPT"
                >
                  <p
                    className="[word-break:break-word] font-['Instrument_Sans:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#171819] text-[14px] whitespace-nowrap"
                    data-node-id="1942:4781"
                    style={{ fontVariationSettings: '"wdth" 100' }}
                  >
                    ChatGPT
                  </p>
                </div>
                <div
                  className="border border-[#d6d6d6] border-solid content-stretch flex items-center overflow-clip px-[16px] py-[8px] relative rounded-[999px] shrink-0"
                  data-node-id="1942:4782"
                  data-name="Chip · Claude"
                >
                  <p
                    className="[word-break:break-word] font-['Instrument_Sans:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#171819] text-[14px] whitespace-nowrap"
                    data-node-id="1942:4783"
                    style={{ fontVariationSettings: '"wdth" 100' }}
                  >
                    Claude
                  </p>
                </div>
                <div
                  className="border border-[#d6d6d6] border-solid content-stretch flex items-center overflow-clip px-[16px] py-[8px] relative rounded-[999px] shrink-0"
                  data-node-id="1942:4784"
                  data-name="Chip · Google"
                >
                  <p
                    className="[word-break:break-word] font-['Instrument_Sans:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#171819] text-[14px] whitespace-nowrap"
                    data-node-id="1942:4785"
                    style={{ fontVariationSettings: '"wdth" 100' }}
                  >
                    Google
                  </p>
                </div>
                <div
                  className="border border-[#d6d6d6] border-solid content-stretch flex items-center overflow-clip px-[16px] py-[8px] relative rounded-[999px] shrink-0"
                  data-node-id="1942:4786"
                  data-name="Chip · Perplexity"
                >
                  <p
                    className="[word-break:break-word] font-['Instrument_Sans:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#171819] text-[14px] whitespace-nowrap"
                    data-node-id="1942:4787"
                    style={{ fontVariationSettings: '"wdth" 100' }}
                  >
                    Perplexity
                  </p>
                </div>
                <div
                  className="border border-[#d6d6d6] border-solid content-stretch flex items-center overflow-clip px-[16px] py-[8px] relative rounded-[999px] shrink-0"
                  data-node-id="1942:4788"
                  data-name="Chip · Grok"
                >
                  <p
                    className="[word-break:break-word] font-['Instrument_Sans:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#171819] text-[14px] whitespace-nowrap"
                    data-node-id="1942:4789"
                    style={{ fontVariationSettings: '"wdth" 100' }}
                  >
                    Grok
                  </p>
                </div>
                <div
                  className="border border-[#d6d6d6] border-solid content-stretch flex items-center overflow-clip px-[16px] py-[8px] relative rounded-[999px] shrink-0"
                  data-node-id="1942:4790"
                  data-name="Chip · Referral"
                >
                  <p
                    className="[word-break:break-word] font-['Instrument_Sans:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#171819] text-[14px] whitespace-nowrap"
                    data-node-id="1942:4791"
                    style={{ fontVariationSettings: '"wdth" 100' }}
                  >
                    Referral
                  </p>
                </div>
                <div
                  className="border border-[#d6d6d6] border-solid content-stretch flex items-center overflow-clip px-[16px] py-[8px] relative rounded-[999px] shrink-0"
                  data-node-id="1942:4792"
                  data-name="Chip · Other"
                >
                  <p
                    className="[word-break:break-word] font-['Instrument_Sans:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#171819] text-[14px] whitespace-nowrap"
                    data-node-id="1942:4793"
                    style={{ fontVariationSettings: '"wdth" 100' }}
                  >
                    Other
                  </p>
                </div>
              </div>
            </div>
            <div
              className="bg-[#e11438] content-stretch flex h-[50px] items-center justify-center overflow-clip px-[20px] relative rounded-[999px] shrink-0 w-full"
              data-node-id="1942:4794"
              data-name="Button · Book a call"
            >
              <p
                className="[word-break:break-word] font-['Instrument_Sans:Medium'] font-medium leading-[1.6] relative shrink-0 text-[#fcfcfc] text-[16px] tracking-[-0.16px] whitespace-nowrap"
                data-node-id="1942:4795"
                style={{ fontVariationSettings: '"wdth" 100' }}
              >
                Book a call
              </p>
            </div>
            <p
              className="[word-break:break-word] font-['Instrument_Sans:Regular'] font-normal leading-[1.5] relative shrink-0 text-[#6b6b69] text-[14px] text-center w-full"
              data-node-id="1942:4796"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              By submitting, you agree to our Terms and Privacy Policy.
            </p>
          </div>
        </div>
      </div>
      <div
        className="bg-[#560319] content-stretch flex flex-col items-start overflow-clip pb-[30px] pt-[160px] px-[20px] relative shrink-0 w-full"
        data-node-id="1942:4797"
        data-name="Footer V10 · Giant wordmark (Skarlo)"
      >
        <div
          className="absolute bg-gradient-to-b from-[#170008] h-[150px] left-0 right-0 to-[rgba(23,0,8,0)] top-0"
          data-node-id="1942:4798"
          data-name="Top shade"
        />
        <div
          className="h-[224px] relative shrink-0 w-[1400px]"
          data-node-id="1942:4799"
          data-name="Wordmark"
        >
          <p
            className="[word-break:break-word] absolute font-['Instrument_Sans:Bold_Italic'] font-bold italic leading-none left-[-7.41px] text-[#e11438] text-[296.411px] top-[-35.66px] tracking-[-17.7846px] whitespace-nowrap"
            data-node-id="1942:4800"
            style={{ fontVariationSettings: '"wdth" 100' }}
          >
            925studios
          </p>
        </div>
        <div
          className="content-stretch flex flex-col items-start overflow-clip py-[56px] relative shrink-0 w-full"
          data-node-id="1942:4801"
          data-name="Divider wrap"
        >
          <div
            className="bg-[#e11438] h-px relative shrink-0 w-full"
            data-node-id="1942:4802"
            data-name="Divider"
          />
        </div>
        <div
          className="[word-break:break-word] content-stretch flex font-['Instrument_Sans:Regular'] font-normal items-start leading-[1.5] overflow-clip relative shrink-0 text-[#e11438] text-[20px] tracking-[-0.2px] w-full whitespace-nowrap"
          data-node-id="1942:4803"
          data-name="Columns"
        >
          <div
            className="content-stretch flex flex-col gap-[8px] items-start overflow-clip relative shrink-0 w-[468px]"
            data-node-id="1942:4804"
            data-name="Column · Home"
          >
            <p
              className="relative shrink-0"
              data-node-id="1942:4805"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              Home
            </p>
            <p
              className="relative shrink-0"
              data-node-id="1942:4806"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              Our work
            </p>
            <p
              className="relative shrink-0"
              data-node-id="1942:4807"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              Services
            </p>
            <p
              className="relative shrink-0"
              data-node-id="1942:4808"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              Pricing
            </p>
            <p
              className="relative shrink-0"
              data-node-id="1942:4809"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              Blogs
            </p>
            <p
              className="relative shrink-0"
              data-node-id="1942:4810"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              About us
            </p>
          </div>
          <div
            className="content-stretch flex flex-col gap-[8px] items-start overflow-clip relative shrink-0 w-[469px]"
            data-node-id="1942:4811"
            data-name="Column · alan@925studios.co"
          >
            <p
              className="relative shrink-0"
              data-node-id="1942:4812"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              alan@925studios.co
            </p>
            <p
              className="relative shrink-0"
              data-node-id="1942:4813"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              Twitter / X
            </p>
            <p
              className="relative shrink-0"
              data-node-id="1942:4814"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              Instagram
            </p>
            <p
              className="relative shrink-0"
              data-node-id="1942:4815"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              Behance
            </p>
          </div>
          <div
            className="content-stretch flex flex-col gap-[8px] items-start overflow-clip relative shrink-0 w-[233px]"
            data-node-id="1942:4816"
            data-name="Column · Mohammad Yusuf"
          >
            <p
              className="relative shrink-0"
              data-node-id="1942:4817"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              Mohammad Yusuf
            </p>
            <p
              className="relative shrink-0"
              data-node-id="1942:4818"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >{`Founder & CEO`}</p>
            <p
              className="relative shrink-0"
              data-node-id="1942:4819"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              at 925Studios®
            </p>
          </div>
          <div
            className="content-stretch flex flex-col gap-[8px] items-start overflow-clip relative shrink-0 w-[230px]"
            data-node-id="1942:4820"
            data-name="Column · Privacy Policy"
          >
            <p
              className="relative shrink-0"
              data-node-id="1942:4821"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              Privacy Policy
            </p>
            <p
              className="relative shrink-0"
              data-node-id="1942:4822"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              Terms of Service
            </p>
            <p
              className="relative shrink-0"
              data-node-id="1942:4823"
              style={{ fontVariationSettings: '"wdth" 100' }}
            >
              Contact
            </p>
          </div>
        </div>
        <div
          className="[word-break:break-word] content-stretch flex flex-col font-['Instrument_Sans:Regular'] font-normal gap-[8px] items-start leading-[1.5] overflow-clip pt-[48px] relative shrink-0 text-[#e11438] text-[14px] whitespace-nowrap"
          data-node-id="1942:4824"
          data-name="Note"
        >
          <p
            className="relative shrink-0"
            data-node-id="1942:4825"
            style={{ fontVariationSettings: '"wdth" 100' }}
          >
            Award-winning product design agency for funded AI and B2B SaaS teams.
          </p>
          <p
            className="opacity-45 relative shrink-0"
            data-node-id="1942:4826"
            style={{ fontVariationSettings: '"wdth" 100' }}
          >
            © 2026 925studios®. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}
