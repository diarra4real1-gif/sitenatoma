import React from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Building2, MapPin, Calendar, Shield, Eye } from 'lucide-react';

const ProjectPresentation = () => {
  const openVirtualTour = () => {
    window.open('https://vr.shinewonder.com/pano/page/publik/pklimit?inf=@DBFFDBMMFBBEFDA@', '_blank');
  };

  return (
    <section id="project" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <Badge className="mb-6 bg-amber-100 text-amber-800 border-amber-200">
              <Building2 className="h-4 w-4 mr-2" />
              Projet en Construction
            </Badge>

            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
              Un projet d'exception aux 
              <span className="text-amber-600"> Almadies</span>
            </h2>

            <div className="prose prose-lg text-slate-600 mb-8">
              <p>
                La Résidence Natoma est un immeuble R+8 de grand standing situé aux Almadies, 
                au cœur du quartier le plus prestigieux de Dakar. Actuellement en cours de 
                construction (gros œuvre au 4ᵉ étage), nous vous proposons des appartements 
                spacieux en VEFA.
              </p>
              <p>
                Profitez d'une localisation exceptionnelle en front de mer, avec tous les 
                services de proximité : restaurants gastronomiques, centres commerciaux, 
                établissements scolaires internationaux et accès direct à la plage.
              </p>
            </div>

            {/* Key Features */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
                  <MapPin className="h-5 w-5 text-amber-600" />
                </div>
                <div>
                  <div className="font-semibold text-slate-800">Almadies</div>
                  <div className="text-sm text-slate-600">Quartier haut standing</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
                  <Calendar className="h-5 w-5 text-amber-600" />
                </div>
                <div>
                  <div className="font-semibold text-slate-800">VEFA</div>
                  <div className="text-sm text-slate-600">Vente sur plan</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
                  <Building2 className="h-5 w-5 text-amber-600" />
                </div>
                <div>
                  <div className="font-semibold text-slate-800">R+8</div>
                  <div className="text-sm text-slate-600">9 niveaux</div>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
                  <Shield className="h-5 w-5 text-amber-600" />
                </div>
                <div>
                  <div className="font-semibold text-slate-800">Garantie</div>
                  <div className="text-sm text-slate-600">Décennale</div>
                </div>
              </div>
            </div>

            <Button 
              onClick={openVirtualTour}
              size="lg"
              className="bg-slate-800 hover:bg-slate-700 text-white"
            >
              <Eye className="h-5 w-5 mr-2" />
              Voir la visite virtuelle
            </Button>
          </div>

          {/* Image Grid */}
          <div className="grid grid-cols-2 gap-4">
            <Card className="overflow-hidden transform hover:scale-105 transition-transform duration-300">
              <CardContent className="p-0">
                <img 
                  src="https://customer-assets.emergentagent.com/job_perfect-match-17/artifacts/ohk6kkgs_Chambre%20Principale.jpg"
                  alt="Chambre principale"
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h4 className="font-semibold text-slate-800">Chambre Principale</h4>
                  <p className="text-sm text-slate-600">Suite parentale avec dressing</p>
                </div>
              </CardContent>
            </Card>

            <Card className="overflow-hidden transform hover:scale-105 transition-transform duration-300">
              <CardContent className="p-0">
                <img 
                  src="https://customer-assets.emergentagent.com/job_perfect-match-17/artifacts/z4eaard8_Cuisine%20%282%29.jpg"
                  alt="Cuisine moderne"
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h4 className="font-semibold text-slate-800">Cuisine Moderne</h4>
                  <p className="text-sm text-slate-600">Équipée et fonctionnelle</p>
                </div>
              </CardContent>
            </Card>

            <Card className="overflow-hidden transform hover:scale-105 transition-transform duration-300 col-span-2">
              <CardContent className="p-0">
                <img 
                  src="https://customer-assets.emergentagent.com/job_perfect-match-17/artifacts/ypt3cxvw_Chambre%202%281%29.jpg"
                  alt="Chambre secondaire"
                  className="w-full h-32 object-cover"
                />
                <div className="p-4">
                  <h4 className="font-semibold text-slate-800">Chambres Spacieuses</h4>
                  <p className="text-sm text-slate-600">4 chambres lumineuses avec rangements</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectPresentation;