import { useLanguage } from '@/contexts/LanguageContext';
import { useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useState, useEffect } from 'react';
import { Crown, Mail, Phone } from 'lucide-react';
import ImageModal from '@/components/ImageModal';
import { ContactForm } from '@/components/ContactForm';
import PremiumModelCard from '@/components/PremiumModelCard';
import contactBg from '@/assets/contact-bg.jpg';

// Import all model images
import modelRetroCustom from '@/assets/model-retro-custom.jpg';
import modelUnionCustom from '@/assets/model-union-custom.jpg';
import modelHomeCustom from '@/assets/model-home-custom.jpg';
import modelNumbers from '@/assets/model-numbers.jpg';
import modelRetrotech from '@/assets/model-retrotech.jpg';
import modelRoman from '@/assets/model-roman.jpg';
import modelMinimalist from '@/assets/model-minimalist.jpg';
import modelCoffe from '@/assets/model-coffe.jpg';
import modelCreative from '@/assets/model-creative.jpg';
import modelMusic from '@/assets/model-music.jpg';
import modelOglinda from '@/assets/model-oglinda.jpg';
import modelHomeclock from '@/assets/model-homeclock.jpg';
import modelHomesweet from '@/assets/model-homesweet.jpg';

// Import corporate images
import corporate1 from '@/assets/corporate-5.jpg';
import corporate2 from '@/assets/corporate-6.jpg';
import corporate3 from '@/assets/corporate-7.jpg';
import corporate4 from '@/assets/corporate-4.jpg';

// Import kids clock images
import kidsChampion from '@/assets/kids-champion.jpg';
import kidsHero from '@/assets/kids-hero.jpg';
import kidsCosmos from '@/assets/kids-cosmos.jpg';
import kidsForest from '@/assets/kids-forest.jpg';
import kidsDream from '@/assets/kids-dream.jpg';
import kidsUnicorn from '@/assets/kids-unicorn.jpg';
import kidsSweet from '@/assets/kids-sweet.jpg';

// Import premium clock images (CDN assets)
import premiumRoyal1 from '@/assets/premium-royal-yin-yang-v2-1.jpg.asset.json';
import premiumRoyal2 from '@/assets/premium-royal-yin-yang-v2-2.jpg.asset.json';
import premiumRoyal3 from '@/assets/premium-royal-yin-yang-v2-3.jpg.asset.json';
import premiumLoft1 from '@/assets/premium-loft-1.jpg.asset.json';
import premiumLoft2 from '@/assets/premium-loft-2.jpg.asset.json';
import premiumSolis1 from '@/assets/premium-royal-solis-1.jpg.asset.json';
import premiumSolis2 from '@/assets/premium-royal-solis-2.png.asset.json';
import premiumMeridian1 from '@/assets/premium-royal-meridian-1.jpg.asset.json';
import premiumMeridian2 from '@/assets/premium-royal-meridian-2.png.asset.json';
import premiumGoldenEclipse1 from '@/assets/premium-golden-eclipse-1.jpg.asset.json';
import premiumGoldenEclipse2 from '@/assets/premium-golden-eclipse-3.png.asset.json';

