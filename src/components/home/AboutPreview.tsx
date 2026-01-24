import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { CheckCircle, ArrowRight } from "lucide-react";

const values = [
  "Efficacité : solutions rapides et adaptées",
  "Fiabilité : service sérieux et sécurisé",
  "Transparence : communication claire et honnête",
  "Professionnalisme : rigueur et qualité",
];

const AboutPreview = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -60, scale: 0.95 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, type: "spring", stiffness: 80 }}
          >
            <span className="inline-block px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
              Qui Sommes-Nous
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
              Plus de 10 Ans d'Expertise
              <br />
              <span className="text-primary">Immobilière à Lomé</span>
            </h2>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Depuis 2013, EDOU SERVICE accompagne propriétaires et locataires dans toutes les 
              démarches liées à la gestion et à la recherche de biens immobiliers. Notre mission 
              est de simplifier l'immobilier pour nos clients.
            </p>
            
            <ul className="space-y-4 mb-8">
              {values.map((value, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -40, scale: 0.8 }}
                  whileInView={{ opacity: 1, x: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ 
                    duration: 0.5, 
                    delay: index * 0.1,
                    type: "spring",
                    stiffness: 120
                  }}
                  whileHover={{ x: 10, scale: 1.05 }}
                  className="flex items-center gap-3"
                >
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + 0.1, type: "spring" }}
                  >
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  </motion.div>
                  <span className="text-foreground">{value}</span>
                </motion.li>
              ))}
            </ul>

            <Link
              to="/a-propos"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all duration-300"
            >
              En savoir plus
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>

          {/* Right Content - Stats Cards */}
          <motion.div
            initial={{ opacity: 0, x: 60, scale: 0.9 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, type: "spring", stiffness: 80 }}
            className="grid grid-cols-2 gap-6"
          >
            {[
              { value: "2013", label: "Année de fondation", delay: 0 },
              { value: "500+", label: "Biens gérés", delay: 0.1 },
              { value: "100%", label: "Clients satisfaits", delay: 0.2 },
              { value: "24/7", label: "Support disponible", delay: 0.3 },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.6, rotateY: -30 }}
                whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 0.6, 
                  delay: 0.3 + stat.delay,
                  type: "spring",
                  stiffness: 150
                }}
                whileHover={{ scale: 1.1, rotate: 2, y: -8 }}
                className={`p-8 rounded-2xl text-center ${
                  index % 2 === 0 ? "bg-primary text-primary-foreground" : "bg-secondary"
                }`}
              >
                <div className={`text-4xl font-bold mb-2 ${index % 2 === 0 ? "" : "text-primary"}`}>
                  {stat.value}
                </div>
                <div className={`text-sm ${index % 2 === 0 ? "text-white/80" : "text-muted-foreground"}`}>
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutPreview;