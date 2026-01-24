import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Facebook, Instagram } from "lucide-react";
import logo from "@/assets/logo-edou-services.png";

const Footer = () => {
  return (
    <footer className="bg-foreground text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Logo & Description */}
          <div className="lg:col-span-1">
            <img src={logo} alt="EDOU SERVICES" className="h-16 w-auto mb-4" />
            <p className="text-white/70 text-sm leading-relaxed mb-4">
              Votre partenaire de confiance pour la gestion immobilière à Lomé.
            </p>
            <p className="text-sm italic text-primary">
              "Efficacité – Fiabilité – Transparence"
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-6">Navigation</h4>
            <ul className="space-y-3">
              {[
                { name: "Accueil", path: "/" },
                { name: "À Propos", path: "/a-propos" },
                { name: "Nos Services", path: "/services" },
                { name: "Inscription", path: "/inscription" },
                { name: "Contact", path: "/contact" },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-white/70 hover:text-primary transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-6">Nos Services</h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li>Gestion locative</li>
              <li>Recherche de logement</li>
              <li>Accompagnement immobilier</li>
              <li>Suivi des loyers</li>
              <li>Conseil immobilier</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg font-semibold mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary" />
                <a href="tel:+22892688509" className="text-white/70 hover:text-white text-sm">
                  +228 92 68 85 09
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary" />
                <a href="mailto:benedouhsewa@gmail.com" className="text-white/70 hover:text-white text-sm">
                  benedouhsewa@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-white/70 text-sm">Lomé, Togo</span>
              </li>
            </ul>
            
            {/* Social Media */}
            <div className="flex gap-4 mt-6">
              <a href="#" className="p-2 bg-white/10 rounded-lg hover:bg-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-white/10 rounded-lg hover:bg-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/50 text-sm text-center md:text-left">
              © {new Date().getFullYear()} EDOU SERVICE. Tous droits réservés.
            </p>
            <div className="text-white/50 text-sm text-center md:text-right">
              <p>
                Développé par{" "}
                <a 
                  href="https://linkedin.com/in/bénit-edouh-sewa-797b14268" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-primary hover:text-primary/80 transition-colors font-medium"
                >
                  Bénit EDOUH-SEWA
                </a>
              </p>
              <p className="text-white/40 text-xs mt-1">
                <a 
                  href="https://kbs-digital.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-white/60 transition-colors"
                >
                  KBS-DIGITAL SARL
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;