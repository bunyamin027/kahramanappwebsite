import type { ReactNode } from "react";
import { Archivo } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import s from "./teknopark-proje.module.css";

const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  display: "swap",
  variable: "--font-archivo",
});

export default function TeknoparkProjeDuzeni({ children }: { children: ReactNode }) {
  return (
    <div lang="tr" className={`${archivo.variable} ${s.sayfa}`}>
      <header className={s.ustSerit}>
        <Link href="/teknopark-proje" className={s.marka}>
          <Image src="/teknopark-proje/simge.png" alt="" width={40} height={40} />
          Teknopark Proje
        </Link>
        <Link href="/teknopark-proje/destek">Destek</Link>
      </header>
      {children}
      <footer className={s.altlik}>
        <p>Teknopark Proje, Kahramanapp tarafından geliştirilir.</p>
        <nav aria-label="Teknopark Proje bağlantıları">
          <Link href="/teknopark-proje">Uygulama</Link>
          <Link href="/teknopark-proje/destek">Destek</Link>
          <Link href="/hesap-silme">Hesap silme</Link>
          <Link href="/privacy">Gizlilik politikası</Link>
        </nav>
        <p>
          Bağımsız bir uygulamadır. Herhangi bir teknoparkın veya kamu kurumunun resmî uygulaması
          değildir.
        </p>
      </footer>
    </div>
  );
}
