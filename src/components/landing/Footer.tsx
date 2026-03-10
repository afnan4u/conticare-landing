import { motion } from "framer-motion";
import logo from "@/assets/conticare-logo.png";
import { Phone, Mail, MapPin, ExternalLink } from "lucide-react";

const SOCIALS = [
  { label: "Instagram", href: "https://www.instagram.com/conticare", icon: "instagram" },
  { label: "Facebook", href: "https://www.facebook.com/containerseals", icon: "facebook" },
  { label: "YouTube", href: "https://www.youtube.com/@conticare", icon: "youtube" },
  { label: "Pinterest", href: "https://www.pinterest.com/conticare2025/", icon: "pinterest" },
];

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 sm:px-6 py-14">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <img src={logo} alt="Conticare" className="h-8 brightness-0 invert mb-5" />
            <p className="text-primary-foreground/55 text-sm leading-relaxed mb-6">
              Conticare is a leading manufacturer of high-security bolt seals
              for the logistics, export, and transport industry. Headquartered
              in Chennai, India.
            </p>
            <a
              href="https://conticare.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="no-underline-link inline-flex items-center gap-2 text-highlight text-sm font-semibold hover:brightness-110 hover:gap-3 transition-all duration-300"
            >
              <ExternalLink className="w-4 h-4" />
              Visit Official Website
            </a>
          </motion.div>

          {/* Products */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="font-heading font-bold text-sm uppercase tracking-widest mb-5">Products</h4>
            <ul className="space-y-3 text-primary-foreground/55 text-sm">
              {[
                { label: "Container Security Seals", href: "#products" },
                { label: "Sample Kit", href: "#sample" },
                { label: "Custom Order", href: "#contact" },
              ].map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="hover:text-primary-foreground hover:translate-x-1 inline-block transition-all duration-200">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="font-heading font-bold text-sm uppercase tracking-widest mb-5">Contact</h4>
            <ul className="space-y-4 text-primary-foreground/55 text-sm">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <a href="tel:+919403893315" className="hover:text-primary-foreground transition-colors">+91 94038 93315</a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <a href="mailto:sami@conticare.in" className="hover:text-primary-foreground transition-colors">sami@conticare.in</a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <a href="mailto:support@conticare.in" className="hover:text-primary-foreground transition-colors">support@conticare.in</a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <a
                  href="https://www.google.com/maps/search/Conticare+Chennai+Tamil+Nadu+India"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary-foreground transition-colors underline underline-offset-2 decoration-primary-foreground/30"
                >
                  Chennai, Tamil Nadu, India
                </a>
              </li>
            </ul>

            <div className="mt-6 flex items-center gap-4">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-primary-foreground/10 flex items-center justify-center hover:bg-highlight/20 hover:text-highlight hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
                  aria-label={s.label}
                >
                  {s.icon === "instagram" && (
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                  )}
                  {s.icon === "facebook" && (
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                  )}
                  {s.icon === "youtube" && (
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                  )}
                  {s.icon === "pinterest" && (
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12.04 0C5.797 0 0 4.684 0 10.979c0 4.593 2.76 8.506 6.713 9.99-.093-.845-.177-2.144.037-3.07.193-.83 1.24-5.285 1.24-5.285s-.316-.64-.316-1.586c0-1.484.862-2.592 1.934-2.592.912 0 1.352.685 1.352 1.506 0 .918-.586 2.29-.888 3.562-.252 1.066.534 1.935 1.585 1.935 1.902 0 3.366-2.005 3.366-4.893 0-2.56-1.842-4.353-4.47-4.353-3.044 0-4.832 2.283-4.832 4.64 0 .918.353 1.903.794 2.438a.32.32 0 01.074.306c-.08.337-.258 1.066-.294 1.214-.047.197-.153.24-.355.145-1.327-.62-2.156-2.566-2.156-4.132 0-3.363 2.443-6.455 7.044-6.455 3.696 0 6.57 2.636 6.57 6.16 0 3.67-2.31 6.623-5.518 6.623-1.077 0-2.09-.558-2.436-1.214 0 0-.533 2.03-.663 2.526-.24.924-.888 2.084-1.322 2.792.995.308 2.047.476 3.143.476 6.243 0 11.29-4.684 11.29-10.979C23.999 4.684 18.952 0 12.04 0z"/></svg>
                  )}
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10">
        <div className="container mx-auto px-4 sm:px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-primary-foreground/35 text-sm">
            &copy; {new Date().getFullYear()} Conticare. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;


