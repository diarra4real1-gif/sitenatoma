import React from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { MapPin, Eye, Phone } from 'lucide-react';

const Hero = () => {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const openVirtualTour = () => {
    window.open('https://vr.shinewonder.com/pano/page/publik/pklimit?inf=@DBFFDBMMFBBEFDA@', '_blank');
  };

  const openWhatsApp = () => {
    const message = encodeURIComponent('Bonjour, je suis intéressé par la Résidence NATOMA aux Almadies. Pouvez-vous me donner plus d\'informations ?');
    window.open(`https://wa.me/221776375445?text=${message}`, '_blank');
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(15, 23, 42, 0.8), rgba(15, 23, 42, 0.6)), url('https://customer-assets.emergentagent.com/job_perfect-match-17/artifacts/ohk6kkgs_Chambre%20Principale.jpg')`
        }}
      />
      
      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Location Badge */}
          <Badge className="mb-6 bg-amber-600/20 text-amber-100 border-amber-600/30 px-4 py-2">
            <MapPin className="h-4 w-4 mr-2" />
            Almadies, Dakar - Front de mer
          </Badge>

          {/* Main Title */}
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            RÉSIDENCE
            <span className="block text-amber-400">NATOMA</span>
          </h1>

          {/* Subtitle */}
          <h2 className="text-xl md:text-2xl text-slate-200 mb-8 font-light">
            Appartements F5 de 250 m² • Haut standing en front de mer
          </h2>

          {/* Price Badge */}
          <div className="mb-10">
            <Badge className="bg-amber-600 text-white text-lg px-6 py-3 font-semibold">
              À partir de 250 000 000 FCFA
            </Badge>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              onClick={openWhatsApp}
              size="lg"
              className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 text-lg font-semibold transform hover:scale-105 transition-all duration-300"
            >
              <Phone className="h-5 w-5 mr-2" />
              Réservez votre appartement
            </Button>
            <Button 
              onClick={openVirtualTour}
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-slate-800 px-8 py-4 text-lg font-semibold transform hover:scale-105 transition-all duration-300"
            >
              <Eye className="h-5 w-5 mr-2" />
              Visite virtuelle 360°
            </Button>
          </div>

          {/* Quick Info */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-white">
            <div className="text-center">
              <div className="text-3xl font-bold text-amber-400">R+8</div>
              <div className="text-sm text-slate-300">Étages</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-amber-400">250m²</div>
              <div className="text-sm text-slate-300">Surface habitable</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-amber-400">4+1</div>
              <div className="text-sm text-slate-300">Chambres + Salon</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;