"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useLocale } from "@/i18n/client";
import { localizedHref } from "@/i18n/config";
import { menuCopy, tastingCourses } from "@/content/tasting-menu";
import styles from "./tasting-menu.module.css";

export function TastingMenu() {
  const locale = useLocale();
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const c = tastingCourses[index];
  const text = <T extends Record<"en"|"es"|"nl", string>>(value:T) => value[locale];
  const nr = String(index+1).padStart(2, "0");
  const select = (i: number, returnToTop = false) => {
    setIndex(i);
    if (returnToTop) {
      document.getElementById("tasting-courses")?.scrollIntoView({ behavior: reduced ? "instant" : "smooth", block: "start" });
    }
  };
  return <div className={styles.root} data-nav-dark>
    <div className={styles.shell}>
      <header className={styles.header}>
        <p className={styles.eyebrow}>{text(menuCopy.eyebrow)}</p>
        <div className={styles.heroRow}>
          <div>
            <h1 className={styles.heading}>{text(menuCopy.title)}</h1>
            <p className={styles.intro}>{text(menuCopy.intro)}</p>
          </div>
          <a className={styles.start} href="#tasting-courses">{text(menuCopy.start)} <span aria-hidden>↓</span></a>
        </div>
      </header>
      <section id="tasting-courses" aria-label={text(menuCopy.pick)} className={styles.section}>
        <div className={styles.track}>
          {tastingCourses.map((course, i) => <button key={i} type="button" className={styles.courseButton}
            aria-pressed={i===index} aria-controls="course-panel" onClick={()=>select(i)}>
            <span className={styles.tabNumber}>{String(i+1).padStart(2,"0")}</span>
            <span>{text(course.chapter)}</span>
          </button>)}
        </div>
        <article className={styles.feature} id="course-panel">
          <div className={styles.visual}>
            <motion.div key={index} className={styles.photoFrame}
              initial={reduced ? false : {opacity:0, scale:1.04}}
              animate={{opacity:1,scale:1}} transition={{duration:reduced?0:.8,ease:[.16,1,.3,1]}}>
              <Image src={`/images/tasting-menu/${c.image ?? `course-${index+1}.webp`}`} alt={`${text(c.title)} · ${text(menuCopy.illustration)}`}
                fill sizes="(max-width: 820px) 100vw, 48vw" className={styles.photo} unoptimized priority={index===0}/>
            </motion.div>
            <span className={styles.plateIndex} aria-hidden>{nr}</span>
            <p className={styles.caption}>{text(menuCopy.illustration)}</p>
          </div>
          <motion.div key={index} className={styles.details} initial={reduced?false:{opacity:0,y:14}}
            animate={{opacity:1,y:0}} transition={{duration:reduced?0:.45}}>
            <p className={styles.eyebrow}>{text(menuCopy.course)} {nr} / 06 · {text(c.chapter)}</p>
            <h2 className={styles.courseTitle} aria-live="polite">{text(c.title)}</h2>
            <p className={styles.subtitle}>{text(c.subtitle)}</p>
            <div className={styles.story}>{text(c.story).split("\n\n").map((paragraph,i)=><p key={i}>{paragraph}</p>)}</div>
            <p className={styles.tasting}><span>{text(menuCopy.taste)}</span>{text(c.tasting)}</p>
            <h3 className={styles.originTitle}>{text(menuCopy.origin)}</h3>
            {c.ingredients.map((ing,i)=><details key={i} className={styles.ingredient}>
              <summary><span><strong>{text(ing.name)}</strong><small>{text(ing.origin)}</small></span><span className={styles.plus} aria-hidden>+</span></summary>
              <p>{text(ing.story)}</p>
              {ing.source && <a className={styles.source} href={ing.source} target="_blank" rel="noopener noreferrer">{text(menuCopy.source)}</a>}
            </details>)}
            {c.recipe && <Link className={styles.source} href={localizedHref(`/recipes/${c.recipe}`,locale)}>{text(menuCopy.recipe)}</Link>}
          </motion.div>
        </article>
        <div className={styles.controls}>
          <button type="button" disabled={index===0} onClick={()=>select(index-1,true)}>← {text(menuCopy.prev)}</button>
          <span className={styles.count} aria-live="polite">{nr} / 06</span>
          <button type="button" onClick={()=>select(index===5?0:index+1,true)}>{text(index===5?menuCopy.restart:menuCopy.next)} →</button>
        </div>
      </section>
      {/* The panel above only holds one course; this keeps all six readable
          at once, for guests and for search engines alike. */}
      <section className={styles.glance}>
        <h2>{text(menuCopy.glance)}</h2>
        <ol>
          {tastingCourses.map((course, i) => <li key={i}>
            <h3>{text(course.title)}</h3>
            <p>{text(course.subtitle)}</p>
          </li>)}
        </ol>
      </section>
      <p className={styles.note}>{text(menuCopy.sample)}</p>
      <section className={styles.closing}>
        <p className={styles.eyebrow}>TOORN at table · Costa del Sol</p>
        <h2>{text(menuCopy.ctaTitle)}</h2>
        <p>{text(menuCopy.ctaBody)}</p>
        <Link className={styles.cta} href={localizedHref("/#contact",locale)}>{text(menuCopy.cta)} <span aria-hidden>↗</span></Link>
      </section>
    </div>
  </div>
}
