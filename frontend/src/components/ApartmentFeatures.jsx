import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { 
  Home, 
  Bed, 
  ChefHat, 
  Car, 
  Waves, 
  Sparkles,
  Ruler,
  Shield,
  Building,
  TreePine,
  Wifi,
  Zap
} from 'lucide-react';

const ApartmentFeatures = () => {
  const features = [
    {
      icon: <Ruler className="h-8 w-8 text-amber-600" />,
      title: "250 m²",
      description: "Surface habitable généreuse"
    },
    {
      icon: <Bed className="h-8 w-8 text-amber-600" />,
      title: "4 Chambres + Salon",
      description: "Espaces de vie spacieux et lumineux"
    },
    {
      icon: <ChefHat className="h-8 w-8 text-amber-600" />,
      title: "Cuisine Moderne",
      description: "Équipée avec électroménager haut de gamme"
    },
    {
      icon: <Car className="h-8 w-8 text-amber-600" />,
      title: "Parking Sécurisé",
      description: "Places en sous-sol avec système de sécurité"
    },
    {
      icon: <Waves className="h-8 w-8 text-amber-600" />,
      title: "Vue sur Mer",
      description: "Panorama exceptionnel selon étage"
    },
    {
      icon: <Sparkles className="h-8 w-8 text-amber-600" />,
      title: "Finitions Premium",
      description: "Matériaux nobles et design contemporain"
    }
  ];

  const amenities = [
    { icon: <Shield className="h-5 w-5" />, name: "Sécurité 24h/24" },
    { icon: <Building className="h-5 w-5" />, name: "Ascenseur moderne" },
    { icon: <TreePine className="h-5 w-5" />, name: "Espaces verts" },
    { icon: <Wifi className="h-5 w-5" />, name: "Fibre optique" },
    { icon: <Zap className="h-5 w-5" />, name: "Groupe électrogène" },
    { icon: <Home className="h-5 w-5" />, name: "Conciergerie" }
  ];

  return (
    <section id="apartments" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-amber-100 text-amber-800 border-amber-200">
            <Home className="h-4 w-4 mr-2" />
            Caractéristiques
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
            Des appartements d'exception
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Chaque détail a été pensé pour votre confort et votre bien-être dans un cadre de vie prestigieux.
          </p>
        </div>

        {/* Main Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-slate-200 hover:border-amber-200">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-amber-100 transition-colors duration-300">
                  {feature.icon}
                </div>
                <CardTitle className="text-xl text-slate-800">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-slate-600">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Amenities Section */}
        <div className="bg-slate-50 rounded-2xl p-8 md:p-12">
          <div className="text-center mb-8">
            <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
              Services et équipements inclus
            </h3>
            <p className="text-slate-600">
              Un ensemble de services premium pour un style de vie incomparable
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {amenities.map((amenity, index) => (
              <div key={index} className="flex flex-col items-center text-center group">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-3 text-amber-600 group-hover:bg-amber-600 group-hover:text-white transition-all duration-300 shadow-sm">
                  {amenity.icon}
                </div>
                <span className="text-sm font-medium text-slate-700">{amenity.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-slate-800 to-slate-700 rounded-2xl p-8 md:p-12 text-white">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Intéressé par nos appartements ?
            </h3>
            <p className="text-slate-200 mb-8 max-w-2xl mx-auto">
              Contactez-nous dès maintenant pour découvrir nos dernières disponibilités et bénéficier des conditions préférentielles VEFA.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Badge className="bg-amber-600 text-white text-lg px-6 py-3">
                Prix de lancement : 250 000 000 FCFA
              </Badge>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ApartmentFeatures;