const Models = () => {
  const { t } = useLanguage();
  const location = useLocation();
  const [modalIndex, setModalIndex] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<'models' | 'corporate' | 'kids' | 'premium'>(() => {
    const params = new URLSearchParams(window.location.search);
    const tab = params.get('tab');
    return tab === 'kids' || tab === 'corporate' || tab === 'models' || tab === 'premium' ? tab : 'models';
  });

  // Scroll to top when page loads
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Sync tab with ?tab= query param when navigating while already on the page
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const tab = params.get('tab');
    if (tab === 'kids') setActiveTab('kids');
    else if (tab === 'corporate') setActiveTab('corporate');
    else if (tab === 'premium') setActiveTab('premium');
    else setActiveTab('models');
    window.scrollTo(0, 0);
  }, [location.search]);

  const models = [
    { id: 1, name: 'Model Retro', image: modelRetroCustom, price80: 898, price100: 998 },
    { id: 2, name: 'Model Union', image: modelUnionCustom, price80: 898, price100: 998 },
    { id: 3, name: 'Model Retro Home', image: modelHomeCustom, price80: 898, price100: 998 },
    { id: 4, name: 'Model Numbers', image: modelNumbers, price80: 898, price100: 998 },
    { id: 5, name: 'Model RetroTech', image: modelRetrotech, price80: 898, price100: 998 },
    { id: 6, name: 'Model Roman', image: modelRoman, price80: 1100, price100: 1200 },
    { id: 7, name: 'Model Minimalist', image: modelMinimalist, price80: 898, price100: 998 },
    { id: 8, name: 'Model Coffe', image: modelCoffe, price80: 898, price100: 998 },
    { id: 9, name: 'Model Creative', image: modelCreative, price80: 898, price100: 998 },
    { id: 10, name: 'Model Music', image: modelMusic, price80: 1100, price100: 1200 },
    { id: 11, name: 'Ceas pe Oglindă', image: modelOglinda, price60: 1949 },
    { id: 12, name: 'Home + Ceas', image: modelHomeclock, width150: 1850 },
    { id: 13, name: 'Home Sweet Home', image: modelHomesweet, length200: 2500 },
  ];

  const kidsModels = [
    { id: 1, name: 'Model Champion', image: kidsChampion, price40: 899 },
    { id: 2, name: 'Model Hero', image: kidsHero, price40: 899 },
    { id: 3, name: 'Model Cosmos', image: kidsCosmos, price40: 899 },
    { id: 4, name: 'Model Forest', image: kidsForest, price40: 899 },
    { id: 5, name: 'Model Dream', image: kidsDream, price40: 899 },
    { id: 6, name: 'Model Unicorn', image: kidsUnicorn, price40: 899 },
    { id: 7, name: 'Model Sweet', image: kidsSweet, price40: 899 },
  ];

  const corporateModels = [
    { id: 1, name: 'Auto Garage', image: corporate1 },
    { id: 2, name: 'Dental Centre', image: corporate2 },
    { id: 3, name: 'Instituție Privată', image: corporate3 },
    { id: 4, name: 'Stomatology', image: corporate4 },
  ];

  const premiumModels = [
    {
      id: 1,
      name: 'Model Royal Yin & Yang',
      images: [premiumRoyal1.url, premiumRoyal2.url, premiumRoyal3.url],
      prices: [
        { label: 'Ø 50 cm', price: '5500 lei' },
        { label: 'Ø 1 m', price: '9500 lei' },
      ],
    },
    {
      id: 2,
      name: 'Model Loft',
      images: [premiumLoft1.url, premiumLoft2.url],
      prices: [
        { label: 'Ø 50 cm', price: '15 000 lei' },
        { label: 'Ø 1 m', price: '20 000 lei' },
      ],
    },
    {
      id: 3,
      name: 'Model Royal Solis',
      images: [premiumSolis1.url, premiumSolis2.url],
      prices: [{ label: 'Ø 1 m', price: '35 000 lei' }],
    },
    {
      id: 4,
      name: 'Model Royal Meridian',
      images: [premiumMeridian1.url, premiumMeridian2.url],
      prices: [{ label: 'Ø 1 m', price: '35 000 lei' }],
    },
    {
      id: 5,
      name: 'Model Golden Eclipse',
      images: [premiumGoldenEclipse1.url, premiumGoldenEclipse2.url],
      prices: [{ label: 'Ø 1 m', price: '35 000 lei' }],
    },
  ];

  const collections = {
    models: models.map((model) => ({ src: model.image, alt: model.name })),
    corporate: corporateModels.map((model) => ({ src: model.image, alt: model.name })),
    kids: kidsModels.map((model) => ({ src: model.image, alt: model.name })),
    premium: premiumModels.flatMap((model) =>
      model.images.map((src, index) => ({
        src,
        alt: `${model.name} (${index + 1}/${model.images.length})`,
      })),
    ),
  };
  const activeGallery = collections[activeTab];
  const modalImage = modalIndex === null ? null : activeGallery[modalIndex] ?? null;

  const openModal = (image: string, name: string) => {
    const imageIndex = activeGallery.findIndex((item) => item.src === image && item.alt === name);
    setModalIndex(imageIndex >= 0 ? imageIndex : 0);
  };

  const closeModal = () => {
    setModalIndex(null);
  };

  const showPreviousImage = () => {
    setModalIndex((current) =>
      current === null ? null : (current - 1 + activeGallery.length) % activeGallery.length,
    );
  };

  const showNextImage = () => {
    setModalIndex((current) =>
      current === null ? null : (current + 1) % activeGallery.length,
    );
  };

  const ContactSection = () => (
    <section id="contact" className="py-20 bg-background mt-12">
      <div className="container mx-auto px-4">
        <div 
          className="max-w-5xl mx-auto py-16 rounded-2xl shadow-lg border border-border/50 relative overflow-hidden"
        >
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${contactBg})` }}
          >
            <div className="absolute inset-0 backdrop-blur-sm bg-background/85"></div>
          </div>
          <div className="relative z-10">
            <h2 className="text-4xl font-bold text-center mb-3 fade-in">
              {t('contactCtaTitle')}
            </h2>
            <p className="text-center text-lg text-muted-foreground mb-12 fade-in">
              {t('modelsContactTitle')}
            </p>
            
            <div className="grid md:grid-cols-2 gap-12 items-start px-8">
              {/* Contact Info */}
              <div className="space-y-8 fade-in">
                <div>
                  <h3 className="text-xl font-semibold mb-6">{t('getInTouch')}</h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 group">
                      <Mail className="w-5 h-5 text-primary transition-transform group-hover:scale-110" />
                      <a href="mailto:twelve.ceasuri.perete@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">
                        twelve.ceasuri.perete@gmail.com
                      </a>
                    </div>
                    <div className="flex items-center gap-3 group">
                      <Phone className="w-5 h-5 text-primary transition-transform group-hover:scale-110" />
                      <a href="tel:+373605920006" className="text-muted-foreground hover:text-primary transition-colors">
                        +373 605 92 006
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );

  return (
    <div id="models-collection" className="min-h-screen pt-24 pb-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 fade-in">
          <h1 className="text-5xl font-bold mb-4">{t('modelsPageTitle')}</h1>
          <p className="text-xl text-muted-foreground mb-4">{t('modelsPageSubtitle')}</p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-12 fade-in">
          <Button
            variant={activeTab === 'models' ? 'default' : 'outline'}
            onClick={() => setActiveTab('models')}
            className="rounded-full px-8"
          >
            {t('decorativeClocks') || 'Ceasuri Decorative'}
          </Button>
          <Button
            variant={activeTab === 'corporate' ? 'default' : 'outline'}
            onClick={() => setActiveTab('corporate')}
            className="rounded-full px-8"
          >
            {t('corporateClocks') || 'Ceasuri Corporate'}
          </Button>
          <Button
            variant={activeTab === 'kids' ? 'default' : 'outline'}
            onClick={() => setActiveTab('kids')}
            className="rounded-full px-8"
          >
            {t('kidsClocks') || 'Ceasuri pentru copii'}
          </Button>
          <button
            type="button"
            onClick={() => setActiveTab('premium')}
            className={`inline-flex items-center justify-center gap-2 rounded-full h-10 px-6 text-sm font-semibold transition-all cursor-pointer border ${
              activeTab === 'premium'
                ? 'bg-premium text-premium-foreground border-premium-gold shadow-md ring-2 ring-premium-gold/30'
                : 'bg-premium-surface text-premium border-premium-border hover:bg-premium hover:text-premium-foreground shadow-sm'
            }`}
          >
            <Crown className="premium-crown-animated w-4 h-4 text-premium-gold shrink-0" aria-hidden="true" />
            <span>{t('premiumClocks') || 'Colecția Premium'}</span>
            <span className="rounded-full bg-premium-gold text-premium-gold-foreground text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 leading-none">
              {t('premiumBadge') || 'PREMIUM'}
            </span>
          </button>
        </div>

        {/* Models Tab */}
        {activeTab === 'models' && (
          <>
            <div className="text-center mb-8 fade-in">
              <p className="text-sm md:text-base text-muted-foreground px-4 max-w-3xl mx-auto">
                {t('modelsDisclaimer') || 'Inscripțiile din imagini sunt cu scop de prezentare. Prețul include doar ceasul standard, fără inscripții. Putem personaliza orice model în funcție de preferințe - contactați-ne în privat.'}
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {models.map((model, idx) => (
                <div
                  key={model.id}
                  className="group rounded-2xl overflow-hidden fade-in cursor-pointer bg-background shadow-lg hover:shadow-xl transition-shadow"
                  style={{ animationDelay: `${idx * 0.1}s` }}
                  onClick={() => openModal(model.image, model.name)}
                >
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={model.image}
                      alt={model.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-3">{model.name}</h3>
                    <div className="space-y-2">
                      {model.price80 && (
                        <>
                          <div className="flex justify-between items-center text-muted-foreground">
                            <span>Ø 80 cm</span>
                            <span className="text-primary font-semibold">{model.price80} lei</span>
                          </div>
                          <div className="flex justify-between items-center text-muted-foreground">
                            <span>Ø 1 m</span>
                            <span className="text-primary font-semibold">{model.price100} lei</span>
                          </div>
                        </>
                      )}
                      {model.price60 && (
                        <div className="flex justify-between items-center text-muted-foreground">
                          <span>Ø 60 cm</span>
                          <span className="text-primary font-semibold">{model.price60} lei</span>
                        </div>
                      )}
                      {model.width150 && (
                        <div className="flex justify-between items-center text-muted-foreground">
                          <span>{t('sizeWidth150') || 'lățime 1.50 m'}</span>
                          <span className="text-primary font-semibold">{model.width150} lei</span>
                        </div>
                      )}
                      {model.length200 && (
                        <div className="flex justify-between items-center text-muted-foreground">
                          <span>{t('sizeLength200') || 'lungime 2 m'}</span>
                          <span className="text-primary font-semibold">{model.length200} lei</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <ContactSection />
          </>
        )}

        {/* Corporate Tab */}
        {activeTab === 'corporate' && (
          <>
            <div className="text-center mb-12 fade-in max-w-3xl mx-auto">
              <h2 className="text-4xl font-bold mb-4">{t('corporateTitle') || 'Ceasuri personalizate pentru companii'}</h2>
              <p className="text-xl text-muted-foreground">{t('corporateSubtitle') || 'Logo-ul companiei tale, integrat într-un ceas unic, premium și realizat manual.'}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {corporateModels.map((model, idx) => (
                <div
                  key={model.id}
                  className="group rounded-2xl overflow-hidden fade-in cursor-pointer bg-background shadow-lg hover:shadow-xl transition-shadow"
                  style={{ animationDelay: `${idx * 0.1}s` }}
                  onClick={() => openModal(model.image, model.name)}
                >
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={model.image}
                      alt={model.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-center">{model.name}</h3>
                  </div>
                </div>
              ))}
            </div>
            <ContactSection />
          </>
        )}

        {/* Kids Tab */}
        {activeTab === 'kids' && (
          <>
            <div className="text-center mb-12 fade-in max-w-3xl mx-auto">
              <h2 className="text-4xl font-bold mb-4">{t('kidsSectionTitle') || 'Ceasuri pentru copii'}</h2>
              <p className="text-xl text-muted-foreground">{t('kidsSectionSubtitle') || 'Transformă camera copilului tău într-un spațiu plin de magie cu un ceas de perete din lemn natur, imprimat vibrant și creat pe gustul lui! Fiecare model se poate personaliza gratuit cu numele micuțului sau cu mesajul tău de suflet, fiind cadoul ideal care îmbină educația cu un decor de poveste.'}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {kidsModels.map((model, idx) => (
                <div
                  key={model.id}
                  className="group rounded-2xl overflow-hidden fade-in cursor-pointer bg-background shadow-lg hover:shadow-xl transition-shadow"
                  style={{ animationDelay: `${idx * 0.1}s` }}
                  onClick={() => openModal(model.image, model.name)}
                >
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={model.image}
                      alt={model.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-3">{model.name}</h3>
                    <div className="space-y-2">
                      {model.price40 && (
                        <div className="flex justify-between items-center text-muted-foreground">
                          <span>Ø 40 cm</span>
                          <span className="text-primary font-semibold">{model.price40} lei</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <ContactSection />
          </>
        )}

        {/* Premium Tab */}
        {activeTab === 'premium' && (
          <>
            <div className="text-center mb-12 fade-in max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-premium text-premium-gold border border-premium-border/60 px-3.5 py-1 text-xs font-bold tracking-widest uppercase mb-4">
                <Crown className="w-3.5 h-3.5" />
                <span>{t('premiumBadge') || 'PREMIUM'}</span>
              </div>
              <h2 className="text-4xl font-bold mb-4">{t('premiumSectionTitle') || 'Colecția Premium'}</h2>
              <p className="text-xl text-muted-foreground">
                {t('premiumSectionSubtitle') || 'Piese de artă create din placaj masiv de lemn și sticlă, cu iluminare LED ambientală integrată pentru o atmosferă caldă și sofisticată. Fiecare ceas include personalizarea gratuită cu numele familiei sau logo-ul dorit, transformând timpul într-un detaliu cu semnificație.'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {premiumModels.map((model, idx) => (
                <PremiumModelCard
                  key={model.id}
                  name={model.name}
                  images={model.images}
                  prices={model.prices}
                  animationDelay={`${idx * 0.1}s`}
                  onImageClick={openModal}
                />
              ))}
            </div>
            <ContactSection />
          </>
        )}
      </div>

      <ImageModal
        isOpen={modalImage !== null}
        imageSrc={modalImage?.src || ''}
        imageAlt={modalImage?.alt || ''}
        onClose={closeModal}
        onPrevious={activeGallery.length > 1 ? showPreviousImage : undefined}
        onNext={activeGallery.length > 1 ? showNextImage : undefined}
      />
    </div>
  );
};

export default Models;
