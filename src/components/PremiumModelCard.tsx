import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface PremiumPriceOption {
  label: string;
  price: string;
}

interface PremiumModelCardProps {
  name: string;
  images: string[];
  prices: PremiumPriceOption[];
  animationDelay?: string;
  onImageClick: (src: string, alt: string) => void;
}

const PremiumModelCard = ({
  name,
  images,
  prices,
  animationDelay,
  onImageClick,
}: PremiumModelCardProps) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const hoverInterval = useRef<ReturnType<typeof setInterval> | null>(null);

  const currentSrc = images[activeIndex] ?? images[0] ?? '';

  const stopHoverCarousel = () => {
    if (hoverInterval.current) clearInterval(hoverInterval.current);
    hoverInterval.current = null;
    setActiveIndex(0);
  };

  const startHoverCarousel = () => {
    if (images.length <= 1 || hoverInterval.current) return;
    hoverInterval.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length);
    }, 1200);
  };

  useEffect(() => () => {
    if (hoverInterval.current) clearInterval(hoverInterval.current);
  }, []);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev + 1) % images.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || images.length <= 1) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - endX;
    if (Math.abs(delta) > 40) {
      setActiveIndex((prev) =>
        delta > 0 ? (prev + 1) % images.length : (prev - 1 + images.length) % images.length,
      );
    }
    touchStartX.current = null;
  };

  return (
    <div
      className="group rounded-2xl overflow-hidden fade-in cursor-pointer bg-background shadow-lg hover:shadow-xl transition-shadow"
      style={animationDelay ? { animationDelay } : undefined}
      onClick={() => onImageClick(currentSrc, `${name} (${activeIndex + 1}/${images.length})`)}
      onMouseEnter={startHoverCarousel}
      onMouseLeave={stopHoverCarousel}
    >
      <div
        className="relative aspect-square overflow-hidden"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <img
          src={currentSrc}
          alt={`${name} - ${activeIndex + 1}`}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label={`Previous photo of ${name}`}
              className="absolute left-3 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-background/85 text-foreground shadow-md hover:bg-background transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label={`Next photo of ${name}`}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-background/85 text-foreground shadow-md hover:bg-background transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-premium/70 backdrop-blur-sm">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveIndex(idx);
                  }}
                  aria-label={`Photo ${idx + 1} of ${name}`}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === activeIndex ? 'w-4 bg-premium-gold' : 'w-1.5 bg-premium-foreground/50 hover:bg-premium-foreground/80'
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      <div className="p-6">
        <h3 className="text-xl font-semibold mb-3">{name}</h3>
        <div className="space-y-2">
          {prices.map((item) => (
            <div key={item.label} className="flex justify-between items-center text-muted-foreground">
              <span>{item.label}</span>
              <span className="text-primary font-semibold">{item.price}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PremiumModelCard;