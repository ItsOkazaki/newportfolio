(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,18566,(e,t,a)=>{t.exports=e.r(76562)},52683,e=>{"use strict";var t=e.i(43476),a=e.i(18566),s=e.i(71645);let i=[{id:"about",label:"ABOUT ME",page:"about",fontSize:130,offsetX:0,offsetY:0,skew:-6},{id:"resume",label:"RESUME",page:"resume",fontSize:108,offsetX:38,offsetY:-8,skew:-6},{id:"socials",label:"SOCIALS",page:"socials",fontSize:88,offsetX:14,offsetY:-6,skew:-6},{id:"projects",label:"PROJECTS",page:"projects",fontSize:72,offsetX:20,offsetY:-4,skew:-6}],n=[(e,t)=>`polygon(0px ${.06*t}px, ${e-.55*t}px 0px, ${e}px ${.42*t}px, ${e-.18*t}px ${t}px, 0px ${.94*t}px)`,(e,t)=>`polygon(${.12*t}px 0px, ${e-.3*t}px ${.04*t}px, ${e}px ${.5*t}px, ${e-.08*t}px ${t}px, 0px ${.88*t}px)`,(e,t)=>`polygon(0px ${.1*t}px, ${e-.4*t}px 0px, ${e}px ${.45*t}px, ${e-.25*t}px ${t}px, ${.05*t}px ${.9*t}px)`,(e,t)=>`polygon(${.06*t}px 0px, ${e-.35*t}px ${.02*t}px, ${e}px ${.48*t}px, ${e-.2*t}px ${t}px, 0px ${.92*t}px)`];function o({onNavigate:e}){let[a,r]=(0,s.useState)(0),[l,p]=(0,s.useState)(!1),[c,x]=(0,s.useState)(0),d=e=>{r(e),x(e=>e+1)};return(0,s.useEffect)(()=>{let e=setTimeout(()=>p(!0),80);return()=>clearTimeout(e)},[]),(0,s.useEffect)(()=>{let t=t=>{"ArrowUp"===t.key&&d(Math.max(0,a-1)),"ArrowDown"===t.key&&d(Math.min(i.length-1,a+1)),"Enter"===t.key&&e?.(i[a].page)};return window.addEventListener("keydown",t),()=>window.removeEventListener("keydown",t)},[a]),(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("style",{children:`
        .p3-overlay {
          position: absolute;
          inset: 0;
          z-index: 10;
          display: flex;
          align-items: center;
          pointer-events: none;
        }
        .p3-stripe  { position:absolute; right:0; top:0; bottom:0; width:5px; background:#c4001a; z-index:10; pointer-events:none; }
        .p3-stripe2 { position:absolute; right:9px; top:0; bottom:0; width:2px; background:rgba(196,0,26,0.22); z-index:10; pointer-events:none; }
        .p3-circle {
          position: absolute;
          right: -15vw; top: 50%;
          transform: translateY(-50%);
          width: 65vw; height: 65vw;
          max-width: 700px; max-height: 700px;
          border-radius: 50%;
          background: radial-gradient(circle, #0d2560 0%, #060d2a 60%, transparent 100%);
          z-index: 1;
          pointer-events: none;
        }
        .p3-bg-word {
          position: absolute;
          bottom: -2vw; left: -1vw;
          font-family: var(--font-bebas), sans-serif;
          font-size: clamp(140px, 22vw, 300px);
          color: rgba(255,255,255,0.025);
          letter-spacing: -8px;
          pointer-events: none;
          z-index: 2;
          white-space: nowrap;
          user-select: none;
        }
        .p3-menu {
          position: relative;
          z-index: 20;
          padding: 48px 0 48px 48px;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          pointer-events: all;
        }
        .p3-row {
          position: relative;
          cursor: pointer;
          display: flex;
          align-items: center;
          line-height: 1;
          text-decoration: none;
          opacity: 0;
          transform: translateX(-36px);
          transition: opacity 0.38s ease, transform 0.38s cubic-bezier(0.22,1,0.36,1);
        }
        .p3-row.mounted {
          opacity: 1 !important;
          transform: translateX(0) !important;
        }
        .p3-glow {
          position: absolute;
          top: 50%; left: 50%;
          transform: translate(-50%, -50%);
          width: 120%; height: 200%;
          background: radial-gradient(ellipse at center, rgba(255,100,180,0.35) 0%, transparent 70%);
          filter: blur(18px);
          z-index: 0;
          pointer-events: none;
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        .p3-row.active .p3-glow { opacity: 1; }
        .p3-skew-wrap {
          position: relative;
          display: flex;
          align-items: center;
          isolation: isolate;
        }
        @keyframes p3-shadow-pop {
          0%   { transform: translateY(-40%) translateX(-12px) scaleX(0) scaleY(1); }
          55%  { transform: translateY(-46%) translateX(-15px) scaleX(1.22) scaleY(1.18); }
          75%  { transform: translateY(-39%) translateX(-11px) scaleX(0.96) scaleY(0.97); }
          100% { transform: translateY(-40%) translateX(-12px) scaleX(1) scaleY(1); }
        }
        .p3-shadow-tri {
          position: absolute;
          top: 50%;
          transform-origin: left center;
          background: rgba(243, 132, 147, 0.85);
          z-index: 1;
          pointer-events: none;
          transform: translateY(-40%) translateX(-12px) scaleX(0);
          transition: transform 0.18s ease;
        }
        .p3-shadow-tri.pop {
          animation: p3-shadow-pop 0.28s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }
        .p3-highlight {
          position: absolute;
          top: 50%;
          transform-origin: left center;
          background: #f38493;
          z-index: 2;
          transition: transform 0.22s cubic-bezier(0.22,1,0.36,1);
          pointer-events: none;
        }
        .p3-label-wrap { position: relative; z-index: 3; }
        .p3-label-base {
          font-family: var(--font-bebas), sans-serif;
          letter-spacing: 2px;
          line-height: 0.85;
          display: block;
          white-space: nowrap;
          user-select: none;
        }
        .p3-label-dark {
          color: #2a5ca8;
          transition: color 0.12s ease, opacity 0.12s ease;
        }
        .p3-row.active .p3-label-dark { color: #ffffff; }
        .p3-row:hover:not(.active) .p3-label-dark { color: #4a82c8; }
        .p3-label-bright {
          color: #ffffff;
          position: absolute;
          inset: 0;
          z-index: 1;
          opacity: 0;
          transition: opacity 0.12s ease;
        }
        .p3-row.active .p3-label-bright { opacity: 1; }
        .p3-hint {
          position: absolute;
          bottom: 24px; right: 28px;
          z-index: 20;
          display: flex; flex-direction: column;
          align-items: flex-end; gap: 5px;
          font-family: var(--font-bebas), sans-serif;
          opacity: 0;
          transition: opacity 0.5s ease 0.9s;
        }
        .p3-hint.mounted { opacity: 1; }
        .p3-hint-row {
          display: flex; align-items: center; gap: 8px;
          font-size: 13px; letter-spacing: 2px;
          color: rgba(255,255,255,0.28);
        }
        .p3-hint-key {
          border: 1px solid rgba(255,255,255,0.2);
          border-radius: 3px;
          padding: 1px 6px; font-size: 11px;
        }
        .p3-name-tag {
          position: absolute;
          top: 18px; left: 22px;
          z-index: 20;
          font-family: var(--font-bebas), sans-serif;
          font-size: 72px;
          line-height: 0.9;
          letter-spacing: 3px;
          color: rgba(255,255,255,0.06);
          user-select: none;
          pointer-events: none;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }
      `}),(0,t.jsxs)("div",{className:"p3-overlay",children:[(0,t.jsx)("div",{className:"p3-circle"}),(0,t.jsx)("div",{className:"p3-bg-word",children:"SYSTEM"}),(0,t.jsxs)("div",{className:"p3-name-tag",children:[(0,t.jsx)("span",{children:"Mostapha"}),(0,t.jsx)("span",{children:"Portfolio"})]}),(0,t.jsx)("div",{className:"p3-stripe"}),(0,t.jsx)("div",{className:"p3-stripe2"}),(0,t.jsx)("nav",{className:"p3-menu",children:i.map((s,i)=>{let o=a===i,r=Math.abs(i-a),p=o?1:Math.max(.18,1-.38*r),x=s.label.length*s.fontSize*.6+80,f=.94*s.fontSize,m=n[i]??n[0];return(0,t.jsxs)("a",{href:"#",className:`p3-row ${o?"active":""} ${l?"mounted":""}`,style:{marginLeft:s.offsetX,marginTop:s.offsetY,transitionDelay:l?`${80*i}ms`:"0ms"},onClick:t=>{t.preventDefault(),e?.(s.page)},onMouseEnter:()=>d(i),"aria-current":o?"page":void 0,children:[(0,t.jsx)("div",{className:"p3-glow"}),(0,t.jsxs)("div",{className:"p3-skew-wrap",style:{transform:`skewX(${s.skew}deg)`},children:[(0,t.jsx)("div",{className:`p3-shadow-tri${o?" pop":""}`,style:{width:x,height:f,clipPath:m(x,f)}},o?`pop-${i}-${c}`:`idle-${i}`),(0,t.jsx)("div",{className:"p3-highlight",style:{width:x,height:f,clipPath:m(x,f),transform:`translateY(-50%) scaleX(${+!!o})`}}),(0,t.jsxs)("div",{className:"p3-label-wrap",style:{opacity:p},children:[(0,t.jsx)("span",{className:"p3-label-base p3-label-dark",style:{fontSize:s.fontSize},children:s.label}),(0,t.jsx)("span",{className:"p3-label-base p3-label-bright",style:{fontSize:s.fontSize,clipPath:m(x,f)},children:s.label})]})]})]},s.id)})}),(0,t.jsxs)("div",{className:`p3-hint ${l?"mounted":""}`,children:[(0,t.jsxs)("div",{className:"p3-hint-row",children:[(0,t.jsx)("span",{className:"p3-hint-key",children:"↑↓"}),(0,t.jsx)("span",{children:"NAVIGATE"})]}),(0,t.jsxs)("div",{className:"p3-hint-row",children:[(0,t.jsx)("span",{className:"p3-hint-key",children:"↵"}),(0,t.jsx)("span",{children:"CONFIRM"})]})]})]})]})}e.s(["default",0,function(){let e=(0,a.useRouter)();return(0,t.jsxs)("div",{id:"menu-screen",className:"relative w-full h-screen overflow-hidden bg-black",children:[(0,t.jsx)("video",{src:"/assets/main1.mp4",autoPlay:!0,loop:!0,muted:!0,playsInline:!0,className:"absolute inset-0 w-full h-full object-cover opacity-40"}),(0,t.jsx)("div",{className:"p3-scanlines"}),(0,t.jsx)("div",{className:"p3-mask"}),(0,t.jsx)(o,{onNavigate:t=>{e.push(`/${t}`)}}),(0,t.jsx)("div",{className:"absolute bottom-10 left-10 z-30 pointer-events-none",children:(0,t.jsx)("p",{className:"font-[family-name:var(--font-bebas)] text-2xl text-white italic opacity-30 uppercase tracking-[0.3em]",children:"DEVELOPED BY RAHMANI MOSTAPHA"})})]})}],52683)}]);