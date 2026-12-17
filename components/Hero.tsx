import Image from "next/image";
import Link from "next/link";

const waves = [
  "M0,80 Q150,40 300,90 T600,70 T900,95 T1200,60",
  "M0,120 Q200,90 400,130 T800,100 T1200,125",
  "M0,160 Q100,200 250,150 T500,180 T750,140 T1200,170",
  "M0,200 Q300,160 500,210 T900,185 T1200,220",
  "M0,240 Q150,280 350,230 T650,260 T950,220 T1200,250",
  "M0,280 Q250,240 450,290 T750,265 T1200,285",
  "M0,320 Q100,360 300,310 T600,340 T900,300 T1200,335",
  "M0,360 Q200,320 400,370 T700,345 T1200,365",
  "M0,400 Q350,440 550,390 T850,420 T1200,400",
  "M0,440 Q120,400 280,450 T560,425 T880,460 T1200,430",
  "M0,480 Q300,520 500,470 T800,500 T1200,475",
  "M0,520 Q180,480 380,530 T680,505 T1000,540 T1200,510",
  "M0,100 Q400,60 600,110 T1000,85 T1200,105",
  "M0,300 Q220,340 420,280 T720,320 T1020,290 T1200,310",
  "M0,380 Q280,350 480,400 T780,370 T1200,395",
  "M0,260 Q320,300 520,250 T820,280 T1200,255",
  "M0,180 Q80,140 220,190 T480,160 T740,200 T1200,175",
  "M0,340 Q400,380 600,330 T900,360 T1200,345",
  "M0,420 Q240,380 440,430 T740,405 T1100,440 T1200,415",
  "M0,560 Q200,520 400,570 T700,545 T1200,565",
];

const opacities = [
  0.2, 0.25, 0.18, 0.3, 0.22, 0.28, 0.15, 0.32, 0.2, 0.26, 0.19, 0.24, 0.21,
  0.17, 0.29, 0.23, 0.27, 0.16, 0.31, 0.14,
];

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-bg" aria-hidden="true" />
      <svg
        className="hero-waves"
        viewBox="0 0 1200 600"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <g fill="none" stroke="#CC9D2C" strokeWidth="0.6">
          {waves.map((d, i) => (
            <path key={d} d={d} opacity={opacities[i]} />
          ))}
        </g>
      </svg>
      <div className="hero-content container">
        <div className="hero-text">
          <p className="hero-eyebrow display-en">
            Architecture · Refinement · Creativity
          </p>
          <h1 id="hero-title">
            نصمّم وننفّذ مساحتك الفاخرة… من المخطط للتسليم
          </h1>
          <p className="hero-sub">
            تصميم داخلي وتشطيبات فاخرة في مدينة السادات، الشيخ زايد، والقاهرة
            الكبرى.
          </p>
          <div className="hero-ctas">
            <Link href="#booking" className="btn btn-gold">
              احجز معاينة
            </Link>
            <Link href="#works" className="btn btn-outline">
              شوف أعمالنا
            </Link>
          </div>
          <div className="hero-stats" role="list">
            <span role="listitem">
              <bdi dir="ltr">+30</bdi> مشروع
            </span>
            <span role="listitem">
              منذ <bdi dir="ltr">2020</bdi>
            </span>
            <span role="listitem">
              <bdi dir="ltr">6</bdi> مناطق
            </span>
            <span role="listitem">
              <bdi dir="ltr">+7</bdi> سنوات خبرة
            </span>
          </div>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <figure className="hv-main">
            <Image
              src="/images/work-1.jpg"
              alt=""
              width={720}
              height={404}
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 900px) 520px, 0px"
            />
          </figure>
          <figure className="hv-a">
            <Image
              src="/images/work-2.jpg"
              alt=""
              width={400}
              height={600}
              sizes="200px"
            />
          </figure>
          <figure className="hv-b">
            <Image
              src="/images/work-7.jpg"
              alt=""
              width={346}
              height={615}
              sizes="180px"
            />
          </figure>
          <p className="hv-tag">
            من أعمال <b>ARC</b> · تصميم <bdi dir="ltr">3D</bdi>
          </p>
        </div>
      </div>
    </section>
  );
}