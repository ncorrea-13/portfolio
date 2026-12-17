"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useLocale } from "./LocaleProvider";
import { CvLink } from "./CvLink";
import { LinkButton } from "./LinkButton";
import { T } from "./T";
import styles from "./Hero.module.css";
import common from "./common.module.css";

const container = (reduce: boolean) => ({
  hidden: {},
  show: {
    transition: reduce ? {} : { staggerChildren: 0.12, delayChildren: 0.05 },
  },
});

// The static export renders "hidden" into the HTML, so with reduced motion it still has to
// animate to "show" (instantly) or the hero stays at opacity 0.
const item = (reduce: boolean) => ({
  hidden: { opacity: 0, y: reduce ? 0 : 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: reduce ? 0 : 0.5, ease: "easeOut" as const },
  },
});

export function Hero() {
  const reduce = !!useReducedMotion();
  const { locale } = useLocale();

  return (
    <motion.div
      variants={container(reduce)}
      initial="hidden"
      animate="show"
      className={styles.hero}
    >
      <motion.div variants={item(reduce)} className={styles.copy}>
        <p className={styles.kicker}>Mendoza, Argentina</p>
        <h1 className={styles.title}>Nicolás Correa</h1>
        <p className={styles.subtitle}>
          {locale === "en"
            ? "Information Systems Engineer · Backend & Infrastructure"
            : "Ingeniero en Sistemas · Backend e infraestructura"}
        </p>
        <p className={styles.intro}>
          <T
            es="Desarrollo servicios e integraciones, y automatizo infraestructura con contenedores, CI/CD y backups. Me interesa construir herramientas que faciliten el trabajo de otros equipos."
            en="I develop services and integrations, and automate infrastructure with containers, CI/CD, and backups. I am interested in building tools that help other teams work."
          />
        </p>
        <div className={styles.actions}>
          <LinkButton href="/proyectos" primary>
            <T es="Ver proyectos" en="See projects" />
          </LinkButton>
          <CvLink>
            <T es="Descargar CV" en="Download resume" />
          </CvLink>
        </div>
      </motion.div>
      <motion.div variants={item(reduce)} className={styles.photo}>
        <Image
          src="/foto.jpg"
          alt="Nicolás Correa"
          width={160}
          height={160}
          priority
          className={common.avatar}
        />
      </motion.div>
    </motion.div>
  );
}
