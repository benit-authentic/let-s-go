/**
 * Configuration centralisée pour EmailJS
 * 
 * Les clés sont stockées dans le fichier .env à la racine du projet
 * Voir .env.example pour la structure
 * 
 * Consultez .env.example pour connaître les variables attendues.
 */

// Lecture des variables d'environnement Vite
export const EMAILJS_CONFIG = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_SERVICE_ID",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_PUBLIC_KEY",
  templates: {
    inscription: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_TEMPLATE_ID",
    contact: import.meta.env.VITE_EMAILJS_TEMPLATE_ID_CONTACT || "YOUR_CONTACT_TEMPLATE_ID",
  },
};

// Email de destination pour recevoir les inscriptions et messages
export const CONTACT_EMAIL = import.meta.env.VITE_EMAIL || "benedouhsewa@gmail.com";

// Numéro WhatsApp (format international)
export const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER || "+22892688509";

// Vérifie si EmailJS est configuré
export const isEmailJSConfigured = () => {
  return (
    EMAILJS_CONFIG.serviceId !== "YOUR_SERVICE_ID" &&
    EMAILJS_CONFIG.publicKey !== "YOUR_PUBLIC_KEY" &&
    EMAILJS_CONFIG.templates.inscription !== "YOUR_TEMPLATE_ID" &&
    EMAILJS_CONFIG.templates.contact !== "YOUR_CONTACT_TEMPLATE_ID"
  );
};
