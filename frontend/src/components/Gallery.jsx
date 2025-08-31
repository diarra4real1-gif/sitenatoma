import React, { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogTrigger } from './ui/dialog';
import { Images, Eye, ExternalLink } from 'lucide-react';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const images = [
    {
      url: "https://customer-assets.emergentagent.com/job_perfect-match-17/artifacts/ohk6kkgs_Chambre%20Principale.jpg",
      title: "Chambre Principale",
      description: "Suite parentale avec dressing intégré et salle de bain privative"
    },
    {
      url: "https://customer-assets.emergentagent.com/job_perfect-match-17/artifacts/z4eaard8_Cuisine%20%282%29.jpg",
      title: "Cuisine Moderne",
      description: "Cuisine équipée avec électroménager haut de gamme et plan de travail en quartz"
    },
    {
      url: "https://customer-assets.emergentagent.com/job_perfect-match-17/artifacts/ypt3cxvw_Chambre%202%281%29.jpg",
      title: "Chambre Secondaire",
      description: "Chambre spacieuse avec rangements intégrés et vue dégagée"
    },
    {
      url: "https://customer-assets.emergentagent.com/job_perfect-match-17/artifacts/hgvzuzwl_Chambre%203.jpg",
      title: "Chambre d'Invités",
      description: "Espace confortable et lumineux pour recevoir vos proches"
    }
  ];

  const openVirtualTour = () => {
    window.open('https://vr.shinewonder.com/pano/page/publik/pklimit?inf=@DBFFDBMMFBBEFDA@', '_blank');
  };

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-slate-100 text-slate-800 border-slate-200">
            <Images className="h-4 w-4 mr-2" />
            Galerie & Visite Virtuelle
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
            Découvrez l'intérieur des
            <span className="text-amber-600"> appartements</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-8">
            Explorez les espaces de vie conçus avec soin, où chaque détail reflète 
            l'excellence et le raffinement.
          </p>
          
          {/* Virtual Tour CTA */}
          <div className="bg-gradient-to-r from-slate-800 to-slate-700 rounded-2xl p-6 md:p-8 text-white mb-12 max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="text-center md:text-left">
                <h3 className="text-xl md:text-2xl font-bold mb-2">
                  Visite Virtuelle 360°
                </h3>
                <p className="text-slate-200">
                  Plongez dans une expérience immersive et visitez l'appartement comme si vous y étiez
                </p>
              </div>
              <Button 
                onClick={openVirtualTour}
                size="lg"
                className="bg-amber-600 hover:bg-amber-700 text-white flex items-center"
              >
                <ExternalLink className="h-5 w-5 mr-2" />
                Commencer la visite
              </Button>
            </div>
          </div>
        </div>

        {/* Image Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {images.map((image, index) => (
            <Dialog key={index}>
              <DialogTrigger asChild>
                <Card className="group cursor-pointer overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                  <CardContent className="p-0">
                    <div className="relative overflow-hidden">
                      <img 
                        src={image.url}
                        alt={image.title}
                        className="w-full h-64 lg:h-80 object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                        <Eye className="h-8 w-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      </div>
                    </div>
                    <div className="p-6">
                      <h4 className="text-xl font-bold text-slate-800 mb-2">{image.title}</h4>
                      <p className="text-slate-600">{image.description}</p>
                    </div>
                  </CardContent>
                </Card>
              </DialogTrigger>
              <DialogContent className="max-w-4xl max-h-[90vh]">
                <div className="space-y-4">
                  <img 
                    src={image.url}
                    alt={image.title}
                    className="w-full h-auto max-h-[70vh] object-contain rounded-lg"
                  />
                  <div className="text-center">
                    <h4 className="text-2xl font-bold text-slate-800 mb-2">{image.title}</h4>
                    <p className="text-slate-600">{image.description}</p>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <div className="bg-slate-50 rounded-2xl p-8 md:p-12">
            <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
              Images de synthèse non contractuelles
            </h3>
            <p className="text-slate-600 max-w-3xl mx-auto">
              Les rendus présentés sont des images de synthèse à titre indicatif. 
              Les finitions et aménagements définitifs pourront présenter des variations. 
              Pour plus de détails, consultez les plans et documents techniques officiels.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;