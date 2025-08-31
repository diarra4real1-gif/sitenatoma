import React from 'react';
import { Separator } from './ui/separator';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Facebook, 
  Instagram, 
  Building2,
  ExternalLink,
  Clock
} from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Le Projet", href: "#project" },
    { name: "Appartements", href: "#apartments" },
    { name: "Galerie", href: "#gallery" },
    { name: "Contact", href: "#contact" }
  ];

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId.replace('#', ''))?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <Building2 className="h-8 w-8 text-amber-600" />
              <div>
                <div className="text-xl font-bold">RÉSIDENCE NATOMA</div>
                <div className="text-sm text-slate-400">by SOGI SUARL</div>
              </div>
            </div>
            <p className="text-slate-300 mb-6">
              Appartements F5 de 250 m² en front de mer aux Almadies. 
              Un projet d'exception pour un investissement de qualité.
            </p>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors duration-300"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-pink-600 transition-colors duration-300"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-amber-400">Navigation</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-slate-300 hover:text-amber-400 transition-colors duration-300 text-left"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
              <li>
                <a
                  href="https://vr.shinewonder.com/pano/page/publik/pklimit?inf=@DBFFDBMMFBBEFDA@"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-300 hover:text-amber-400 transition-colors duration-300 flex items-center"
                >
                  Visite Virtuelle
                  <ExternalLink className="h-4 w-4 ml-1" />
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-amber-400">Contact</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Phone className="h-5 w-5 text-amber-600 mt-0.5" />
                <div>
                  <a href="tel:+221776375445" className="text-slate-300 hover:text-amber-400 transition-colors duration-300 block">
                    +221 77 637 54 45
                  </a>
                  <a href="tel:+221338677389" className="text-slate-300 hover:text-amber-400 transition-colors duration-300 block">
                    +221 33 867 73 89
                  </a>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-amber-600" />
                <a 
                  href="mailto:gestion@sogi.sn" 
                  className="text-slate-300 hover:text-amber-400 transition-colors duration-300"
                >
                  gestion@sogi.sn
                </a>
              </div>
              
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-amber-600 mt-0.5" />
                <div className="text-slate-300">
                  <div>Almadies, Dakar</div>
                  <div>Sénégal</div>
                </div>
              </div>
            </div>
          </div>

          {/* Business Hours & Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-amber-400">Informations</h4>
            <div className="space-y-4">
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  <Clock className="h-5 w-5 text-amber-600" />
                  <span className="font-medium">Horaires</span>
                </div>
                <div className="text-slate-300 text-sm space-y-1 ml-7">
                  <div>Lun - Ven: 8h00 - 18h00</div>
                  <div>Sam: 8h00 - 13h00</div>
                  <div>Dim: Fermé</div>
                </div>
              </div>
              
              <div className="bg-slate-800 rounded-lg p-4">
                <div className="text-amber-400 font-semibold mb-1">Prix de lancement</div>
                <div className="text-xl font-bold">250 000 000 FCFA</div>
                <div className="text-sm text-slate-400">VEFA - Conditions préférentielles</div>
              </div>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-slate-700" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-slate-400 text-sm">
            © {currentYear} SOGI SUARL. Tous droits réservés.
          </div>
          
          <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6 text-sm text-slate-400">
            <span>Vente en État Futur d'Achèvement (VEFA)</span>
            <span>•</span>
            <span>Images non contractuelles</span>
            <span>•</span>
            <a href="#" className="hover:text-amber-400 transition-colors duration-300">
              Mentions légales
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;