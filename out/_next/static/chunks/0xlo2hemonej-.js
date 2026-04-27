(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,18566,(e,a,t)=>{a.exports=e.r(76562)},61642,e=>{"use strict";var a=e.i(43476),t=e.i(25813),s=e.i(71645),r=e.i(18566);let i=["/assets/char1.png","/assets/char2.png","/assets/char3.png"],n=["/assets/mainm.jpeg","/assets/mainm2.jpeg","/assets/mainf.jpeg"],o=[{upper:["Mostapha Rahmani","Age: 20"],lower:"Major: Computer Science"},{upper:["I am an IT department member at Quantum Code club.","A passionate gamer and journalist for El Baraka & Echourok TV.","Expert in Game Localization (معرب العاب) and Millennium Dawn dev."],lower:"Fun Facts About Me"},{upper:["I study at University Center of El Bayadh in Algeria.","Part of the tech community driving innovation.","Always exploring new development horizons."],lower:"Academic & Career Facts"}],c=[{text:"IDENTITY",color:"#e8c100",bg:"rgba(232,193,0,0.12)",border:"rgba(232,193,0,0.5)"},{text:"FACTS",color:"#4a8fff",bg:"rgba(74,143,255,0.12)",border:"rgba(74,143,255,0.5)"},{text:"WIRED",color:"#4a8fff",bg:"rgba(74,143,255,0.12)",border:"rgba(74,143,255,0.5)"}],l=[{id:"about_me",label:"ABOUT ME",handle:"@Mostapha",href:"#",icon:"👤",bars:1,stats:[{tag:"LVL",value:"20",color:"#4a8fff"},{tag:"HP",value:"999",color:"#bf94ff"}]},{id:"fun_facts",label:"FUN FACTS ABOUT ME",handle:"@Mostapha",href:"#",icon:"🎮",bars:5,stats:[{tag:"EXP",value:"MAX",color:"#e1306c"},{tag:"SP",value:"128",color:"#f77737"}]},{id:"wired_facts",label:"WIRED FACTS ABOUT ME",handle:"@Mostapha",href:"#",icon:"⚛️",bars:7,stats:[{tag:"STR",value:"99",color:"#00f2ea"},{tag:"INT",value:"99",color:"#ff0050"}]}];function p(){let[e,t]=(0,s.useState)(0),[p,d]=(0,s.useState)(!1),[f,h]=(0,s.useState)(!1),x=(0,r.useRouter)();return(0,s.useEffect)(()=>{let e=setTimeout(()=>d(!0),60);return()=>clearTimeout(e)},[]),(0,s.useEffect)(()=>{let e=e=>{"ArrowUp"===e.key&&t(e=>Math.max(0,e-1)),"ArrowDown"===e.key&&t(e=>Math.min(l.length-1,e+1)),"Enter"===e.key&&h(!0),"ArrowRight"===e.key&&h(!0),"ArrowLeft"===e.key&&(f?h(!1):x.back()),("Escape"===e.key||"Backspace"===e.key)&&(f?h(!1):x.back())};return window.addEventListener("keydown",e),()=>window.removeEventListener("keydown",e)},[e,x,f]),(0,a.jsxs)("div",{id:"menu-screen",className:"relative w-full h-screen overflow-hidden bg-black",children:[(0,a.jsx)("video",{src:"/assets/main1.mp4",autoPlay:!0,loop:!0,playsInline:!0,className:"absolute inset-0 w-full h-full object-cover opacity-40"}),f&&(0,a.jsx)("div",{className:"sc-dim"},`dim-${e}`),f&&(0,a.jsxs)("div",{className:`sc-reveal-panel${p?" mounted":""}`,children:[(0,a.jsx)("div",{className:"sc-reveal-upper-bar",children:o[e].upper.map(e=>(0,a.jsx)("div",{className:"sc-reveal-upper-line",children:e},e))}),(0,a.jsx)("div",{className:"sc-reveal-lower-bar",children:o[e].lower})]},`panel-${e}`),f&&(0,a.jsxs)("div",{className:"sc-right-nav",children:[(0,a.jsx)("span",{className:"sc-nav-arrow left",children:"◄"}),(0,a.jsx)("span",{className:"sc-nav-btn",children:"LB"}),(0,a.jsx)("span",{className:"sc-nav-dot"}),(0,a.jsx)("span",{className:"sc-nav-btn",children:"RB"}),(0,a.jsx)("span",{className:"sc-nav-arrow right",children:"►"})]},`nav-${e}`),f&&(0,a.jsx)("div",{className:`sc-main-portrait-shell${p?" mounted":""}`,children:(0,a.jsx)("img",{className:"sc-main-portrait",src:n[e],alt:""})},`portrait-${e}`),(0,a.jsx)("div",{className:"sc-root",children:l.map((s,r)=>(0,a.jsxs)("div",{className:`sc-bar-outer${e===r?" active":""}${p?" mounted":""}`,style:{transitionDelay:`${80*r}ms`},onClick:()=>{t(r),h(!0)},onMouseEnter:()=>{t(r)},children:[(0,a.jsx)("div",{className:"sc-bar-red"}),(0,a.jsxs)("div",{className:"sc-bar",children:[(0,a.jsx)("img",{className:"sc-char",src:i[r],alt:""}),(0,a.jsx)("div",{className:"sc-bar-fill"}),(0,a.jsx)("div",{className:"sc-bar-shade"}),(0,a.jsxs)("div",{className:"sc-bar-content",children:[(0,a.jsx)("div",{className:"sc-role",children:c[r].text}),(0,a.jsx)("div",{className:"sc-main",children:(0,a.jsx)("div",{className:"sc-main-top",children:(0,a.jsx)("div",{className:"sc-label",children:s.label})})})]})]})]},s.id))}),(0,a.jsxs)("div",{className:`sc-footer${p?" mounted":""}`,children:[(0,a.jsxs)("div",{className:"sc-footer-row",children:[(0,a.jsx)("span",{className:"sc-footer-key",children:"↑↓"}),(0,a.jsx)("span",{children:"SELECT"})]}),(0,a.jsxs)("div",{className:"sc-footer-row",children:[(0,a.jsx)("span",{className:"sc-footer-key",children:"↵"}),(0,a.jsx)("span",{children:"REVEAL"})]}),(0,a.jsxs)("div",{className:"sc-footer-row",children:[(0,a.jsx)("span",{className:"sc-footer-key",children:"ESC"}),(0,a.jsx)("span",{children:"BACK"})]})]}),(0,a.jsx)("style",{children:`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Barlow+Condensed:ital,wght@0,400;0,700;1,700&family=Montserrat:wght@300&display=swap');

        .sc-root {
          position: absolute;
          inset: 0;
          z-index: 6;
          pointer-events: none;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          justify-content: center;
          gap: 6px;
          padding-left: 0;
        }

        .sc-dim {
          position: absolute;
          inset: 0;
          z-index: 12;
          background: rgba(40, 45, 54, 0.68);
          pointer-events: none;
          animation: sc-dim-in 0.32s ease-out;
        }

        @keyframes sc-dim-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes sc-reveal-bar-in {
          0% {
            opacity: 0;
            transform: translateX(-120px) rotate(-20deg) scaleX(0.72);
          }
          60% {
            opacity: 0.96;
            transform: translateX(18px) rotate(-20deg) scaleX(1.03);
          }
          100% {
            opacity: 0.92;
            transform: translateX(0) rotate(-20deg) scaleX(1);
          }
        }

        @keyframes sc-portrait-in {
          0% {
            opacity: 0;
            transform: translateX(78px) skewX(-8deg) scale(0.94);
            filter: blur(8px);
          }
          55% {
            opacity: 0.9;
            transform: translateX(-8px) skewX(-8deg) scale(1.015);
            filter: blur(0);
          }
          100% {
            opacity: 0.96;
            transform: translateX(0) skewX(-8deg) scale(1);
            filter: blur(0);
          }
        }

        @keyframes sc-arrow-left {
          0%, 100% { transform: translateX(0); opacity: 1; }
          50% { transform: translateX(-5px); opacity: 0.4; }
        }

        @keyframes sc-arrow-right {
          0%, 100% { transform: translateX(0); opacity: 1; }
          50% { transform: translateX(5px); opacity: 0.4; }
        }

        .sc-main-portrait-shell {
          position: absolute;
          top: 0;
          right: -3vw;
          z-index: 13;
          pointer-events: none;
          width: 43vw;
          height: 100vh;
          overflow: hidden;
          opacity: 0;
          transform: translateX(24px) skewX(-8deg) scale(0.98);
          transition: opacity 0.35s ease, transform 0.35s ease;
        }
        .sc-main-portrait-shell.mounted {
          opacity: 0.96;
          transform: translateX(0) skewX(-8deg) scale(1);
          animation: sc-portrait-in 0.5s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .sc-reveal-panel {
          position: absolute;
          top: 44vh;
          left: -6vw;
          width: 88vw;
          height: 60vh;
          z-index: 12;
          pointer-events: none;
          background:
            linear-gradient(180deg, rgba(255,255,255,0.98) 0%, rgba(243,246,252,0.98) 100%);
          clip-path: polygon(0 0, 100% 0, calc(100% - 88px) 100%, 0 100%);
          box-shadow:
            0 0 0 2px rgba(255,255,255,0.18),
            18px 0 0 rgba(215, 13, 44, 0.82),
            28px 0 0 rgba(255,255,255,0.26);
          opacity: 0;
          transform: translateX(-40px) rotate(-20deg);
          transform-origin: left bottom;
          transition: opacity 0.3s ease, transform 0.35s ease;
        }
        .sc-reveal-panel.mounted {
          opacity: 0.92;
          transform: translateX(0) rotate(-20deg);
          animation: sc-reveal-bar-in 0.46s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .sc-reveal-panel::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 8px;
          background: linear-gradient(180deg, #e03d31 0%, #eb3333 100%);
          clip-path: inherit;
        }
        .sc-reveal-upper-bar {
          position: absolute;
          top: 10%;
          left: 0%;
          width: 100%;
          height: 40%;
          background: rgba(0, 0, 0, 0.92);
          clip-path: polygon(0 0, 100% 0, calc(100% - 22px) 100%, 0 100%);
          box-shadow: 0 0 0 1px rgba(255,255,255,0.06);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 10px;
          color: #fff;
          text-align: center;
        }
        .sc-reveal-upper-line {
          font-family: var(--font-anton), sans-serif;
          font-style: italic;
          font-size: 32px;
          letter-spacing: 1px;
          line-height: 1.15;
          text-transform: uppercase;
        }
        .sc-reveal-lower-bar {
          position: absolute;
          top: 58%;
          right: 0;
          width: 48%;
          height: 20%;
          background: #c4001a;
          clip-path: polygon(0 0, 100% 0, calc(100% - 22px) 100%, 0 100%);
          box-shadow: 0 0 0 1px rgba(255,255,255,0.06);
          display: flex;
          align-items: center;
          justify-content: flex-start;
          color: #fff;
          font-family: var(--font-bebas), sans-serif;
          font-size: 28px;
          letter-spacing: 2px;
          text-transform: uppercase;
          padding-left: 22px;
        }

        .sc-right-nav {
          position: absolute;
          top: 10vh;
          left: 6vw;
          display: flex;
          align-items: center;
          gap: 6px;
          pointer-events: none;
          z-index: 14;
          transform: translateX(-40px) rotate(-20deg);
          transform-origin: left bottom;
          animation: sc-right-nav-pop 0.38s cubic-bezier(0.22,1,0.36,1) both;
        }
        .sc-right-nav .sc-nav-btn {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 100px;
          letter-spacing: 3px;
          line-height: 1;
          user-select: none;
          color: #fff;
          -webkit-text-stroke: 2px #000;
          paint-order: stroke fill;
          background: none;
          border: none;
          padding: 0 6px;
        }
        .sc-right-nav .sc-nav-dot {
          width: 16px;
          height: 16px;
          border-radius: 999px;
          background: #111;
          margin: 0 10px;
          flex-shrink: 0;
        }
        .sc-right-nav .sc-nav-arrow {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 22px;
          color: #c4001a;
          display: inline-block;
          user-select: none;
        }
        .sc-right-nav .sc-nav-arrow.left  { animation: sc-arrow-left  0.8s ease-in-out infinite; }
        .sc-right-nav .sc-nav-arrow.right { animation: sc-arrow-right 0.8s ease-in-out infinite; }

        .sc-main-portrait {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: top right;
          transform: skewX(8deg) scale(1.08);
          transform-origin: top right;
        }

        .sc-bar {
          position: relative;
          width: 45vw;
          height: 64px;
          transition: height 0.3s cubic-bezier(0.22,1,0.36,1);
          background: #111;
          cursor: pointer;
          pointer-events: all;
          clip-path: polygon(0 0, 100% 0, calc(100% - 14px) 100%, 0 100%);
          box-shadow: 0 6px 24px rgba(0,0,0,0.65);
          z-index: 1;
        }

        .sc-bar-outer {
          position: relative;
          flex-shrink: 0;
          transform: translateX(-100%);
          transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .sc-bar-outer.active .sc-bar     { height: 90px; }
        .sc-bar-outer.active .sc-bar-red { height: 90px; }
        .sc-bar-outer.mounted { transform: translateX(0); }
        .sc-bar-outer:nth-child(1) { transition-delay: 0ms; }
        .sc-bar-outer:nth-child(2) { transition-delay: 80ms; }
        .sc-bar-outer:nth-child(3) { transition-delay: 160ms; }

        .sc-bar-red {
          position: absolute;
          top: 0; left: 0;
          width: 45vw;
          height: 64px;
          background: #c4001a;
          clip-path: polygon(50% 0, 100% 0, 100% 100%, calc(50% - 10px) 100%);
          transform: translateY(-7px);
          opacity: 0;
          transition: opacity 0.2s ease;
          z-index: 0;
          pointer-events: none;
        }
        .sc-bar-outer.active .sc-bar-red { opacity: 1; }

        .sc-bar-fill {
          position: absolute;
          inset: 0;
          width: 100%;
          background: #ffffff;
          clip-path: polygon(100% 0, 100% 0, calc(100% - 32px) 100%, calc(100% - 32px) 100%);
          transition: clip-path 0.35s cubic-bezier(0.22, 1, 0.36, 1);
          z-index: 0;
        }
        .sc-bar-outer.active .sc-bar-fill {
          clip-path: polygon(22% 0, 100% 0, calc(100% - 14px) 100%, calc(22% + 138px) 100%);
        }

        .sc-bar-shade {
          position: absolute;
          top: 0; bottom: 0;
          left: 73%;
          width: 6%;
          background: linear-gradient(90deg, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0) 100%);
          z-index: 1;
          pointer-events: none;
          opacity: 0;
          transition: opacity 0.35s ease;
        }
        .sc-bar-outer.active .sc-bar-shade { opacity: 1; }

        .sc-bar::after {
          content: '';
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 6px;
          background: linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.55) 100%);
          z-index: 10;
          pointer-events: none;
        }

        .sc-bar-content {
          position: relative;
          z-index: 2;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 20px 0 20px;
        }

        .sc-role {
          display: flex;
          align-items: center;
          flex-shrink: 0;
          font-family: var(--font-anton), sans-serif;
          font-size: 50px;
          letter-spacing: -2px;
          color: #ffffff;
          transform: rotate(-30deg);
          user-select: none;
          line-height: 1;
          padding: 0 16px 0 8px;
        }

        .sc-main {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 3px;
          padding-left: 78px;
        }

        .sc-label {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 28px;
          letter-spacing: 4px;
          line-height: 1;
          color: rgba(255,255,255,0.85);
          transition: color 0.2s ease;
          user-select: none;
        }
        .sc-bar-outer.active .sc-label { color: #111111; }

        .sc-char {
          position: absolute;
          top: 0;
          left: 110px;
          height: 100%;
          width: auto;
          max-width: 160px;
          object-fit: cover;
          object-position: top;
          pointer-events: none;
          z-index: 3;
          clip-path: polygon(20px 0%, 100% 0%, calc(100% - 20px) 100%, 0% 100%);
        }

        .sc-footer {
          position: fixed;
          bottom: 20px; right: 28px;
          display: flex; flex-direction: column;
          align-items: flex-end; gap: 5px;
          font-family: 'Bebas Neue', sans-serif;
          z-index: 14;
          opacity: 0;
          transition: opacity 0.4s ease 0.6s;
        }
        .sc-footer.mounted { opacity: 1; }
        .sc-footer-row {
          display: flex; align-items: center; gap: 8px;
          font-size: 13px; letter-spacing: 2px;
          color: rgba(255,255,255,0.22);
        }
        .sc-footer-key {
          border: 1px solid rgba(255,255,255,0.15);
          border-radius: 3px;
          padding: 1px 6px; font-size: 11px;
        }
      `})]})}e.s(["default",0,function(){return(0,a.jsx)(t.default,{variant:"about",children:(0,a.jsx)(p,{src:"https://assets.mixkit.co/videos/preview/mixkit-star-field-in-the-galaxy-at-night-24422-large.mp4"})})}],61642)}]);