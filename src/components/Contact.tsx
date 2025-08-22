// src/components/Contact.tsx

import React, { useState, useEffect } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Contact.css';

gsap.registerPlugin(ScrollTrigger);

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    honeypot: '', // Campo oculto para prevención de spam
  });
  const [isFormValid, setIsFormValid] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Valida el formulario cada vez que los datos cambian
  useEffect(() => {
    const { name, email, message } = formData;
    setIsFormValid(name.trim() !== '' && email.trim() !== '' && message.trim() !== '');
  }, [formData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  useGSAP(() => {
    // Animación de entrada para la sección
    const section = document.querySelector('.contact-section');
    gsap.from(section, {
      opacity: 0,
      y: 100,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: section,
        start: 'top 85%',
        end: 'top 50%',
        scrub: 1,
      }
    });
  }, []);

   // --- LÓGICA DE ENVÍO ACTUALIZADA ---
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isFormValid || isSubmitting) return;

    // Spam check
    if (formData.honeypot) {
      console.log('Spam detected!');
      return;
    }
    
    setIsSubmitting(true);
    
    const button = event.currentTarget.querySelector('.submit-btn');
    const buttonText = event.currentTarget.querySelector('.button-text');
    const buttonLoader = event.currentTarget.querySelector('.button-loader');
    
    const tl = gsap.timeline();

    // 1. Start button loading animation
    tl.to(buttonText, { y: -20, opacity: 0, duration: 0.3, ease: 'power2.in' })
      .set(button, { width: '60px' })
      .fromTo(buttonLoader, { opacity: 0 }, { opacity: 1, duration: 0.2 });

    // 2. Prepare data and URL for Google Apps Script
    const correoDestino = "srssdesing@gmail.com";
    const asunto = `Nuevo mensaje de ${formData.name}`;
    const cuerpo = `Nombre: ${formData.name}\nEmail: ${formData.email}\nMensaje: ${formData.message}`;
    const url = `https://script.google.com/macros/s/AKfycbwY7Wte1jiWPJ3EnMw4tOnEep3CMljOcMPz9DX4gWYwC6Kc8pKXU_yPa0eTunMF-2Ob/exec?to=${correoDestino}&subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;

    try {
      // 3. Perform the actual fetch request
      const response = await fetch(url);
      const data = await response.json();

      if (data.result === "success") {
        // SUCCESS ANIMATION
        const resultIcon = '.success-icon';
        const resultColor = '#34d399';
        
        tl.to(buttonLoader, { opacity: 0, duration: 0.2 })
          .to(button, { backgroundColor: resultColor, duration: 0.3 })
          .fromTo(resultIcon, { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(1.7)' });
        
        gsap.delayedCall(2, () => {
          tl.reverse().then(() => {
            gsap.set(button, { clearProps: 'all' });
            setIsSubmitting(false);
            setFormData({ name: '', email: '', message: '', honeypot: '' }); // Clear form on success
          });
        });

      } else {
        // ERROR ANIMATION
        throw new Error('Submission failed');
      }
    } catch (error) {
      console.error("Error:", error);
      // ERROR ANIMATION
      const resultIcon = '.error-icon';
      const resultColor = '#f87171';
      
      tl.to(buttonLoader, { opacity: 0, duration: 0.2 })
        .to(button, { backgroundColor: resultColor, duration: 0.3 })
        .fromTo(resultIcon, { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(1.7)' });
        
      gsap.delayedCall(2, () => {
        tl.reverse().then(() => {
          gsap.set(button, { clearProps: 'all' });
          setIsSubmitting(false); // Let user try again
        });
      });
    }
  };

  return (
    <section id="contacto" className="contact-section">
      <h2 className="section-title">Contact me</h2>
      <p className="contact-intro">Do you have a project in mind? Let's talk about it.</p>
      
      <form className="contact-form" onSubmit={handleSubmit} noValidate>
        {/* Your form fields remain the same */}
        <input type="text" name="honeypot" className="honeypot-field" onChange={handleChange} autoComplete="off" />
        <div className="form-group">
          <input type="text" id="name" name="name" className="form-input" placeholder=" " value={formData.name} onChange={handleChange} required />
          <label htmlFor="name" className="form-label">Name</label>
        </div>
        <div className="form-group">
          <input type="email" id="email" name="email" className="form-input" placeholder=" " value={formData.email} onChange={handleChange} required />
          <label htmlFor="email" className="form-label">Email</label>
        </div>
        <div className="form-group">
          <textarea id="message" name="message" className="form-input" placeholder=" " value={formData.message} onChange={handleChange} required></textarea>
          <label htmlFor="message" className="form-label">Your message...</label>
        </div>
        
        <button type="submit" className="submit-btn" disabled={!isFormValid || isSubmitting}>
          <div className="button-content">
            <span className="button-text">{isSubmitting ? '' : 'Send Message'}</span>
            <div className="button-loader"></div>
            <svg className="feedback-icon success-icon" viewBox="0 0 24 24"><path d="M9 16.17l-4.17-4.17-1.42 1.41 5.59 5.59 12-12-1.41-1.41z"/></svg>
            <svg className="feedback-icon error-icon" viewBox="0 0 24 24"><path d="M19 6.41l-1.41-1.41-5.59 5.59-5.59-5.59-1.41 1.41 5.59 5.59-5.59 5.59 1.41 1.41 5.59-5.59 5.59 5.59 1.41-1.41-5.59-5.59z"/></svg>
          </div>
        </button>
      </form>
    </section>
  );
};

export default Contact;