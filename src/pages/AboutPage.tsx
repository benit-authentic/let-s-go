import { motion } from "framer-motion";
import Layout from "@/components/layout/Layout";
import { CheckCircle, Target, Eye, Heart, Award, Users, Clock } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

const values = [
  { icon: Award, title: "Efficacité", description: "Des solutions rapides et adaptées à chaque situation" },
  { icon: Heart, title: "Fiabilité", description: "Un service sérieux et sécurisé pour votre tranquillité" },
  { icon: Eye, title: "Transparence", description: "Une communication claire et honnête en permanence" },
  { icon: Users, title: "Engagement", description: "Un réel investissement pour chaque client" },
];

const AboutPage = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-foreground text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
            className="max-w-3xl mx-auto text-center"
          >
            <motion.span 
              className="inline-block px-4 py-2 bg-primary/20 text-primary rounded-full text-sm font-medium mb-6"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2, type: "spring", stiffness: 200 }}
            >
              À Propos de Nous
            </motion.span>
            <motion.h1 
              className="text-4xl md:text-5xl font-display font-bold mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              Découvrez <motion.span 
                className="text-primary"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.5, type: "spring" }}
              >
                EDOU SERVICE
              </motion.span>
            </motion.h1>
            <motion.p 
              className="text-xl text-white/80"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              Plus de 10 ans d'expertise immobilière au service de nos clients à Lomé
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* History Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -60, scale: 0.9 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, type: "spring", stiffness: 80 }}
            >
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
                Notre <span className="text-primary">Histoire</span>
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                EDOU SERVICE est une entreprise spécialisée dans l'immobilier et la gestion locative, 
                basée à Lomé. Elle est née d'un constat simple : de nombreux propriétaires et locataires 
                rencontrent des difficultés liées à la gestion des biens immobiliers, au manque de 
                transparence, au suivi des loyers et à l'accompagnement professionnel.
              </p>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Face à cette réalité, EDOU SERVICE a été créée en <strong className="text-primary">2013</strong> pour 
                proposer une solution fiable, moderne et accessible, mettant le client au centre de chaque action.
              </p>
              <motion.div 
                className="flex items-center gap-4 p-4 bg-primary/10 rounded-xl"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                whileHover={{ scale: 1.05 }}
              >
                <motion.div
                  initial={{ rotate: -180, scale: 0 }}
                  whileInView={{ rotate: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.5, type: "spring" }}
                >
                  <Clock className="w-12 h-12 text-primary" />
                </motion.div>
                <div>
                  <div className="text-2xl font-bold text-foreground">Depuis 2013</div>
                  <div className="text-muted-foreground">Au service de l'immobilier à Lomé</div>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 60, scale: 0.9, rotateY: -15 }}
              whileInView={{ opacity: 1, x: 0, scale: 1, rotateY: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.2, type: "spring", stiffness: 80 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="bg-secondary p-10 rounded-3xl"
            >
              <h3 className="text-2xl font-display font-bold text-foreground mb-6">Qui Sommes-Nous ?</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Nous sommes une équipe dynamique de professionnels passionnés par l'immobilier et le service client. 
                Notre rôle est d'accompagner aussi bien les propriétaires que les locataires dans toutes les démarches 
                liées à la gestion et à la recherche de biens immobiliers.
              </p>
              <p className="text-muted-foreground leading-relaxed italic border-l-4 border-primary pl-4">
                "Chez EDOU SERVICE, nous croyons qu'un bon accompagnement immobilier repose sur la confiance, 
                la communication et la rigueur professionnelle."
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-card p-10 rounded-3xl shadow-card"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-display font-bold text-foreground mb-4">Notre Mission</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Simplifier l'immobilier pour nos clients en leur offrant :
              </p>
              <ul className="space-y-3">
                {[
                  "Une gestion locative efficace",
                  "Un suivi rigoureux des biens",
                  "Un accompagnement personnalisé",
                  "Une relation basée sur la transparence",
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="bg-primary text-primary-foreground p-10 rounded-3xl"
            >
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6">
                <Eye className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-display font-bold mb-4">Notre Vision</h3>
              <p className="text-white/90 leading-relaxed">
                Devenir une référence incontournable de la gestion immobilière à Lomé et au Togo, 
                reconnue pour son sérieux, son professionnalisme et sa capacité à innover dans le 
                secteur immobilier.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              Nos <span className="text-primary">Valeurs</span>
            </h2>
            <p className="text-muted-foreground">
              Les principes qui guident chacune de nos actions
            </p>
          </motion.div>

          {/* Values Grid - Desktop */}
          <div className="hidden md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="bg-card p-8 rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-300 text-center"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <value.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">{value.title}</h3>
                <p className="text-muted-foreground text-sm">{value.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Values Carousel - Mobile */}
          <div className="md:hidden">
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              plugins={[
                Autoplay({
                  delay: 2000,
                  stopOnInteraction: false,
                }),
              ]}
              className="w-full"
            >
              <CarouselContent className="-ml-4">
                {values.map((value, index) => (
                  <CarouselItem key={index} className="pl-4">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4 }}
                      className="bg-card p-8 rounded-2xl shadow-card text-center"
                    >
                      <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                        <value.icon className="w-8 h-8 text-primary" />
                      </div>
                      <h3 className="text-xl font-semibold text-foreground mb-3">{value.title}</h3>
                      <p className="text-muted-foreground text-sm">{value.description}</p>
                    </motion.div>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </div>
        </div>
      </section>

      {/* Trust Message */}
      <section className="py-20 bg-foreground text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-8">
              Message de <span className="text-primary">Confiance</span>
            </h2>
            <p className="text-2xl text-white/90 leading-relaxed italic">
              "Chez EDOU SERVICE, votre bien immobilier est géré avec sérieux, transparence et professionnalisme. 
              Nous transformons vos projets immobiliers en réalité."
            </p>
            <div className="mt-8 text-primary font-semibold">
              — L'équipe EDOU SERVICE
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default AboutPage;