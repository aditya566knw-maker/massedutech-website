import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import { Quote } from 'lucide-react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { TESTIMONIALS } from '@/data/home';
import 'swiper/css';
import 'swiper/css/pagination';
import styles from './Testimonials.module.scss';

export function Testimonials() {
  return (
    <section className={`section ${styles.wrap}`}>
      <div className="container">
        <SectionHeader
          eyebrow="Testimonials"
          title="What education leaders are saying."
        />
        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={24}
          slidesPerView={1}
          pagination={{ clickable: true }}
          autoplay={{ delay: 6000, disableOnInteraction: false }}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className={styles.swiper}
        >
          {TESTIMONIALS.map((t, i) => (
            <SwiperSlide key={i}>
              <blockquote className={styles.card}>
                <Quote className={styles.mark} size={24} />
                <p>{t.quote}</p>
                <footer>
                  <strong>{t.author}</strong>
                  <span>{t.role} · {t.institution}</span>
                </footer>
              </blockquote>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
