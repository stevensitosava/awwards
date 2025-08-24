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
    honeypot: '',
  });
  const [isFormValid, setIsFormValid] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const { name, email, message } = formData;
    setIsFormValid(name.trim() !== '' && email.trim() !== '' && message.trim() !== '');
  }, [formData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  useGSAP(() => {
    const section = document.querySelector('.contact-section');
    const letters = gsap.utils.toArray<HTMLElement>('.section-title .letter');
    const intro = document.querySelector('.contact-intro');
    const form = document.querySelector('.contact-form');
    const icon = document.querySelector('.contact-icon');

    if (!section || letters.length === 0 || !intro || !form) return;

    // 🔹 Animación de título sensible al scroll
    gsap.fromTo(letters,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.05,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 85%',
          end: 'top 60%',
          scrub: 1,
        }
      }
    );

    // 🎯 Hover en letras del título
    letters.forEach(letter => {
      letter.addEventListener('mouseenter', () => {
        gsap.to(letter, {
          scale: 1.25,
          duration: 0.4,
          ease: "elastic.out(1, 0.4)"
        });
      });
      letter.addEventListener('mouseleave', () => {
        gsap.to(letter, {
          scale: 1,
          duration: 0.4,
          ease: "elastic.out(1, 0.4)"
        });
      });
    });

    // 🔹 Animación de intro y formulario
    gsap.from([intro, form], {
      opacity: 0,
      y: 30,
      stagger: 0.1,
      ease: 'power2.out',
      duration: 1.2,
      scrollTrigger: {
        trigger: section,
        start: 'top 80%',
        end: 'top 50%',
        scrub: 1,
      }
    });

    // 🎯 Parallax dinámico en icono
    if (icon) {
      icon.addEventListener("mousemove", ((e: MouseEvent) => {
        const rect = icon.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateY = ((x - centerX) / centerX) * 10;
        const rotateX = -((y - centerY) / centerY) * 10;

        gsap.to(icon, {
          rotationY: rotateY,
          rotationX: rotateX,
          scale: 1.05,
          transformPerspective: 1000,
          ease: "power2.out",
          duration: 0.3
        });
      }) as EventListener);

      icon.addEventListener("mouseleave", (() => {
        gsap.to(icon, {
          rotationY: 0,
          rotationX: 0,
          scale: 1,
          duration: 0.6,
          ease: "power3.out"
        });
      }) as EventListener);
    }
  }, []);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isFormValid || isSubmitting) return;

    if (formData.honeypot) return;

    setIsSubmitting(true);

    const button = event.currentTarget.querySelector('.submit-btn');
    const buttonText = event.currentTarget.querySelector('.button-text');
    const buttonLoader = event.currentTarget.querySelector('.button-loader');

    const tl = gsap.timeline();
    tl.to(buttonText, { y: -20, opacity: 0, duration: 0.3, ease: 'power2.in' })
      .set(button, { width: '60px' })
      .fromTo(buttonLoader, { opacity: 0 }, { opacity: 1, duration: 0.2 });

    const correoDestino = "srssdesing@gmail.com";
    const asunto = `Nuevo mensaje de ${formData.name}`;
    const cuerpo = `Nombre: ${formData.name}\nEmail: ${formData.email}\nMensaje: ${formData.message}`;
    const url = `https://script.google.com/macros/s/AKfycbwY7Wte1jiWPJ3EnMw4tOnEep3CMljOcMPz9DX4gWYwC6Kc8pKXU_yPa0eTunMF-2Ob/exec?to=${correoDestino}&subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;

    try {
      const response = await fetch(url);
      const data = await response.json();

      if (data.result === "success") {
        const resultIcon = '.success-icon';
        const resultColor = '#34d399';

        tl.to(buttonLoader, { opacity: 0, duration: 0.2 })
          .to(button, { backgroundColor: resultColor, duration: 0.3 })
          .fromTo(resultIcon, { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(1.7)' });

        gsap.delayedCall(2, () => {
          tl.reverse().then(() => {
            gsap.set(button, { clearProps: 'all' });
            setIsSubmitting(false);
            setFormData({ name: '', email: '', message: '', honeypot: '' });
          });
        });
      } else throw new Error('Submission failed');
    } catch (error) {
      console.error("Error:", error);
      const resultIcon = '.error-icon';
      const resultColor = '#f87171';

      tl.to(buttonLoader, { opacity: 0, duration: 0.2 })
        .to(button, { backgroundColor: resultColor, duration: 0.3 })
        .fromTo(resultIcon, { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(1.7)' });

      gsap.delayedCall(2, () => {
        tl.reverse().then(() => {
          gsap.set(button, { clearProps: 'all' });
          setIsSubmitting(false);
        });
      });
    }
  };

  return (
    <section id="contacto" className="contact-section">
      <h2 className="section-title">
        {"Contact me".split("").map((char, index) => (
          <span key={index} className="letter">{char === " " ? "\u00A0" : char}</span>
        ))}
      </h2>
      <p className="contact-intro">Do you have a project in mind? Let's talk about it.</p>

      <form className="contact-form" onSubmit={handleSubmit} noValidate>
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
