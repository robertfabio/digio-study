export interface DocTopic {
    id: string;
    title: string;
    category: string;
    content: string;
}

export const ANIMATION_DOCS: DocTopic[] = [
    // --- CSS TRANSITIONS ---
    {
        id: "css-transitions",
        title: "CSS Transitions",
        category: "CSS",
        content: `▸ Sintaxe Básica
  /* propriedade | duração | timing | delay */
  transition: all 0.3s ease-in-out;
  transition: opacity 1s linear 0.5s;

▸ Propriedades Individuais
  transition-property: background-color, transform;
  transition-duration: 500ms;
  transition-timing-function: cubic-bezier(0.68, -0.55, 0.27, 1.55);
  transition-delay: 0s;

▸ Timing Functions Comuns
  linear        /* velocidade constante */
  ease          /* lento-rápido-lento (padrão) */
  ease-in       /* começa lento */
  ease-out      /* termina lento */
  ease-in-out   /* começa e termina lento */
  steps(4)      /* pulos discretos */

▸ Dica de Performance
  Animar apenas: transform e opacity.
  Evite animar: width, height, top, left (causam reflow).`
    },

    // --- CSS KEYFRAMES ---
    {
        id: "css-keyframes",
        title: "CSS Keyframes",
        category: "CSS",
        content: `▸ Sintaxe @keyframes
  @keyframes slide-up {
    from {
      transform: translateY(100%);
      opacity: 0;
    }
    to {
      transform: translateY(0);
      opacity: 1;
    }
  }

▸ Sintaxe com Porcentagem
  @keyframes pulsar {
    0%   { transform: scale(1); }
    50%  { transform: scale(1.1); }
    100% { transform: scale(1); }
  }

▸ Usando a Animação
  .elemento {
    animation-name: pulsar;
    animation-duration: 2s;
    animation-timing-function: infinite;
    animation-direction: alternate; /* vai e volta */
    animation-fill-mode: forwards;  /* mantém estado final */
    animation-play-state: running;  /* ou paused */
  }

▸ Shorthand
  /* nome | duração | timing | delay | iteração | direção | fill | play */
  animation: slide-up 1s ease 0s 1 normal forwards;`
    },

    // --- CSS TRANSFORM (2D/3D) ---
    {
        id: "css-transform",
        title: "CSS Transform 2D/3D",
        category: "CSS",
        content: `▸ Translação (Mover)
  transform: translateX(50px);
  transform: translateY(-20%);
  transform: translate3d(x, y, z);

▸ Escala (Tamanho)
  transform: scale(1.2);       /* 120% */
  transform: scaleX(0.5);      /* 50% largura */
  transform: scale(0);         /* some */

▸ Rotação
  transform: rotate(45deg);
  transform: rotateX(180deg);  /* 3D flip vertical */
  transform: rotateY(180deg);  /* 3D flip horizontal */

▸ Inclinação (Skew)
  transform: skewX(20deg);

▸ Origem
  transform-origin: center center; /* padrão */
  transform-origin: top left;

▸ Perspectiva (3D)
  /* No pai */
  perspective: 1000px;
  
  /* No filho */
  transform: rotateY(45deg);
  backface-visibility: hidden; /* esconde verso */`
    },

    // --- WEB ANIMATIONS API (JS) ---
    {
        id: "waapi",
        title: "Web Animations API (WAAPI)",
        category: "JavaScript",
        content: `▸ Método .animate()
  const el = document.querySelector(".box");
  
  const animacao = el.animate([
    // keyframes
    { transform: 'translateX(0)', opacity: 1 },
    { transform: 'translateX(100px)', opacity: 0 }
  ], {
    // options
    duration: 1000,
    iterations: Infinity,
    easing: 'ease-in-out',
    direction: 'alternate',
    fill: 'forwards'
  });

▸ Controle
  animacao.play();
  animacao.pause();
  animacao.reverse();
  animacao.cancel();
  animacao.finish();

▸ Propriedades
  animacao.currentTime = 500; // pular para 500ms
  animacao.playbackRate = 2;  // velocidade 2x
  
▸ Promises
  animacao.finished.then(() => {
    console.log("Terminou!");
  });`
    },

    // --- REQUEST ANIMATION FRAME ---
    {
        id: "raf",
        title: "RequestAnimationFrame",
        category: "JavaScript",
        content: `▸ Loop de Alta Performance
  // Sincronizado com refresh rate (monitor ~60fps)
  // Pausa automaticamente em abas inativas
  
  let start = null;
  const element = document.getElementById('box');

  function step(timestamp) {
    if (!start) start = timestamp;
    const progress = timestamp - start;
    
    // Mover 1px a cada 10ms (exemplo simples)
    const x = Math.min(progress / 10, 200);
    element.style.transform = \`translateX(\${x}px)\`;

    if (progress < 2000) { // 2 segundos
      window.requestAnimationFrame(step);
    }
  }

  window.requestAnimationFrame(step);

▸ Cancelar
  const id = requestAnimationFrame(loop);
  cancelAnimationFrame(id);`
    },

    // --- OBSERVER (SCROLL ANIMATION) ---
    {
        id: "intersection-observer",
        title: "Animação ao Scrollar",
        category: "JavaScript",
        content: `▸ IntersectionObserver
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      // Se aparecer na tela
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // observer.unobserve(entry.target); // parar de observar
      } else {
        entry.target.classList.remove('visible');
      }
    });
  }, {
    threshold: 0.5, // 50% visível
    rootMargin: "-50px" // margem
  });

  const elementos = document.querySelectorAll('.animate-on-scroll');
  elementos.forEach(el => observer.observe(el));
  
▸ CSS Complementar
  .animate-on-scroll {
    opacity: 0;
    transition: opacity 0.5s;
  }
  .animate-on-scroll.visible {
    opacity: 1;
  }`
    },

    // --- SVG ANIMATION ---
    {
        id: "svg-animation",
        title: "SVG Animation",
        category: "SVG",
        content: `▸ Stroke Dasharray (Desenhar linha)
  /* CSS */
  .caminho {
    stroke-dasharray: 100;
    stroke-dashoffset: 100;
    animation: dash 2s linear forwards;
  }
  
  @keyframes dash {
    to { stroke-dashoffset: 0; }
  }

▸ SMIL (Nativo SVG - Deprecated em alguns contextos, mas útil)
  <animate 
    attributeName="r" 
    from="0" 
    to="50" 
    dur="1s" 
    repeatCount="indefinite" 
  />

▸ CSS em SVG
  svg:hover .classe {
    fill: red;
    transition: fill 0.3s;
  }`
    }
];
