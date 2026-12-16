import { useState } from "react";
import { motion } from "framer-motion";
import Layout from "@/components/layout/Layout";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { 
  Phone, 
  Mail, 
  MapPin, 
  MessageCircle, 
  Clock, 
  Send,
  Facebook,
  Instagram,
  CheckCircle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import emailjs from "@emailjs/browser";
import { EMAILJS_CONFIG, CONTACT_EMAIL, WHATSAPP_NUMBER, isEmailJSConfigured } from "@/lib/emailjs-config";

const formSchema = z.object({
  nom: z.string().min(2, "Le nom est requis"),
  email: z.string().email("Email invalide"),
  message: z.string().min(10, "Le message doit contenir au moins 10 caractères"),
});

type FormData = z.infer<typeof formSchema>;

const contactInfo = [
  {
    icon: Phone,
    title: "Téléphone",
    content: "+228 92 68 85 09",
    href: "tel:+22892688509",
    description: "Appelez-nous directement",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    content: "+228 92 68 85 09",
    href: "https://wa.me/+22892688509",
    description: "Chattez avec nous",
  },
  {
    icon: Mail,
    title: "Email",
    content: "benedouhsewa@gmail.com",
    href: "mailto:benedouhsewa@gmail.com",
    description: "Envoyez-nous un email",
  },
  {
    icon: MapPin,
    title: "Adresse",
    content: "Lomé, Togo",
    href: "#",
    description: "Visitez nos bureaux",
  },
];

const ContactPage = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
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
            EMAILJS_CONFIG.templates.contact,
            {
              nom: data.nom,
              email: data.email,
              message: data.message,
              to_email: CONTACT_EMAIL,
            },
            EMAILJS_CONFIG.publicKey
          );
          console.log("Email de contact envoyé avec succès");
        } catch (emailError) {
          console.error("Erreur d'envoi email:", emailError);
          toast.warning("Email non envoyé, mais la demande sera transmise par WhatsApp");
        }
      } else {
        console.warn("EmailJS non configuré - consultez .env.example");
      }

      // 2. Redirection vers WhatsApp
      const whatsappMessage = `Nouveau message de contact:%0A%0ANom: ${data.nom}%0AEmail: ${data.email}%0AMessage: ${data.message}`;
      
      await new Promise((resolve) => setTimeout(resolve, 500));
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`, "_blank");
      
      setIsSubmitted(true);
      const successMessage = isEmailJSConfigured()
        ? "Message envoyé par email et WhatsApp !"
        : "Message envoyé par WhatsApp !";
      toast.success(successMessage);
      reset();
    } catch (error) {
      console.error("Erreur lors de l'envoi:", error);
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
              Contact
            </span>
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">
              Contactez <span className="text-primary">EDOU SERVICE</span>
            </h1>
            <p className="text-xl text-white/80">
              Notre équipe est disponible pour répondre à toutes vos questions
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-3xl font-display font-bold text-foreground mb-4">
                  Nos Coordonnées
                </h2>
                <p className="text-muted-foreground">
                  Plusieurs moyens pour nous joindre. Choisissez celui qui vous convient le mieux.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {contactInfo.map((info, index) => (
                  <motion.a
                    key={index}
                    href={info.href}
                    target={info.href.startsWith("http") ? "_blank" : undefined}
                    rel={info.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ y: -5 }}
                    className="bg-card p-6 rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-300 block"
                  >
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                      <info.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-semibold text-foreground mb-1">{info.title}</h3>
                    <p className="text-primary font-medium mb-1">{info.content}</p>
                    <p className="text-sm text-muted-foreground">{info.description}</p>
                  </motion.a>
                ))}
              </div>

              {/* Working Hours */}
              <div className="bg-secondary p-8 rounded-3xl">
                <div className="flex items-center gap-4 mb-4">
                  <Clock className="w-8 h-8 text-primary" />
                  <h3 className="text-xl font-display font-bold text-foreground">
                    Horaires d'ouverture
                  </h3>
                </div>
                <div className="space-y-2 text-muted-foreground">
                  <div className="flex justify-between">
                    <span>Lundi - Vendredi</span>
                    <span className="font-medium text-foreground">8h00 - 18h00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Samedi</span>
                    <span className="font-medium text-foreground">9h00 - 14h00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Dimanche</span>
                    <span className="font-medium text-foreground">Fermé</span>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div>
                <h3 className="text-xl font-display font-bold text-foreground mb-4">
                  Suivez-nous
                </h3>
                <div className="flex gap-4">
                  <a
                    href="#"
                    className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                  >
                    <Facebook className="w-5 h-5" />
                  </a>
                  <a
                    href="#"
                    className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                  >
                    <Instagram className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="bg-card p-8 md:p-10 rounded-3xl shadow-card">
                <h2 className="text-2xl font-display font-bold text-foreground mb-6">
                  Envoyez-nous un message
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
                      Message Envoyé !
                    </h3>
                    <p className="text-muted-foreground mb-6">
                      Nous vous répondrons dans les plus brefs délais.
                    </p>
                    <Button
                      onClick={() => setIsSubmitted(false)}
                      variant="outline"
                    >
                      Envoyer un autre message
                    </Button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="nom">Nom complet *</Label>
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
                      <Label htmlFor="message">Message *</Label>
                      <Textarea
                        id="message"
                        placeholder="Comment pouvons-nous vous aider ?"
                        rows={6}
                        {...register("message")}
                        className={errors.message ? "border-destructive" : ""}
                      />
                      {errors.message && (
                        <p className="text-sm text-destructive">{errors.message.message}</p>
                      )}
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
                          Envoyer le message
                        </>
                      )}
                    </Button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="h-96 bg-secondary">
        <div className="h-full flex items-center justify-center">
          <div className="text-center">
            <MapPin className="w-16 h-16 text-primary mx-auto mb-4" />
            <h3 className="text-2xl font-display font-bold text-foreground mb-2">
              Lomé, Togo
            </h3>
            <p className="text-muted-foreground">
              Zone d'intervention : Lomé et environs
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default ContactPage;