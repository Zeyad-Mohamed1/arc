"use client";

import Image from "next/image";
import Link from "next/link";
import { gallery, waLink } from "@/lib/content";
import { BeforeAfter } from "./BeforeAfter";
import { WkArrow, ZoomIcon } from "./icons";
import { useLightbox } from "./LightboxProvider";

const featured = gallery[0];
const grid = gallery.slice(1);

export function Works() {
  const { open } = useLightbox();

  return (
    <section id="works" className="section container reveal" aria-labelledby="works-title">
      <div className="wk-head">
        <div>
          <p className="section-eyebrow">OUR ART</p>
          <h2 id="works-title" className="section-title">
            أعمالنا
          </h2>
        </div>
        <p className="gallery-note">
          مختارات من تصميمات <bdi>ARC</bdi> الداخلية (تصميم{" "}
          <bdi dir="ltr">3D</bdi>). اضغط على أي صورة لعرضها كاملة، أو اطلب
          تصميم مشابه لمساحتك.
        </p>
      </div>
      <p className="works-before-note">
        صور &quot;قبل&quot; توضيحية لحين إضافة صور الموقع الفعلية
      </p>
      <div id="gallery">
        <article className="wk-feat">
          <div className="wk-media ba-host">
            {featured.before && (
              <BeforeAfter
                before={featured.before}
                after={{
                  src: featured.src,
                  w: featured.w,
                  h: featured.h,
                  alt: featured.alt,
                }}
                title={featured.title}
                sizes="(min-width: 900px) 720px, 100vw"
              />
            )}
            <span className="badge-3d wk-badge">
              تصميم <bdi dir="ltr">3D</bdi>
            </span>
          </div>
          <div className="wk-feat-body">
            <p className="wk-num display-en">
              01 <span>/ 07 · Featured</span>
            </p>
            <p className="wk-tag">{featured.tag}</p>
            <h3>{featured.title}</h3>
            <p className="wk-desc">{featured.desc}</p>
            <ul className="wk-specs">
              {featured.specs?.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <div className="wk-actions">
              <Link
                className="btn btn-gold"
                href={waLink(featured.waText)}
                target="_blank"
                rel="noopener"
              >
                اطلب تصميم مشابه
              </Link>
              <button
                type="button"
                className="btn btn-outline wk-open"
                onClick={(e) => open(0, e.currentTarget)}
              >
                شوف التصميم
              </button>
            </div>
          </div>
        </article>
        <ul className="wk-grid">
          {grid.map((item, idx) => {
            const index = idx + 1;
            return (
              <li key={item.src} className="wk-card">
                {item.before ? (
                  <div className="wk-media ba-host">
                    <BeforeAfter
                      before={item.before}
                      after={{
                        src: item.src,
                        w: item.w,
                        h: item.h,
                        alt: item.alt,
                      }}
                      title={item.title}
                      sizes="(min-width: 900px) 33vw, 50vw"
                    />
                    <span className="badge-3d wk-badge">
                      تصميم <bdi dir="ltr">3D</bdi>
                    </span>
                    <button
                      type="button"
                      className="ba-zoom-btn wk-zoom"
                      aria-label={`عرض ${item.title} بالحجم الكامل`}
                      onClick={(e) => open(index, e.currentTarget)}
                    >
                      <ZoomIcon />
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    className="gallery-item wk-media"
                    aria-label={`عرض ${item.title} بالحجم الكامل`}
                    onClick={(e) => open(index, e.currentTarget)}
                  >
                    <Image
                      src={item.src}
                      alt={item.alt}
                      width={item.w}
                      height={item.h}
                      sizes="(min-width: 900px) 33vw, 50vw"
                    />
                    <span className="badge-3d wk-badge">
                      تصميم <bdi dir="ltr">3D</bdi>
                    </span>
                    <span className="wk-zoom">
                      <ZoomIcon />
                    </span>
                  </button>
                )}
                <div className="wk-body">
                  <p className="wk-meta">
                    <span className="wk-tag">{item.tag}</span>
                    <span className="wk-n display-en">{String(index + 1).padStart(2, "0")}</span>
                  </p>
                  <h3>{item.title}</h3>
                  <p className="wk-desc">{item.desc}</p>
                  <Link
                    className="wk-link"
                    href={waLink(item.waText)}
                    target="_blank"
                    rel="noopener"
                  >
                    اطلب تصميم مشابه <WkArrow />
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}