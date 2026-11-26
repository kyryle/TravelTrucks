import Image from "next/image";
import css from "./Header.module.css";
import Link from "next/link";

export default function Header() {
  return (
    <header className={css.container}>
      <div className={css.wrapper}>
        <Link href="/">
          <Image
            src="/Logo.svg"
            alt="TravelTrucks"
            width={136}
            height={16}
            priority
          ></Image>
        </Link>
        <div className={css.nav}>
        <nav>
          <ul className={css.ul}>
            <li className={css.currentPage}>
              <Link href="/">Home</Link>
            </li>
            <li className={css.notCurrentPage}>
              <Link href="/catalog">Catalog</Link>
            </li>
          </ul>
          </nav>
          </div>
      </div>
    </header>
  );
}
