import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { 
  Phone, 
  Mail, 
  MessageSquare, 
  MapPin, 
  Clock,
  Send,
  CheckCircle
} from 'lucide-react';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock form submission
    console.log('Form submitted:', formData);
    setIsSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', phone: '', message: '' });
    }, 3000);
  };

  const openWhatsApp = () => {
    const message = encodeURIComponent(`Bonjour, je suis intéressé par la Résidence NATOMA aux Almadies. 
    
Nom: ${formData.name || '[À renseigner]'}
Téléphone: ${formData.phone || '[À renseigner]'}
Email: ${formData.email || '[À renseigner]'}

Message: ${formData.message || 'Je souhaite obtenir plus d\'informations sur le projet.'}`);
    window.open(`https://wa.me/221776375445?text=${message}`, '_blank');
  };

  const contactMethods = [
    {
      icon: <Phone className="h-6 w-6 text-amber-600" />,
      title: "Téléphone",
      primary: "+221 77 637 54 45",
      secondary: "+221 33 867 73 89",
      action: () => window.open('tel:+221776375445')
    },
    {
      icon: <MessageSquare className="h-6 w-6 text-green-600" />,
      title: "WhatsApp",
      primary: "+221 77 637 54 45",
      secondary: "Réponse rapide",
      action: openWhatsApp
    },
    {
      icon: <Mail className="h-6 w-6 text-blue-600" />,
      title: "Email",
      primary: "gestion@sogi.sn",
      secondary: "Réponse sous 24h",
      action: () => window.open('mailto:gestion@sogi.sn')
    }
  ];

  return (
    <section id="contact" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-blue-100 text-blue-800 border-blue-200">
            <MessageSquare className="h-4 w-4 mr-2" />
            Contact
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
            Parlons de votre projet
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Notre équipe est à votre disposition pour répondre à toutes vos questions 
            et vous accompagner dans votre projet d'acquisition.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Methods */}
          <div className="lg:col-span-1 space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-slate-800 mb-6">
                Nous contacter
              </h3>
              
              {contactMethods.map((method, index) => (
                <Card key={index} className="mb-4 hover:shadow-md transition-shadow duration-300 cursor-pointer" onClick={method.action}>
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center">
                        {method.icon}
                      </div>
                      <div>
                        <h4 className="font-semibold text-slate-800">{method.title}</h4>
                        <p className="text-slate-600">{method.primary}</p>
                        <p className="text-sm text-slate-500">{method.secondary}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Office Hours */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Clock className="h-5 w-5 mr-2 text-slate-600" />
                  Horaires d'ouverture
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Lundi - Vendredi</span>
                    <span className="font-medium">8h00 - 18h00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Samedi</span>
                    <span className="font-medium">8h00 - 13h00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Dimanche</span>
                    <span className="font-medium">Fermé</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Location */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <MapPin className="h-5 w-5 mr-2 text-slate-600" />
                  Localisation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">
                  Almadies, Dakar<br />
                  Sénégal
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">
                  Demander plus d'informations
                </CardTitle>
                <p className="text-slate-600">
                  Remplissez ce formulaire et nous vous recontacterons rapidement
                </p>
              </CardHeader>
              <CardContent>
                {isSubmitted ? (
                  <div className="text-center py-12">
                    <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                    <h3 className="text-2xl font-bold text-slate-800 mb-2">Merci !</h3>
                    <p className="text-slate-600">
                      Votre demande a été envoyée. Nous vous recontacterons très bientôt.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                          Nom complet *
                        </label>
                        <Input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="Votre nom"
                          required
                          className="w-full"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">
                          Téléphone *
                        </label>
                        <Input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="+221 XX XXX XX XX"
                          required
                          className="w-full"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Email *
                      </label>
                      <Input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="votre@email.com"
                        required
                        className="w-full"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Message
                      </label>
                      <Textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="Décrivez votre projet ou posez vos questions..."
                        rows={4}
                        className="w-full"
                      />
                    </div>
                    
                    <div className="flex flex-col sm:flex-row gap-4">
                      <Button 
                        type="submit"
                        className="bg-slate-800 hover:bg-slate-700 text-white flex-1"
                      >
                        <Send className="h-4 w-4 mr-2" />
                        Envoyer ma demande
                      </Button>
                      <Button 
                        type="button"
                        onClick={openWhatsApp}
                        className="bg-green-600 hover:bg-green-700 text-white flex-1"
                      >
                        <MessageSquare className="h-4 w-4 mr-2" />
                        Envoyer via WhatsApp
                      </Button>
                    </div>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;