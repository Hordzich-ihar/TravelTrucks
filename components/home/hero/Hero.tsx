import Image from "next/image";
import { Button } from "@/components/ui/button/Button";
import css from "./Hero.module.css";

const heroImage = "/Picture.png";

export function Hero() {
  return (
    <section className={css.hero}>
      <Image
        className={css.image}
        src={heroImage}
        alt=""
        fill
        priority
        sizes="1440px"
        aria-hidden="true"
      />
      <div className={css.content}>
        <h1>Campers of your dreams</h1>
        <p>You can find everything you want in our catalog</p>
        <Button href="/catalog">
          View Now
        </Button>
      </div>
    </section>
  );
}
