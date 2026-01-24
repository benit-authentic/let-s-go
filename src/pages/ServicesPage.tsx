import { motion } from "framer-motion";
import Layout from "@/components/layout/Layout";
import { Link } from "react-router-dom";
import { 
  Building, 
  Search, 
  Users, 
  FileText, 
  Lightbulb, 
  ArrowRight,
  CheckCircle,
  Handshake
} from "lucide-react";

import gestionLocativeImage from "@/assets/gestionlocative.jpg";
import rechercheLogementImage from "@/assets/recherchelogement.jpg";
import accompagnementImmoImage from "@/assets/accomp_immob.jpg";
import suiviLoyerImage from "@/assets/suiviloyer.jpg";
import conseilImmoImage from "@/assets/conseil_immob.jpg";

const services = [
  {
    icon: Building,
    title: "Gestion Locative",
    description: "Gestion complète de votre bien immobilier pour maximiser vos revenus en toute sérénité.",
    image: gestionLocativeImage,
    imageAlt: "Gestion locative professionnelle à Lomé",
    highlights: ["Reporting mensuel", "Encaissement sécurisé", "Suivi locataires"],
    features: [
      "Gestion complète de votre bien immobilier",
      "Encaissement et suivi des loyers",
      "Relation avec les locataires",
      "États des lieux d'entrée et de sortie",
      "Reporting mensuel détaillé",
    ],
  },
  {
    icon: Search,
    title: "Recherche de Logement",
    description: "Accompagnement personnalisé pour trouver le logement idéal correspondant à vos critères.",
    image: rechercheLogementImage,
    imageAlt: "Visite d'un logement avec un agent immobilier à Lomé",
    highlights: ["Visites rapides", "Sélection ciblée", "Négociation"],
    features: [
      "Accompagnement personnalisé dans votre recherche",
      "Sélection de biens adaptés à vos besoins",
      "Visites organisées selon votre disponibilité",
      "Négociation des conditions de location",
      "Assistance pour la constitution du dossier",
    ],
  },
  {
    icon: Users,
    title: "Accompagnement Immobilier",
    description: "Conseil et expertise immobilière pour vous guider dans toutes vos décisions.",
    image: accompagnementImmoImage,
    imageAlt: "Accompagnement immobilier et conseil professionnel",
    highlights: ["Conseil expert", "Assistance admin", "Suivi complet"],
    features: [
      "Conseil et expertise immobilière",
      "Négociation et médiation",
      "Assistance administrative complète",
      "Accompagnement personnalisé",
      "Suivi tout au long du processus",
    ],
  },
  {
    icon: FileText,
    title: "Suivi des Loyers",
    description: "Gestion professionnelle du recouvrement des loyers et des impayés.",
    image: suiviLoyerImage,
    imageAlt: "Suivi des loyers et reporting",
    highlights: ["Relances pro", "Gestion impayés", "Suivi comptable"],
    features: [
      "Relances professionnelles",
      "Gestion des impayés",
      "Reporting régulier aux propriétaires",
      "Suivi comptable détaillé",
      "Optimisation des encaissements",
    ],
  },
  {
    icon: Lightbulb,
    title: "Conseil Immobilier",
    description: "Stratégie et analyse pour optimiser vos investissements immobiliers.",
    image: conseilImmoImage,
    imageAlt: "Conseil en investissement immobilier à Lomé",
    highlights: ["Analyse marché", "Stratégie", "Optimisation"],
    features: [
      "Évaluation de biens",
      "Stratégie d'investissement",
      "Analyse du marché local",
      "Optimisation fiscale",
      "Conseils personnalisés",
    ],
  },
];

const ServicesPage = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-foreground text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <span className="inline-block px-4 py-2 bg-primary/20 text-primary rounded-full text-sm font-medium mb-6">
              Nos Services
            </span>
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">
              Des Solutions <span className="text-primary">Complètes</span>
            </h1>
            <p className="text-xl text-white/80">
              Découvrez l'ensemble de nos services professionnels pour la gestion et l'accompagnement immobilier
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="space-y-16">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 80, rotateX: -15 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ 
                  duration: 0.8,
                  type: "spring",
                  stiffness: 80,
                  delay: index * 0.1
                }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <motion.div 
                    className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center mb-6"
                    initial={{ rotate: -180, scale: 0 }}
                    whileInView={{ rotate: 0, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ 
                      duration: 0.6, 
                      delay: index * 0.1 + 0.2,
                      type: "spring",
                      stiffness: 200
                    }}
                    whileHover={{ rotate: 360, scale: 1.1 }}
                  >
                    <service.icon className="w-10 h-10 text-primary" />
                  </motion.div>
                  <h2 className="text-3xl font-display font-bold text-foreground mb-4">
                    {service.title}
                  </h2>
                  <p className="text-muted-foreground text-lg mb-8">
                    {service.description}
                  </p>
                  <ul className="space-y-4 mb-8">
                    {service.features.map((feature, fIndex) => (
                      <motion.li
                        key={fIndex}
                        initial={{ opacity: 0, x: -40, scale: 0.8 }}
                        whileInView={{ opacity: 1, x: 0, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ 
                          delay: index * 0.1 + fIndex * 0.08,
                          duration: 0.5,
                          type: "spring",
                          stiffness: 100
                        }}
                        whileHover={{ x: 10, scale: 1.02 }}
                        className="flex items-center gap-3"
                      >
                        <motion.div
                          initial={{ scale: 0, rotate: -180 }}
                          whileInView={{ scale: 1, rotate: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.1 + fIndex * 0.08 + 0.1 }}
                        >
                          <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                        </motion.div>
                        <span className="text-foreground">{feature}</span>
                      </motion.li>
                    ))}
                  </ul>
                  <Link
                    to="/inscription"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all duration-300"
                  >
                    Demander ce service
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>

                <div className={`${index % 2 === 1 ? "lg:order-1" : ""}`}>
                  <motion.div
                    initial={{ opacity: 0, y: 30, scale: 0.95 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{
                      duration: 0.8,
                      type: "spring",
                      stiffness: 80,
                      delay: index * 0.1 + 0.15,
                    }}
                    whileHover={{ scale: 1.02 }}
                    className="relative overflow-hidden rounded-3xl shadow-card"
                  >
                    <motion.img
                      src={service.image}
                      alt={service.imageAlt}
                      className="w-full h-[340px] md:h-[420px] object-cover"
                      initial={{ scale: 1.05 }}
                      whileHover={{ scale: 1.12 }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      loading="lazy"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent" />

                    <div className="absolute top-6 left-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-white text-sm">
                      <service.icon className="w-4 h-4 text-primary" />
                      <span>Service premium</span>
                    </div>

                    <div className="absolute bottom-6 left-6 right-6">
                      <div className="text-white text-2xl md:text-3xl font-display font-bold mb-3">
                        {service.title}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {service.highlights.map((highlight) => (
                          <span
                            key={highlight}
                            className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-white/90 text-xs backdrop-blur-md"
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto"
          >
            <Handshake className="w-16 h-16 text-white mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-6">
              Besoin d'un Service Sur Mesure ?
            </h2>
            <p className="text-white/80 text-lg mb-8">
              Contactez-nous pour discuter de vos besoins spécifiques. Notre équipe est là pour vous accompagner.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-primary rounded-lg font-bold hover:bg-white/90 transition-all duration-300"
              >
                Nous Contacter
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default ServicesPage;