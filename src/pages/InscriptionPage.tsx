import { useState } from "react";
import { motion } from "framer-motion";
import Layout from "@/components/layout/Layout";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle, Send, MessageCircle, Shield, Clock, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import emailjs from "@emailjs/browser";
import { EMAILJS_CONFIG, CONTACT_EMAIL, WHATSAPP_NUMBER, isEmailJSConfigured } from "@/lib/emailjs-config";

const formSchema = z.object({
  nom: z.string().min(2, "Le nom est requis"),
  prenom: z.string().min(2, "Le prénom est requis"),
  telephone: z.string().min(8, "Le numéro de téléphone est requis"),
  email: z.string().email("Email invalide"),
  service: z.string().min(1, "Veuillez sélectionner un service"),
  message: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

const services = [
  "Gestion locative",
  "Recherche de logement",
  "Accompagnement immobilier",
  "Suivi des loyers",
  "Conseil immobilier",
  "Autre",
];

const benefits = [
  { icon: Shield, text: "Données sécurisées" },
  { icon: Clock, text: "Réponse sous 24h" },
  { icon: MessageCircle, text: "Support WhatsApp" },
  { icon: Mail, text: "Confirmation par email" },
];

const InscriptionPage = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [selectedService, setSelectedService] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: FormData) => {
    try {
      // 1. Envoi par Email via EmailJS (si configuré)
      if (isEmailJSConfigured()) {
        try {
          await emailjs.send(
            EMAILJS_CONFIG.serviceId,
            EMAILJS_CONFIG.templates.inscription,
            {
              nom: data.nom,
              prenom: data.prenom,
              telephone: data.telephone,
              email: data.email,
              service: data.service,
              message: data.message || "Aucun message",
              to_email: CONTACT_EMAIL,
            },
            EMAILJS_CONFIG.publicKey
          );
          console.log("Email envoyé avec succès");
        } catch (emailError) {
          console.error("Erreur d'envoi email:", emailError);
          toast.warning("Email non envoyé, mais la demande sera transmise par WhatsApp");
        }
      } else {
        console.warn("EmailJS non configuré - consultez .env.example");
      }

      // 2. Redirection vers WhatsApp avec message pré-rempli
      const whatsappMessage = `Nouvelle inscription EDOU SERVICE:%0A%0ANom: ${data.nom}%0APrénom: ${data.prenom}%0ATéléphone: ${data.telephone}%0AEmail: ${data.email}%0AService: ${data.service}%0AMessage: ${data.message || "Aucun message"}`;
      
      // Petit délai pour laisser l'email partir
      await new Promise((resolve) => setTimeout(resolve, 500));
      
      // Ouverture WhatsApp
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`, "_blank");
      
      // Affichage du succès
      setIsSubmitted(true);
      const successMessage = isEmailJSConfigured() 
        ? "Inscription envoyée par email et WhatsApp !"
        : "Inscription envoyée par WhatsApp !";
      toast.success(successMessage);
      reset();
      setSelectedService("");
    } catch (error) {
      console.error("Erreur lors de l'inscription:", error);
      toast.error("Une erreur est survenue. Veuillez réessayer.");
    }
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-foreground text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
            className="max-w-3xl mx-auto text-center"
          >
            <span className="inline-block px-4 py-2 bg-primary/20 text-primary rounded-full text-sm font-medium mb-6">
              Inscription
            </span>
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">
              Rejoignez <span className="text-primary">EDOU SERVICE</span>
            </h1>
            <p className="text-xl text-white/80">
              Inscrivez-vous pour bénéficier de nos services immobiliers professionnels
            </p>
          </motion.div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="bg-card p-8 md:p-10 rounded-3xl shadow-card">
                <h2 className="text-2xl font-display font-bold text-foreground mb-6">
                  Formulaire d'Inscription
                </h2>

                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="w-10 h-10 text-green-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground mb-4">
                      Inscription Réussie !
                    </h3>
                    <p className="text-muted-foreground mb-6">
                      Nous avons bien reçu votre demande. Notre équipe vous contactera très bientôt.
                    </p>
                    <Button
                      onClick={() => setIsSubmitted(false)}
                      variant="outline"
                    >
                      Nouvelle inscription
                    </Button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="nom">Nom *</Label>
                        <Input
                          id="nom"
                          placeholder="Votre nom"
                          {...register("nom")}
                          className={errors.nom ? "border-destructive" : ""}
                        />
                        {errors.nom && (
                          <p className="text-sm text-destructive">{errors.nom.message}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="prenom">Prénom *</Label>
                        <Input
                          id="prenom"
                          placeholder="Votre prénom"
                          {...register("prenom")}
                          className={errors.prenom ? "border-destructive" : ""}
                        />
                        {errors.prenom && (
                          <p className="text-sm text-destructive">{errors.prenom.message}</p>
                        )}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="telephone">Téléphone *</Label>
                      <Input
                        id="telephone"
                        type="tel"
                        placeholder="+228 XX XX XX XX"
                        {...register("telephone")}
                        className={errors.telephone ? "border-destructive" : ""}
                      />
                      {errors.telephone && (
                        <p className="text-sm text-destructive">{errors.telephone.message}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="votre@email.com"
                        {...register("email")}
                        className={errors.email ? "border-destructive" : ""}
                      />
                      {errors.email && (
                        <p className="text-sm text-destructive">{errors.email.message}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label>Service recherché *</Label>
                      <Select
                        onValueChange={(value) => {
                          setSelectedService(value);
                          setValue("service", value);
                        }}
                        value={selectedService}
                      >
                        <SelectTrigger className={errors.service ? "border-destructive" : ""}>
                          <SelectValue placeholder="Sélectionnez un service" />
                        </SelectTrigger>
                        <SelectContent>
                          {services.map((service) => (
                            <SelectItem key={service} value={service}>
                              {service}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      {errors.service && (
                        <p className="text-sm text-destructive">{errors.service.message}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Message (optionnel)</Label>
                      <Textarea
                        id="message"
                        placeholder="Décrivez votre besoin..."
                        rows={4}
                        {...register("message")}
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full py-6 text-lg font-semibold"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        "Envoi en cours..."
                      ) : (
                        <>
                          <Send className="w-5 h-5 mr-2" />
                          Envoyer mon inscription
                        </>
                      )}
                    </Button>
                  </form>
                )}
              </div>
            </motion.div>

            {/* Info Panel */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-8"
            >
              <div className="bg-primary text-primary-foreground p-8 md:p-10 rounded-3xl">
                <h3 className="text-2xl font-display font-bold mb-4">
                  Pourquoi nous choisir ?
                </h3>
                <p className="text-white/80 mb-6">
                  En vous inscrivant chez EDOU SERVICE, vous bénéficiez d'un accompagnement 
                  personnalisé et professionnel pour tous vos projets immobiliers.
                </p>
                <ul className="space-y-4">
                  {[
                    "Plus de 10 ans d'expérience",
                    "Équipe professionnelle et réactive",
                    "Transparence totale",
                    "Suivi personnalisé",
                  ].map((item, index) => (
                    <li key={index} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-secondary p-6 rounded-2xl flex items-center gap-4"
                  >
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                      <benefit.icon className="w-6 h-6 text-primary" />
                    </div>
                    <span className="font-medium text-foreground">{benefit.text}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default InscriptionPage;