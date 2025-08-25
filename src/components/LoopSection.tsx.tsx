// src/components/LoopSection.tsx
import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./LoopSection.css";

gsap.registerPlugin(ScrollTrigger);

const messages = [
  "🚀 Power your project",
  "💻 Web development pro",
  "🎯 Ideas + results",
  "✨ Your vision in code",
  "🔥 Your project, my focus",
  "📩 Contact me today",
  "🎉 Thank you for visiting",
  "⬇️ Keep scrolling"
];

const LoopSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const section = sectionRef.current;
    const wrapper = wrapperRef.current;
    if (!section || !wrapper) return;

    const totalScroll = wrapper.scrollWidth - window.innerWidth;

    // Timeline principal scroll horizontal
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        pin: true,
        scrub: 1,
        start: "top top",
        end: `+=${totalScroll}`,
        anticipatePin: 1
      }
    });

    // Mover horizontalmente el wrapper
    tl.to(wrapper, { x: -totalScroll, ease: "none" });

    // Animar cada letra de cada mensaje
    const messagesEls = gsap.utils.toArray<HTMLDivElement>(".message");

    messagesEls.forEach((msg) => {
      const chars = msg.querySelectorAll(".message-char");

      // Entrada con rebote
      gsap.fromTo(
        chars,
        { opacity: 0, y: 100, scale: 0.8 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          stagger: 0.04,
          ease: "back.out(10)",
          scrollTrigger: {
            trigger: msg,
            containerAnimation: tl,
            start: "left center",
            toggleActions: "play reverse play reverse"
          }
        }
      );

      // Colores arcoíris sensibles al scroll
      gsap.to(chars, {
        color: gsap.utils.wrap([
          "#ff6b6b", // rojo
          "#feca57", // amarillo
          "#1dd1a1", // verde
          "#54a0ff", // azul
          "#5f27cd", // morado
          "#ff9ff3"  // rosa
        ]),
        stagger: 0.08,
        scrollTrigger: {
          trigger: msg,
          containerAnimation: tl,
          start: "left center",
          end: "right center",
          scrub: true
        }
      });
    });

    // 👉 Transición solo cuando aparece el último mensaje
    const lastMessage = messagesEls[messagesEls.length - 1];
      ScrollTrigger.create({
        trigger: lastMessage,
        containerAnimation: tl,
        start: "left center", // donde empieza a verse el mensaje
        end: "right right",   // hasta que el mensaje esté completamente a la derecha
        onLeave: () => {
          gsap.to(".transition-panel", {
            opacity: 1,
            duration: 0.5,
            onComplete: () => {
              window.scrollTo(0, 0);
              window.history.replaceState(null, "", "/");
              gsap.to(".transition-panel", { opacity: 0, duration: 0.3 });
            }
          });
        }
      });
  }, []);

  return (
    <section className="loop-section" ref={sectionRef}>
      <div className="messages-wrapper" ref={wrapperRef}>
        {messages.map((msg, i) => (
          <div key={i} className="message">
            {[...msg].map((char, j) => (
              <span key={j} className="message-char">
                {char}
              </span>
            ))}
          </div>
        ))}
      </div>
      <div className="transition-panel"></div>
    </section>
  );
};

export default LoopSection;


