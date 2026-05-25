import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Loader2 } from 'lucide-react';
import emailjs from '@emailjs/browser';
import confetti from 'canvas-confetti';
import Toast from '../components/Toast';

export default function Contact() {
  const formRef = useRef(null);
  
  // State variables
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ message: '', type: 'success' });

  // Input Handlers
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Form Validation helper
  const validateForm = () => {
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      setToast({ message: 'Name must be at least 2 characters long.', type: 'error' });
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      setToast({ message: 'Please enter a valid email address.', type: 'error' });
      return false;
    }
    if (!formData.subject.trim() || formData.subject.trim().length < 3) {
      setToast({ message: 'Subject must be at least 3 characters long.', type: 'error' });
      return false;
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      setToast({ message: 'Message must be at least 10 characters long.', type: 'error' });
      return false;
    }
    return true;
  };

  // Form Submission
  const handleSubmit = (e) => {
    e.preventDefault();

    // 1. Validation
    if (!validateForm()) return;

    // 2. Spam Cooldown Protection (60s Limit)
    const cooldownPeriod = 60 * 1000;
    const lastSentTime = localStorage.getItem('last_email_sent_time');
    if (lastSentTime) {
      const timeElapsed = Date.now() - parseInt(lastSentTime, 10);
      if (timeElapsed < cooldownPeriod) {
        const secondsLeft = Math.ceil((cooldownPeriod - timeElapsed) / 1000);
        setToast({ 
          message: `Please wait ${secondsLeft} seconds before sending another message.`, 
          type: 'error' 
        });
        return;
      }
    }

    setLoading(true);

    // 3. EmailJS Service call
    // Set up template parameter dictionary mapping form values
    const templateParams = {
      from_name: formData.name,
      reply_to: formData.email,
      from_email: formData.email,
      email: formData.email,
      subject: formData.subject,
      message: formData.message,
      to_name: 'Vishnu Vardhan Nannamuri'
    };

    emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      templateParams,
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    )
    .then((response) => {
      // 4. Success State Handlers
      setLoading(false);
      setToast({ message: 'Message sent successfully! I will reach out soon.', type: 'success' });
      
      // Save timestamp to prevent spam
      localStorage.setItem('last_email_sent_time', Date.now().toString());
      
      // Trigger particles celebration
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#3B82F6', '#06B6D4', '#F8FAFC']
      });

      // Reset Form fields
      setFormData({ name: '', email: '', subject: '', message: '' });
    })
    .catch((error) => {
      // 5. Failure State Handlers
      setLoading(false);
      console.error('EmailJS Error:', error);
      setToast({ 
        message: 'Could not send message. Please verify your EmailJS setup.', 
        type: 'error' 
      });
    });
  };

  return (
    <section id="contact" className="relative py-24 md:py-32 bg-luxury-bg border-b border-luxury-border">
      {/* Glow Blob */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-luxury-blue/5 blur-[120px] pointer-events-none" />

      {/* Toast Alert */}
      <Toast 
        message={toast.message} 
        type={toast.type} 
        onClose={() => setToast({ message: '', type: 'success' })} 
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16 md:mb-20">
          <p className="font-sans text-xs font-bold tracking-widest text-luxury-blue uppercase mb-3">
            Let's Collaborate
          </p>
          <h2 className="font-sans text-3xl md:text-5xl font-extrabold text-luxury-text tracking-tight">
            Get In Touch
          </h2>
          <div className="h-1 bg-gradient-to-r from-luxury-blue to-luxury-cyan mx-auto mt-4 rounded-full w-20" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Contact details */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <h3 className="font-sans text-2xl font-bold text-luxury-text mb-2">
              Let's build something incredible together
            </h3>
            <p className="font-sans text-base text-luxury-muted leading-relaxed mb-8">
              Feel free to drop a message regarding freelance jobs, software engineering projects, or just to say hello. I'll get back to you within 24 hours.
            </p>

            {/* Detail cards */}
            <div className="flex flex-col gap-4">
              
              <a href="https://mail.google.com/mail/?view=cm&fs=1&to=nannamuri.vishnu@gmail.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-5 rounded-2xl glass-panel glass-panel-hover transition-all duration-300 group">
                <div className="p-3.5 rounded-xl bg-luxury-blue/10 text-luxury-blue group-hover:bg-luxury-blue/20 transition-colors">
                  <Mail size={20} className="group-hover:scale-125 group-hover:rotate-12 transition-transform duration-300" />
                </div>
                <div>
                  <h4 className="font-sans text-xs font-bold text-luxury-muted uppercase tracking-wider mb-1">Email Me</h4>
                  <p className="font-sans text-sm font-semibold text-luxury-text group-hover:text-luxury-blue transition-colors">nannamuri.vishnu@gmail.com</p>
                </div>
              </a>

              <a href="tel:+918639062935" className="flex items-center gap-4 p-5 rounded-2xl glass-panel glass-panel-hover transition-all duration-300 group">
                <div className="p-3.5 rounded-xl bg-luxury-blue/10 text-luxury-blue group-hover:bg-luxury-blue/20 transition-colors">
                  <Phone size={20} className="group-hover:scale-125 group-hover:rotate-12 transition-transform duration-300" />
                </div>
                <div>
                  <h4 className="font-sans text-xs font-bold text-luxury-muted uppercase tracking-wider mb-1">Call Me</h4>
                  <p className="font-sans text-sm font-semibold text-luxury-text group-hover:text-luxury-blue transition-colors">+91-8639062935</p>
                </div>
              </a>

              <div className="flex items-center gap-4 p-5 rounded-2xl glass-panel glass-panel-hover transition-all duration-300 group">
                <div className="p-3.5 rounded-xl bg-luxury-blue/10 text-luxury-blue group-hover:bg-luxury-blue/20 transition-colors">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="font-sans text-xs font-bold text-luxury-muted uppercase tracking-wider mb-1">Location</h4>
                  <p className="font-sans text-sm font-semibold text-luxury-text">Hyderabad, Telangana, India</p>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Glassmorphism Contact Form */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="p-8 rounded-3xl glass-panel shadow-2xl relative overflow-hidden"
            >
              {/* Form background light helper */}
              <div className="absolute -left-20 -bottom-20 w-40 h-40 bg-luxury-blue/5 rounded-full blur-2xl pointer-events-none" />

              <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-6 relative z-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name field */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="font-sans text-xs font-bold text-luxury-muted uppercase tracking-widest pl-1">Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      disabled={loading}
                      className="w-full bg-luxury-bg border border-luxury-border focus:border-luxury-blue/50 rounded-xl px-5 py-3.5 text-sm font-medium text-luxury-text placeholder-luxury-muted/40 outline-none transition-all duration-300 focus:shadow-[0_0_15px_rgba(37,99,235,0.1)] focus:bg-luxury-bg"
                    />
                  </div>

                  {/* Email field */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="font-sans text-xs font-bold text-luxury-muted uppercase tracking-widest pl-1">Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      disabled={loading}
                      className="w-full bg-luxury-bg border border-luxury-border focus:border-luxury-blue/50 rounded-xl px-5 py-3.5 text-sm font-medium text-luxury-text placeholder-luxury-muted/40 outline-none transition-all duration-300 focus:shadow-[0_0_15px_rgba(37,99,235,0.1)] focus:bg-luxury-bg"
                    />
                  </div>
                </div>

                {/* Subject field */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="subject" className="font-sans text-xs font-bold text-luxury-muted uppercase tracking-widest pl-1">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Project Inquiry"
                    disabled={loading}
                    className="w-full bg-luxury-bg border border-luxury-border focus:border-luxury-blue/50 rounded-xl px-5 py-3.5 text-sm font-medium text-luxury-text placeholder-luxury-muted/40 outline-none transition-all duration-300 focus:shadow-[0_0_15px_rgba(37,99,235,0.1)] focus:bg-luxury-bg"
                  />
                </div>

                {/* Message field */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="font-sans text-xs font-bold text-luxury-muted uppercase tracking-widest pl-1">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="5"
                    placeholder="Hello Vishnu Vardhan Nannamuri, I would like to discuss..."
                    disabled={loading}
                    className="w-full bg-luxury-bg border border-luxury-border focus:border-luxury-blue/50 rounded-xl px-5 py-3.5 text-sm font-medium text-luxury-text placeholder-luxury-muted/40 outline-none transition-all duration-300 focus:shadow-[0_0_15px_rgba(37,99,235,0.1)] resize-none focus:bg-luxury-bg"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-luxury-blue to-luxury-cyan text-white font-bold text-sm tracking-wider hover:scale-[1.02] hover:brightness-110 active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-luxury-blue/20 disabled:opacity-50 disabled:pointer-events-none"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      SENDING MESSAGE...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      SEND MESSAGE
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
