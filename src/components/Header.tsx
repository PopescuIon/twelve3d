import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Crown, Menu } from 'lucide-react';
import { useState } from 'react';
import logo from '@/assets/logo.png';
import PromoBanner from '@/components/PromoBanner';

const Header = () => {
  const { language, setLanguage, t } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [bannerHeight, setBannerHeight] = useState(0);

  const isActive = (path: string) => location.pathname === path;
  const isPremiumActive = location.pathname === '/models' && location.search.includes('tab=premium');
  const handlePremiumClick = () => {
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSectionClick = (sectionId: string) => {
    setIsOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const handleHomeClick = () => {
    setIsOpen(false);
    if (location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('/');
    }
  };

  const handlePageNavigation = (path: string) => {
    setIsOpen(false);
    navigate(path);
    // Scroll to top will be handled by the page component
  };

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-40">
        <PromoBanner onHeightChange={setBannerHeight} />
        <header className="w-full bg-background/95 backdrop-blur-sm border-b border-border">
          <div className="container mx-auto px-4 py-3 md:py-4">
        <div className="flex items-center justify-between">
          <button onClick={handleHomeClick} className="flex items-center cursor-pointer">
            <img src={logo} alt="Twelve" className="h-10 md:h-12 w-auto" />
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
            <button
              onClick={handleHomeClick}
              className={`text-sm font-medium transition-colors hover:text-primary ${
                isActive('/') ? 'text-primary' : 'text-foreground'
              }`}
            >
              {t('home')}
            </button>
            <div className="relative group">
              <Link
                to="/models"
                onClick={() => setIsOpen(false)}
                className={`text-sm font-medium transition-colors hover:text-primary cursor-pointer ${
                  isActive('/models') && !location.search.includes('tab=') ? 'text-primary' : 'text-foreground'
                }`}
              >
                {t('models')}
              </Link>
              {/* Sub-tab dropdown on hover */}
              <div className="absolute left-0 top-full pt-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                <div className="bg-background border border-border rounded-xl shadow-lg py-2 min-w-[220px]">
                  <Link
                    to="/models"
                    onClick={() => setIsOpen(false)}
                    className={`block px-4 py-2 text-sm font-medium transition-colors hover:text-primary hover:bg-secondary ${
                      isActive('/models') && !location.search.includes('tab=') ? 'text-primary' : 'text-foreground'
                    }`}
                  >
                    {t('decorativeClocks') || 'Ceasuri Decorative'}
                  </Link>
                  <Link
                    to="/corporate"
                    onClick={() => setIsOpen(false)}
                    className={`block px-4 py-2 text-sm font-medium transition-colors hover:text-primary hover:bg-secondary ${
                      isActive('/corporate') ? 'text-primary' : 'text-foreground'
                    }`}
                  >
                    {t('corporateClocks')}
                  </Link>
                  <Link
                    to="/models?tab=kids"
                    onClick={() => setIsOpen(false)}
                    className={`block px-4 py-2 text-sm font-medium transition-colors hover:text-primary hover:bg-secondary ${
                      location.pathname === '/models' && location.search.includes('tab=kids') ? 'text-primary' : 'text-foreground'
                    }`}
                  >
                    {t('kidsClocks') || 'Ceasuri pentru copii'}
                  </Link>
                </div>
              </div>
            </div>
            <Link
              to="/models?tab=premium"
              onClick={handlePremiumClick}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-medium transition-colors hover:text-primary cursor-pointer ${
                isPremiumActive ? 'text-primary' : 'text-foreground'
              }`}
            >
              <Crown className="w-4 h-4 text-premium-gold shrink-0" aria-hidden="true" />
              {t('premiumClocks') || 'Colecția Premium'}
            </Link>
            <button
              onClick={() => handleSectionClick('twelve-set')}
              className="text-sm font-medium transition-colors hover:text-primary text-foreground"
            >
              {t('twelveSet')}
            </button>
            <button
              onClick={() => handleSectionClick('testimonials')}
              className="text-sm font-medium transition-colors hover:text-primary text-foreground"
            >
              {t('testimonials')}
            </button>
            <button
              onClick={() => handleSectionClick('about')}
              className="text-sm font-medium transition-colors hover:text-primary text-foreground"
            >
              {t('about')}
            </button>
            <button
              onClick={() => handleSectionClick('contact')}
              className="text-sm font-medium transition-colors hover:text-primary text-foreground"
            >
              {t('contact')}
            </button>
          </nav>

          {/* Desktop Language & Phone */}
          <div className="hidden lg:flex items-center gap-3">
            <Button
              variant={language === 'ro' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setLanguage('ro')}
              className="min-w-[50px]"
            >
              RO
            </Button>
            <Button
              variant={language === 'ru' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setLanguage('ru')}
              className="min-w-[50px]"
            >
              RU
            </Button>
            <a 
              href="tel:+37360592006" 
              className="hidden xl:flex px-4 py-2 bg-[#F58835] text-white rounded-full text-sm font-medium hover:bg-[#F58835]/90 transition-colors"
            >
              +373 60 592 006
            </a>
          </div>

          {/* Mobile Menu Button */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <nav className="flex flex-col gap-6 mt-8">
                <button
                  onClick={handleHomeClick}
                  className={`text-lg font-medium transition-colors hover:text-primary text-left ${
                    isActive('/') ? 'text-primary' : 'text-foreground'
                  }`}
                >
                  {t('home')}
                </button>
                <div>
                  <Link
                    to="/models"
                    onClick={() => setIsOpen(false)}
                    className={`text-lg font-medium transition-colors hover:text-primary cursor-pointer ${
                      isActive('/models') && !location.search.includes('tab=') ? 'text-primary' : 'text-foreground'
                    }`}
                  >
                    {t('models')}
                  </Link>
                  <div className="flex flex-col gap-3 mt-3 pl-5 border-l border-border ml-1">
                    <Link
                      to="/models"
                      onClick={() => setIsOpen(false)}
                      className={`text-base transition-colors hover:text-primary cursor-pointer ${
                        isActive('/models') && !location.search.includes('tab=') ? 'text-primary' : 'text-foreground'
                      }`}
                    >
                      {t('decorativeClocks') || 'Ceasuri Decorative'}
                    </Link>
                    <Link
                      to="/corporate"
                      onClick={() => setIsOpen(false)}
                      className={`text-base transition-colors hover:text-primary cursor-pointer ${
                        isActive('/corporate') ? 'text-primary' : 'text-foreground'
                      }`}
                    >
                      {t('corporateClocks')}
                    </Link>
                    <Link
                      to="/models?tab=kids"
                      onClick={() => setIsOpen(false)}
                      className={`text-base transition-colors hover:text-primary cursor-pointer ${
                        location.pathname === '/models' && location.search.includes('tab=kids') ? 'text-primary' : 'text-foreground'
                      }`}
                    >
                      {t('kidsClocks') || 'Ceasuri pentru copii'}
                    </Link>
                  </div>
                </div>
                <Link
                  to="/models?tab=premium"
                  onClick={handlePremiumClick}
                  className={`inline-flex items-center gap-2 text-lg font-medium transition-colors hover:text-primary cursor-pointer ${
                    isPremiumActive ? 'text-primary' : 'text-foreground'
                  }`}
                >
                  <Crown className="w-5 h-5 text-premium-gold shrink-0" aria-hidden="true" />
                  {t('premiumClocks') || 'Colecția Premium'}
                </Link>
                <button
                  onClick={() => handleSectionClick('twelve-set')}
                  className="text-lg font-medium transition-colors hover:text-primary text-foreground text-left"
                >
                  {t('twelveSet')}
                </button>
                <button
                  onClick={() => handleSectionClick('testimonials')}
                  className="text-lg font-medium transition-colors hover:text-primary text-foreground text-left"
                >
                  {t('testimonials')}
                </button>
                <button
                  onClick={() => handleSectionClick('about')}
                  className="text-lg font-medium transition-colors hover:text-primary text-foreground text-left"
                >
                  {t('about')}
                </button>
                <button
                  onClick={() => handleSectionClick('contact')}
                  className="text-lg font-medium transition-colors hover:text-primary text-foreground text-left"
                >
                  {t('contact')}
                </button>

                <div className="flex gap-3 mt-4 pt-6 border-t border-border">
                  <Button
                    variant={language === 'ro' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setLanguage('ro')}
                    className="flex-1"
                  >
                    RO
                  </Button>
                  <Button
                    variant={language === 'ru' ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setLanguage('ru')}
                    className="flex-1"
                  >
                    RU
                  </Button>
                </div>

                <a 
                  href="tel:+37360592006" 
                  className="w-full text-center px-4 py-3 bg-[#F58835] text-white rounded-full text-base font-medium hover:bg-[#F58835]/90 transition-colors mt-4"
                >
                  +373 60 592 006
                </a>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
          </div>
        </header>
      </div>
      {bannerHeight > 0 && <div aria-hidden="true" style={{ height: bannerHeight }} />}
    </>
  );
};

export default Header;
