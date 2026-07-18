import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, CheckCircle } from 'lucide-react';

const GithubIcon = (props) => (
  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = (props) => (
  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const TwitterIcon = (props) => (
  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

export default function ContactForm() {
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSent(true);
      setFormState({ name: '', email: '', subject: '', message: '' });
      
      // Reset success status after a few seconds
      setTimeout(() => setIsSent(false), 5000);
    }, 1500);
  };

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormState((prev) => ({ ...prev, [id]: value }));
  };

  const socials = [
    { name: 'GitHub', icon: <GithubIcon className="w-5 h-5" />, href: 'https://github.com/fahad' },
    { name: 'LinkedIn', icon: <LinkedinIcon className="w-5 h-5" />, href: 'https://linkedin.com' },
    { name: 'Twitter', icon: <TwitterIcon className="w-5 h-5" />, href: 'https://twitter.com' },
    { name: 'Email', icon: <Mail className="w-5 h-5" />, href: 'mailto:fahad@example.com' },
  ];

  return (
    <section id="contact" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Heading */}
        <div className="flex flex-col mb-16 text-left">
          <span className="text-[var(--accent-color)] text-sm font-semibold uppercase tracking-widest mb-2 font-mono">
            05 / CONTACT
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-white tracking-tight">
            GET IN TOUCH
          </h2>
          <div className="h-1 w-20 bg-[var(--accent-color)] mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Text block - Column span 5 */}
          <div className="lg:col-span-5 text-left space-y-6">
            <h3 className="text-3xl font-extrabold text-white tracking-tight leading-tight">
              Let's create something <br />
              extraordinary together.
            </h3>
            <p className="text-gray-400 font-light leading-relaxed max-w-sm">
              Whether you are looking to hire a contract developer, build a custom interactive web product, or just want to connect, feel free to drop a message.
            </p>

            {/* Social Links with hover-glow */}
            <div className="pt-6">
              <h4 className="text-sm font-bold text-gray-500 font-mono tracking-widest uppercase mb-4">
                CONNECT CHANNELS
              </h4>
              <div className="flex space-x-3">
                {socials.map((soc) => (
                  <a
                    key={soc.name}
                    href={soc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-[var(--accent-color)] hover:text-white transition-all duration-300 hover:shadow-[0_0_15px_var(--accent-color-glow)] text-gray-400 hover-target"
                    aria-label={`Connect via ${soc.name}`}
                  >
                    {soc.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Form Block - Column span 7 */}
          <div className="lg:col-span-7 w-full">
            <div className="glass-card p-8 md:p-10 rounded-3xl border border-white/5 relative">
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Name & Email inputs in row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name Input */}
                  <div className="relative">
                    <input
                      type="text"
                      id="name"
                      required
                      value={formState.name}
                      onChange={handleInputChange}
                      placeholder=" "
                      className="peer w-full bg-white/5 border border-white/10 focus:border-[var(--accent-color)] rounded-2xl px-5 py-4 text-white placeholder-transparent outline-none transition-all duration-300 focus:bg-white/10"
                    />
                    <label
                      htmlFor="name"
                      className="absolute left-5 top-[18px] text-gray-500 pointer-events-none transition-all duration-300 transform -translate-y-[28px] scale-75 origin-[0] peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:-translate-y-[28px] peer-focus:scale-75 peer-focus:text-[var(--accent-color)]"
                    >
                      Your Name
                    </label>
                  </div>

                  {/* Email Input */}
                  <div className="relative">
                    <input
                      type="email"
                      id="email"
                      required
                      value={formState.email}
                      onChange={handleInputChange}
                      placeholder=" "
                      className="peer w-full bg-white/5 border border-white/10 focus:border-[var(--accent-color)] rounded-2xl px-5 py-4 text-white placeholder-transparent outline-none transition-all duration-300 focus:bg-white/10"
                    />
                    <label
                      htmlFor="email"
                      className="absolute left-5 top-[18px] text-gray-500 pointer-events-none transition-all duration-300 transform -translate-y-[28px] scale-75 origin-[0] peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:-translate-y-[28px] peer-focus:scale-75 peer-focus:text-[var(--accent-color)]"
                    >
                      Email Address
                    </label>
                  </div>
                </div>

                {/* Subject Input */}
                <div className="relative">
                  <input
                    type="text"
                    id="subject"
                    required
                    value={formState.subject}
                    onChange={handleInputChange}
                    placeholder=" "
                    className="peer w-full bg-white/5 border border-white/10 focus:border-[var(--accent-color)] rounded-2xl px-5 py-4 text-white placeholder-transparent outline-none transition-all duration-300 focus:bg-white/10"
                  />
                  <label
                    htmlFor="subject"
                    className="absolute left-5 top-[18px] text-gray-500 pointer-events-none transition-all duration-300 transform -translate-y-[28px] scale-75 origin-[0] peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:-translate-y-[28px] peer-focus:scale-75 peer-focus:text-[var(--accent-color)]"
                  >
                    Subject
                  </label>
                </div>

                {/* Message Input */}
                <div className="relative">
                  <textarea
                    id="message"
                    required
                    rows={5}
                    value={formState.message}
                    onChange={handleInputChange}
                    placeholder=" "
                    className="peer w-full bg-white/5 border border-white/10 focus:border-[var(--accent-color)] rounded-2xl px-5 py-4 text-white placeholder-transparent outline-none transition-all duration-300 focus:bg-white/10 resize-none"
                  />
                  <label
                    htmlFor="message"
                    className="absolute left-5 top-[18px] text-gray-500 pointer-events-none transition-all duration-300 transform -translate-y-[28px] scale-75 origin-[0] peer-placeholder-shown:translate-y-0 peer-placeholder-shown:scale-100 peer-focus:-translate-y-[28px] peer-focus:scale-75 peer-focus:text-[var(--accent-color)]"
                  >
                    Your Message
                  </label>
                </div>

                {/* Submit button / success alerts */}
                <div className="flex items-center justify-between">
                  <button
                    type="submit"
                    disabled={isSubmitting || isSent}
                    className="flex items-center justify-center space-x-2 px-8 py-4 rounded-2xl font-bold bg-[var(--accent-color)] text-black transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_20px_var(--accent-color-glow)] disabled:opacity-50 disabled:cursor-not-allowed hover-target"
                  >
                    <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                    <Send className="w-4 h-4" />
                  </button>

                  {isSent && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex items-center space-x-2 text-emerald-400 font-medium text-sm"
                    >
                      <CheckCircle className="w-5 h-5" />
                      <span>Message sent successfully!</span>
                    </motion.div>
                  )}
                </div>

              </form>
            </div>
          </div>
        </div>

        {/* Footer info line */}
        <div className="mt-24 pt-8 border-t border-white/5 text-center text-xs text-gray-500 font-mono">
          © {new Date().getFullYear()} FAHAD ALI KHAN. ALL RIGHTS RESERVED. DESIGNED FOR HIGH IMPACT.
        </div>

      </div>
    </section>
  );
}
