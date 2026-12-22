import Image from "next/image";
import styles from "./showcase.module.css";

export type Art = "till" | "website" | "nexus";

export default function ProjectArt({ art }: { art: Art }) {
  return (
    <span aria-hidden="true" className={styles.cover}>
      {art === "website" ? (
        <span className={styles.screens}>
          <Image alt="" width={1360} height={900} sizes="(max-width: 800px) 76vw, 35vw" src="/agency/website.webp" />
          <Image alt="" width={390} height={844} sizes="(max-width: 800px) 23vw, 12vw" src="/agency/phone.webp" />
        </span>
      ) : (
        <Image
          alt=""
          fill
          sizes="(max-width: 800px) 90vw, (max-width: 1440px) 45vw, 640px"
          src={`/agency/${art}.webp`}
        />
      )}
    </span>
  );
}
