import Image from "next/image";
import css from "./page.module.css";
import Link from "next/link";

export default function Home() {
  return (
    <section className={css.container}>
      <Image
        src="/homeBackground.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className={css.backgroundImage}
      ></Image>
      <div className={css.wrapper}>
        <div className={css.innerWrapper}>
            <h1 className={css.h1}>Campers of your dreams</h1>
            <h3 className={css.h3}>You can find everything you want in our catalog</h3>
          </div>
      <Link className={css.button} href="/catalog">View Now</Link>
      </div>
      </section>
  );
}
