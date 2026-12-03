import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { Crown, Instagram, Facebook } from 'lucide-react';
import { FaTiktok, FaWhatsapp } from 'react-icons/fa';
import logo from '@/assets/logo.png';

const Footer = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();

  const handleSectionClick = (sectionId: string) => {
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
    if (location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('/');
    }
  };

  return (
    <footer className="bg-secondary py-12 mt-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <button onClick={handleHomeClick} className="flex items-center mb-4 cursor-pointer">
              <img src={logo} alt="Twelve" className="h-12 w-auto" />
            </button>
            <p className="text-sm text-muted-foreground">
              Twelve – {t('footerTagline')}
            </p>
          </div>

          <nav className="flex flex-col gap-3">
            <button
              onClick={handleHomeClick}
              className="text-sm hover:text-primary transition-colors text-left"
            >
              {t('home')}
            </button>
            <Link to="/models" className="text-sm hover:text-primary transition-colors cursor-pointer">
              {t('decorativeClocks') || 'Ceasuri Decorative'}
            </Link>
            <Link to="/corporate" className="text-sm hover:text-primary transition-colors cursor-pointer">
              {t('corporateClocks')}
            </Link>
            <Link to="/models?tab=kids" className="text-sm hover:text-primary transition-colors cursor-pointer">
              {t('kidsClocks') || 'Ceasuri pentru Copii'}
            </Link>
            <Link
              to="/models?tab=premium"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1.5 text-sm hover:text-primary transition-colors cursor-pointer"
            >
              <Crown className="w-4 h-4 text-premium-gold shrink-0" aria-hidden="true" />
              {t('premiumClocks') || 'Colecția Premium'}
            </Link>
            <button
              onClick={() => handleSectionClick('about')}
              className="text-sm hover:text-primary transition-colors text-left"
            >
              {t('about')}
            </button>
            <button
              onClick={() => handleSectionClick('contact')}
              className="text-sm hover:text-primary transition-colors text-left"
            >
              {t('contact')}
            </button>
            <Link to="/privacy" className="text-sm hover:text-primary transition-colors cursor-pointer">
              {t('privacy')}
            </Link>
          </nav>

          <div>
            <h3 className="text-sm font-semibold mb-4">{t('followUs')}</h3>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/twelve_wall_clock/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:scale-110 hover:brightness-110 transition-all duration-300"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://www.facebook.com/twelveclocks"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:scale-110 hover:brightness-110 transition-all duration-300"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://www.tiktok.com/@twelve.ceasuri.perete"
                aria-label="TikTok Twelve"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:scale-110 hover:brightness-110 transition-all duration-300"
              >
                <FaTiktok className="w-5 h-5" />
              </a>
              <a
                href="https://wa.me/37360592006"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:scale-110 hover:brightness-110 transition-all duration-300"
              >
                <FaWhatsapp className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Twelve. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
