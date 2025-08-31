import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { 
  Building2, 
  Award, 
  Users, 
  MapPin,
  QrCode,
  Facebook,
  Instagram,
  ExternalLink
} from 'lucide-react';

const CompanyInfo = () => {
  const achievements = [
    {
      icon: <Building2 className="h-8 w-8 text-amber-600" />,
      title: "15+ Années",
      description: "D'expérience dans la construction"
    },
    {
      icon: <Award className="h-8 w-8 text-amber-600" />,
      title: "Certifié BTP",
      description: "Agréments et certifications qualité"
    },
    {
      icon: <Users className="h-8 w-8 text-amber-600" />,
      title: "500+ Clients",
      description: "Satisfaits de nos réalisations"
    },
    {
      icon: <MapPin className="h-8 w-8 text-amber-600" />,
      title: "Dakar & France",
      description: "Présence internationale"
    }
  ];

  const certifications = [
    "Agréé BTP Sénégal",
    "Garantie décennale",
    "Certification ISO Qualité",
    "Membre du SYNPICS"
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Company Info */}
          <div>
            <Badge className="mb-6 bg-slate-100 text-slate-800 border-slate-200">
              <Building2 className="h-4 w-4 mr-2" />
              À propos de SOGI SUARL
            </Badge>
            
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
              Un promoteur de 
              <span className="text-amber-600"> confiance</span>
            </h2>
            
            <div className="prose prose-lg text-slate-600 mb-8">
              <p>
                <strong>SOGI SUARL</strong> est un promoteur et constructeur de référence au Sénégal, 
                spécialisé dans les projets immobiliers haut standing. Fort de plus de 15 années 
                d'expérience, nous avons bâti notre réputation sur la qualité de nos réalisations 
                et le respect de nos engagements.
              </p>
              <p>
                Notre équipe d'experts accompagne chaque projet de la conception à la livraison, 
                en respectant les délais et les standards de qualité les plus exigeants. 
                Nous sommes fiers de contribuer au développement immobilier du Sénégal.
              </p>
            </div>

            {/* Certifications */}
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-slate-800 mb-4">
                Nos certifications et agréments
              </h4>
              <div className="grid grid-cols-2 gap-2">
                {certifications.map((cert, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <Award className="h-4 w-4 text-emerald-500" />
                    <span className="text-sm text-slate-600">{cert}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Social Media */}
            <div className="flex items-center space-x-4">
              <span className="text-sm font-medium text-slate-700">Suivez-nous :</span>
              <Button variant="outline" size="sm" className="p-2">
                <Facebook className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="sm" className="p-2">
                <Instagram className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Stats and QR Code */}
          <div className="space-y-8">
            {/* Achievements Grid */}
            <div className="grid grid-cols-2 gap-6">
              {achievements.map((achievement, index) => (
                <Card key={index} className="text-center hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center mx-auto mb-4">
                      {achievement.icon}
                    </div>
                    <div className="text-2xl font-bold text-slate-800 mb-1">
                      {achievement.title}
                    </div>
                    <div className="text-sm text-slate-600">
                      {achievement.description}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* QR Code Section */}
            <Card className="bg-gradient-to-br from-slate-800 to-slate-700 text-white">
              <CardHeader>
                <CardTitle className="flex items-center justify-center">
                  <QrCode className="h-6 w-6 mr-2" />
                  Vidéo de présentation
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <div className="w-32 h-32 bg-white rounded-lg flex items-center justify-center mx-auto mb-4">
                  <QrCode className="h-20 w-20 text-slate-800" />
                </div>
                <p className="text-slate-200 mb-4">
                  Scannez ce QR code pour découvrir notre vidéo de présentation
                </p>
                <Button variant="outline" className="text-slate-800 border-white hover:bg-white">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Voir la vidéo
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="bg-slate-50 rounded-2xl p-8 md:p-12">
            <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4">
              Prêt à investir dans votre futur ?
            </h3>
            <p className="text-slate-600 mb-8 max-w-2xl mx-auto">
              Rejoignez les nombreux clients qui nous ont fait confiance pour leurs projets immobiliers. 
              Contactez-nous dès aujourd'hui pour découvrir les opportunités à la Résidence NATOMA.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="bg-amber-600 hover:bg-amber-700 text-white"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Demander une consultation
              </Button>
              <Button 
                variant="outline"
                size="lg"
                onClick={() => window.open('https://wa.me/221776375445?text=' + encodeURIComponent('Bonjour, je souhaite en savoir plus sur SOGI SUARL et vos réalisations.'), '_blank')}
              >
                Nos autres projets
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompanyInfo;