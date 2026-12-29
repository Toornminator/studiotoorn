"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useLocale } from "@/i18n/client";
import { localizedHref } from "@/i18n/config";
import { menuCopy, tastingCourses } from "@/content/tasting-menu";
import styles from "./tasting-menu.module.css";

const palettes = [
  ["#d9aa76", "#bc7069", "#65764b"],
  ["#b6c58e", "#6e905a", "#ebdfac"],
  ["#a15746", "#33302a", "#e7b45b"],
  ["#bd796f", "#e0cea1", "#526448"],
  ["#653a2c", "#e4c69a", "#917b41"],
  ["#4c2929", "#e9c796", "#b94f59"],
];

function PlateArt({ index }: { index: number }) {
  const [a, b, c] = palettes[index];
  return <svg viewBox="0 0 360 360" aria-hidden="true" className={styles.plate}>
    <defs>
      <radialGradient id="ceramic" cx=".35" cy=".28" r=".8">
        <stop stopColor="#f4ede0" /><stop offset=".69" stopColor="#d7c6a9" /><stop offset="1" stopColor="#a89777" />
      </radialGradient>
      <radialGradient id="well"><stop stopColor="#eee3d1" /><stop offset="1" stopColor="#d3c0a3" /></radialGradient>
    </defs>
    <circle cx="181" cy="188" r="155" fill="#060605" opacity=".55" />
    <circle cx="180" cy="180" r="155" fill="url(#ceramic)" stroke="#d4c3a3" strokeWidth="2" />
    <circle cx="180" cy="180" r="143" fill="none" stroke="#a78b63" strokeWidth="1.2" strokeDasharray="1 4" />
    <circle cx="180" cy="180" r="119" fill="url(#well)" stroke="#b8a183" strokeWidth="2"/>
    <g className={styles.food} strokeLinecap="round" strokeLinejoin="round">
      {index === 0 && <>
        <rect x="116" y="126" width="128" height="111" rx="38" fill="#875427" opacity=".35" transform="rotate(-11 180 180)"/>
        <rect x="110" y="117" width="137" height="110" rx="39" fill={a} stroke="#9e6843" strokeWidth="3" transform="rotate(-11 180 180)"/>
        {[0,1,2].map(n => <path key={n} d={`M${112+n*15} ${151+n*4} Q155 ${111+n*6} 204 ${151+n*7} T236 ${194+n*7} Q192 231 127 203Z`} fill={b} stroke="#e0aba3" strokeWidth="2" opacity=".96"/>)}
        <path d="M124 192Q154 159 181 187T238 177" fill="none" stroke={c} strokeWidth="15"/>
      </>}
      {index === 1 && <>
        <circle cx="180" cy="180" r="86" fill="#687c5b" stroke="#f4ede0" strokeWidth="9"/>
        <circle cx="180" cy="180" r="75" fill={a}/>
        {[0,1,2,3].map(n=><circle key={n} cx={138+n*21} cy={165+(n%2)*30} r="18" fill={c} stroke="#a1ad75" strokeWidth="2" opacity=".8"/>)}
        <path d="M166 199 Q194 143 219 141 Q221 184 166 199 Q190 195 210 147" fill={b} stroke="#4e7045" strokeWidth="2"/>
      </>}
      {index === 2 && <>
        <circle cx="180" cy="184" r="78" fill={a} stroke="#83514a" strokeWidth="3"/>
        {Array.from({length:42},(_,n)=><rect key={n} x={180+Math.cos(n*2.399)*Math.sqrt(n/42)*69-4} y={184+Math.sin(n*2.399)*Math.sqrt(n/42)*69-3} width="9" height="7" rx="1" fill={n%4===0?"#e9b193":"#702e2b"} transform={`rotate(${n*27} 180 184)`}/>)}
        <circle cx="182" cy="176" r="26" fill={c} stroke="#b48741" strokeWidth="2"/>
        {Array.from({length:15},(_,n)=><circle key={n} cx={182+Math.cos(n*2.4)*Math.sqrt(n/15)*21} cy={175+Math.sin(n*2.4)*Math.sqrt(n/15)*21} r="4.3" fill={b} stroke="#706b5a" strokeWidth=".7"/>)}
        <path d="M245 115L270 139L254 193L234 167Z" fill="#ce9d5a" stroke="#9b6b3b" strokeWidth="3"/>
      </>}
      {index === 3 && <>
        {[0,1,2,3,4].map(n=><ellipse key={n} cx="180" cy="180" rx="57" ry="25" fill={a} stroke="#8a493e" strokeWidth="2" transform={`rotate(${n*32-54} 180 180) translate(0 -35)`}/>)}
        <path d="M118 172 Q138 121 201 140 Q262 160 232 202 Q194 244 140 210Z" fill={b} opacity=".95"/>
        {Array.from({length:12},(_,n)=><circle key={n} cx={140+(n*27)%83} cy={155+(n*17)%65} r={4+(n%3)} fill={c}/>)}
        <path d="M213 111 Q252 119 262 148 Q229 139 213 111" fill="#e1c45f" stroke="#f1df99" strokeWidth="2"/>
      </>}
      {index === 4 && <>
        <path d="M105 186 Q116 109 217 132 Q283 157 235 239 Q175 274 113 222Z" fill="#754f3c" opacity=".45"/>
        {[0,1,2,3,4].map(n=><rect key={n} x={105+(n%2)*49+n*13} y={135+n*14} width={66-n*3} height="48" rx="12" fill={a} stroke="#9b6144" strokeWidth="2" transform={`rotate(${n*18-20} 180 180)`}/>)}
        <path d="M99 201 Q114 178 146 202 T185 221 Q181 244 144 248 T99 201" fill={b} stroke="#c7a86f" strokeWidth="2"/>
        {[0,1,2].map(n=><path key={n} d={`M${215+n*11} 119l25 49 -11 17 -26 -54Z`} fill={c} stroke="#5b6540" strokeWidth="2"/>)}
      </>}
      {index === 5 && <>
        {[0,1,2,3].map(n=><rect key={n} x={112+n*33} y={137+(n%2)*36} width="46" height="46" rx="5" fill={a} stroke="#805149" strokeWidth="3" transform={`rotate(${n*16-15} 180 180)`}/>)}
        {[0,1,2,3,4].map(n=><path key={n} d={`M${124+n*23} ${204+(n%2)*14} l14 -22 17 20 -15 10Z`} fill={b} stroke="#fff1d2" strokeWidth="2"/>)}
        {Array.from({length:14},(_,n)=><circle key={n} cx={180+Math.cos(n*2.4)*Math.sqrt(n/14)*85} cy={174+Math.sin(n*2.4)*Math.sqrt(n/14)*75} r={4+n%3} fill={c} stroke="#873849" strokeWidth="1"/>)}
        <path d="M98 174 Q131 109 211 122 T259 224" fill="none" stroke="#c49039" strokeWidth="5" opacity=".8"/>
      </>}
      {index !== 2 && index !== 3 && index !== 5 && Array.from({length:12},(_,n)=><ellipse key={n} cx={180+Math.cos(n*2.4)*71} cy={180+Math.sin(n*2.4)*69} rx="3" ry="5" fill={c} transform={`rotate(${n*33} 180 180)`}/>)}
    </g>
  </svg>;
}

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
  return <main className={styles.root} data-nav-dark>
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
          <div className={styles.visual} style={{"--plate-glow": palettes[index][0]} as React.CSSProperties}>
            <span className={styles.plateIndex} aria-hidden>{nr}</span>
            <motion.div key={index} initial={reduced ? false : {opacity:0, scale:.92, rotate:-4}}
              animate={{opacity:1,scale:1,rotate:0}} transition={{duration:reduced?0:.65,ease:[.16,1,.3,1]}}>
              <PlateArt index={index}/>
            </motion.div>
            <p className={styles.caption}>{text(menuCopy.illustration)}</p>
          </div>
          <motion.div key={index} className={styles.details} initial={reduced?false:{opacity:0,y:14}}
            animate={{opacity:1,y:0}} transition={{duration:reduced?0:.45}}>
            <p className={styles.eyebrow}>{text(menuCopy.course)} {nr} / 06 · {text(c.chapter)}</p>
            <h2 className={styles.courseTitle} aria-live="polite">{text(c.title)}</h2>
            <p className={styles.subtitle}>{text(c.subtitle)}</p>
            <p className={styles.story}>{text(c.story)}</p>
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
      <p className={styles.note}>{text(menuCopy.sample)}</p>
      <section className={styles.closing}>
        <p className={styles.eyebrow}>TOORN at table · Costa del Sol</p>
        <h2>{text(menuCopy.ctaTitle)}</h2>
        <p>{text(menuCopy.ctaBody)}</p>
        <Link className={styles.cta} href={localizedHref("/#contact",locale)}>{text(menuCopy.cta)} <span aria-hidden>↗</span></Link>
      </section>
    </div>
  </main>
}
