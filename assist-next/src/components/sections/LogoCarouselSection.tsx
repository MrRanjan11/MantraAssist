"use client";

import Image from "next/image";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import type { CarouselLogo } from "@/data/home";
import styles from "./LogoCarouselSection.module.css";

interface LogoCarouselSectionProps {
  heading: string;
  headingItalic: string;
  logos: CarouselLogo[];
  ariaLabel?: string;
}

export function LogoCarouselSection({
  heading,
  headingItalic,
  logos,
  ariaLabel = "Image Carousel",
}: LogoCarouselSectionProps) {
  return (
    <section className={styles.bannerSection}>
      <div className={styles.bannerInner}>
        <h2 className={styles.heading}>
          {heading}{" "}
          <span className={styles.headingItalic}>{headingItalic}</span>
        </h2>

        <div
          className={`${styles.carouselWrap} swiper-marquee`}
          role="region"
          aria-roledescription="carousel"
          aria-label={ariaLabel}
        >
          <Swiper
            modules={[Autoplay]}
            loop
            speed={4000}
            autoplay={{
              delay: 0,
              disableOnInteraction: false,
            }}
            allowTouchMove
            slidesPerView={2}
            spaceBetween={30}
            breakpoints={{
              768: {
                slidesPerView: 3,
                spaceBetween: 50,
              },
              1025: {
                slidesPerView: 7,
                spaceBetween: 70,
              },
            }}
          >
            {logos.map((logo) => (
              <SwiperSlide key={logo.src}>
                <figure className={styles.slideInner}>
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    width={logo.width}
                    height={logo.height}
                    className={styles.logoImage}
                  />
                </figure>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
