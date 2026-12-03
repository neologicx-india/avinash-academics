"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Play, ArrowUpRight, X } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Keyboard, A11y } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { testimonials } from "@/lib/content";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export function TestimonialsSlider() {
  const swiperRef = useRef<SwiperType | null>(null);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);
  const [playingId, setPlayingId] = useState<string | null>(null);

  const showNav = !(isBeginning && isEnd);

  return (
    <div className="relative w-full">
      {/* Slider Header Bar (arrows appear whenever viewport has scrollable slides) */}
      {showNav && (
        <div className="flex items-center justify-end gap-2 mb-4">
          <button
            type="button"
            onClick={() => swiperRef.current?.slidePrev()}
            disabled={isBeginning}
            aria-label="Previous testimonial"
            className={`p-2 rounded-full border border-[var(--line)] bg-[var(--paper)] transition-all cursor-pointer ${
              !isBeginning
                ? "hover:border-[var(--rust)] hover:bg-[var(--paper-deep)] text-[var(--ink)]"
                : "opacity-35 cursor-not-allowed text-[var(--muted)]"
            }`}
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            onClick={() => swiperRef.current?.slideNext()}
            disabled={isEnd}
            aria-label="Next testimonial"
            className={`p-2 rounded-full border border-[var(--line)] bg-[var(--paper)] transition-all cursor-pointer ${
              !isEnd
                ? "hover:border-[var(--rust)] hover:bg-[var(--paper-deep)] text-[var(--ink)]"
                : "opacity-35 cursor-not-allowed text-[var(--muted)]"
            }`}
          >
            <ChevronRight size={16} />
          </button>
        </div>
      )}

      {/* Swiper Slider */}
      <div className="testimonials-swiper-wrapper overflow-hidden w-full">
        <Swiper
          modules={[Navigation, Pagination, Keyboard, A11y]}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
            setIsBeginning(swiper.isBeginning);
            setIsEnd(swiper.isEnd);
          }}
          onUpdate={(swiper) => {
            setIsBeginning(swiper.isBeginning);
            setIsEnd(swiper.isEnd);
          }}
          onSlidesLengthChange={(swiper) => {
            setIsBeginning(swiper.isBeginning);
            setIsEnd(swiper.isEnd);
          }}
          onBreakpoint={(swiper) => {
            setIsBeginning(swiper.isBeginning);
            setIsEnd(swiper.isEnd);
          }}
          onResize={(swiper) => {
            setIsBeginning(swiper.isBeginning);
            setIsEnd(swiper.isEnd);
          }}
          onSlideChange={(swiper) => {
            setIsBeginning(swiper.isBeginning);
            setIsEnd(swiper.isEnd);
            setPlayingId(null);
          }}
          grabCursor={true}
          keyboard={{ enabled: true }}
          pagination={{
            clickable: true,
            el: ".testimonials-swiper-pagination",
          }}
          spaceBetween={20}
          slidesPerView={1.15}
          breakpoints={{
            540: {
              slidesPerView: 1.8,
              spaceBetween: 20,
            },
            768: {
              slidesPerView: 2.3,
              spaceBetween: 22,
            },
            1024: {
              slidesPerView: 3.2,
              spaceBetween: 24,
            },
            1280: {
              slidesPerView: 4,
              spaceBetween: 24,
            },
          }}
          className="pb-2 overflow-hidden"
        >
          {testimonials.map((item, idx) => {
            const isPlaying = playingId === item.id;

            return (
              <SwiperSlide key={item.id} className="!h-auto">
                <article className="w-full h-full border border-[var(--line)] bg-[var(--paper)] p-3 flex flex-col justify-between transition-all duration-300 hover:shadow-md hover:border-[var(--rust)]/60 select-none">
                  {/* Video Container (Clean 3:4 Portrait Frame) */}
                  <div className="relative w-full aspect-[3/4] bg-[var(--ink)] overflow-hidden mb-3.5 border border-[var(--line)]">
                    {isPlaying ? (
                      <>
                        <iframe
                          src={`https://www.youtube.com/embed/${item.id}?autoplay=1&rel=0`}
                          title={`${item.name} — ${item.credential}`}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          allowFullScreen
                          className="absolute inset-0 w-full h-full border-0"
                        />
                        <button
                          type="button"
                          onClick={() => setPlayingId(null)}
                          aria-label="Close video player"
                          className="absolute top-2.5 right-2.5 z-20 p-1.5 rounded-full bg-black/80 text-white hover:bg-[var(--rust)] transition-colors cursor-pointer"
                          title="Close video"
                        >
                          <X size={14} />
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setPlayingId(item.id)}
                        className="group/play absolute inset-0 w-full h-full block text-left cursor-pointer"
                        aria-label={`Play video testimonial by ${item.name}`}
                      >
                        <img
                          src={`https://i.ytimg.com/vi/${item.id}/hq2.jpg`}
                          alt={`${item.name} — ${item.credential}`}
                          className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 group-hover/play:scale-105"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent transition-opacity duration-300 group-hover/play:opacity-90" />

                        {/* Subtle index marker */}
                        <span className="absolute top-2.5 left-2.5 px-2 py-0.5 bg-black/60 backdrop-blur-xs text-[10px] font-mono tracking-widest text-white/90">
                          {String(idx + 1).padStart(2, "0")}
                        </span>

                        {/* Clean Play Button */}
                        <span className="absolute inset-0 flex items-center justify-center">
                          <span className="w-13 h-13 rounded-full bg-[var(--paper)]/95 text-[var(--ink)] flex items-center justify-center shadow-lg ring-4 ring-white/25 transition-all duration-300 group-hover/play:scale-110 group-hover/play:bg-[var(--rust)] group-hover/play:text-white">
                            <Play size={20} className="ml-0.5 fill-current" />
                          </span>
                        </span>
                      </button>
                    )}
                  </div>

                  {/* Card Details & Actions */}
                  <div className="flex flex-col flex-1 justify-between px-1 pb-1">
                    <div className="mb-3">
                      <h3 className="font-serif text-lg font-medium tracking-tight text-[var(--ink)] leading-snug">
                        {item.name}
                      </h3>
                      <p className="text-[11px] font-mono uppercase tracking-wider text-[var(--muted)] mt-1 leading-relaxed line-clamp-2">
                        {item.credential}
                      </p>
                    </div>

                    <div className="pt-2.5 border-t border-[var(--line)] flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => setPlayingId(isPlaying ? null : item.id)}
                        className="text-[11px] font-mono uppercase tracking-wider font-semibold text-[var(--rust)] hover:text-[var(--ink)] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Play size={11} className="fill-current" />
                        {isPlaying ? "Stop Video" : "Play Video"}
                      </button>

                      <a
                        href={item.youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 border border-[var(--line)] bg-[var(--paper-deep)] text-[var(--ink)] hover:border-[var(--rust)] hover:text-[var(--rust)] transition-colors"
                        title={`Watch ${item.name}'s testimonial on YouTube`}
                      >
                        YouTube <ArrowUpRight size={12} />
                      </a>
                    </div>
                  </div>
                </article>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>

      {/* Pagination Bullets */}
      <div
        className={`testimonials-swiper-pagination items-center justify-center gap-2 mt-4 ${
          showNav ? "flex" : "hidden"
        }`}
      />
    </div>
  );
}
