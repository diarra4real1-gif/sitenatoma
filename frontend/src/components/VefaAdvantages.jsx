import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { 
  PiggyBank, 
  ShieldCheck, 
  Calendar, 
  TrendingUp,
  CheckCircle
} from 'lucide-react';

const VefaAdvantages = () => {
  const advantages = [
    {
      icon: <PiggyBank className="h-8 w-8 text-amber-600" />,
      title: "Prix Préférentiels",
      description: "Profitez de tarifs avantageux en achetant avant l'achèvement du projet",
      highlight: "Jusqu'à 15% d'économie"
    },
    {
      icon: <ShieldCheck className="h-8 w-8 text-amber-600" />,
      title: "Garantie Décennale",
      description: "Protection totale du constructeur pendant 10 ans après livraison",
      highlight: "Sécurité maximale"
    },
    {
      icon: <Calendar className="h-8 w-8 text-amber-600" />,
      title: "Paiement Échelonné",
      description: "Facilités de paiement étalées sur 24 mois selon l'avancement",
      highlight: "Flexibilité financière"
    },
    {
      icon: <TrendingUp className="h-8 w-8 text-amber-600" />,
      title: "Valorisation Assurée",
      description: "Forte appréciation immobilière dans le quartier des Almadies",
      highlight: "Investissement rentable"
    }
  ];

  const benefits = [
    "Choix des finitions et personnalisation",
    "Aucun frais d'agence immobilière",
    "TVA réduite sur construction neuve",
    "Livraison clés en main garantie",
    "Normes de construction les plus récentes"
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-emerald-100 text-emerald-800 border-emerald-200">
            <CheckCircle className="h-4 w-4 mr-2" />
            Avantages VEFA
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
            Pourquoi investir en 
            <span className="text-amber-600"> VEFA ?</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            La Vente en État Futur d'Achèvement vous offre des avantages uniques 
            pour votre investissement immobilier.
          </p>
        </div>

        {/* Main Advantages */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {advantages.map((advantage, index) => (
            <Card key={index} className="group hover:shadow-xl transition-all duration-300 border-slate-200 hover:border-amber-200 hover:-translate-y-2">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-amber-100 transition-colors duration-300">
                  {advantage.icon}
                </div>
                <CardTitle className="text-xl text-slate-800 mb-2">{advantage.title}</CardTitle>
                <Badge className="bg-amber-100 text-amber-800 text-xs">
                  {advantage.highlight}
                </Badge>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-slate-600">{advantage.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Benefits */}
        <div className="bg-white rounded-2xl p-8 md:p-12 shadow-lg border border-slate-100">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-slate-800 mb-6">
                Avantages supplémentaires
              </h3>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-emerald-500 flex-shrink-0" />
                    <span className="text-slate-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-xl p-8">
              <h4 className="text-xl font-bold text-slate-800 mb-4">
                Conditions de paiement flexibles
              </h4>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-2 border-b border-amber-200">
                  <span className="text-slate-700">Réservation</span>
                  <span className="font-semibold text-slate-800">10%</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-amber-200">
                  <span className="text-slate-700">Construction</span>
                  <span className="font-semibold text-slate-800">70%</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-slate-700">Livraison</span>
                  <span className="font-semibold text-slate-800">20%</span>
                </div>
              </div>
              <p className="text-sm text-slate-600 mt-4">
                * Paiements échelonnés selon l'avancement des travaux
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VefaAdvantages;