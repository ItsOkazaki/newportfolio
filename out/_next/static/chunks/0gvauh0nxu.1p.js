(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,18566,(e,a,s)=>{a.exports=e.r(76562)},39194,e=>{"use strict";var a=e.i(43476),s=e.i(25813),t=e.i(71645),l=e.i(18566);let i="/assets/icon1.png",r=["/assets/char1.png","/assets/char2.png","/assets/char3.png"],n=[{text:"GITHUB",color:"#e8c100",bg:"rgba(232,193,0,0.12)",border:"rgba(232,193,0,0.5)"},{text:"INSTA",color:"#4a8fff",bg:"rgba(74,143,255,0.12)",border:"rgba(74,143,255,0.5)"},{text:"CLUB",color:"#4a8fff",bg:"rgba(74,143,255,0.12)",border:"rgba(74,143,255,0.5)"}],o=[{id:"github",label:"GITHUB",handle:"@ItsOkazaki",href:"https://github.com/ItsOkazaki",icon:"💻",bars:1,barIcon:i,links:["GitHub Profile"],stats:[{tag:"REPO",value:"15",color:"#4a8fff"},{tag:"STR",value:"24",color:"#bf94ff"}]},{id:"instagram",label:"INSTAGRAM",handle:"@itsmeokazaki",href:"https://www.instagram.com/itsmeokazaki",icon:"📷",bars:1,barIcon:i,links:["Mostapha Instagram"],stats:[{tag:"FOL",value:"1.2K",color:"#e1306c"},{tag:"PST",value:"85",color:"#f77737"}]},{id:"club",label:"QUANTUM CODE",handle:"@qc__club",href:"https://www.instagram.com/qc__club",icon:"⚛️",bars:1,barIcon:i,links:["Quantum Code Profile"],stats:[{tag:"FOL",value:"3K",color:"#00f2ea"},{tag:"LKS",value:"12K",color:"#ff0050"}]}];function c({src:e}){let[s,d]=(0,t.useState)(0),[x,p]=(0,t.useState)(!1),f=(0,l.useRouter)();(0,t.useEffect)(()=>{let e=setTimeout(()=>p(!0),60);return()=>clearTimeout(e)},[]),(0,t.useEffect)(()=>{let e=e=>{"ArrowUp"===e.key&&d(e=>Math.max(0,e-1)),"ArrowDown"===e.key&&d(e=>Math.min(o.length-1,e+1)),("Enter"===e.key||"ArrowRight"===e.key)&&window.open(o[s].href,"_blank"),("ArrowLeft"===e.key||"Escape"===e.key||"Backspace"===e.key)&&f.back()};return window.addEventListener("keydown",e),()=>window.removeEventListener("keydown",e)},[s,f]);let h=o[s];return(0,a.jsxs)("div",{id:"menu-screen",className:"relative w-full h-screen overflow-hidden bg-black",children:[(0,a.jsx)("video",{src:e||"/assets/main1.mp4",autoPlay:!0,loop:!0,playsInline:!0,className:"absolute inset-0 w-full h-full object-cover opacity-60"}),(0,a.jsx)("div",{className:"absolute top-20 right-10 z-[100] transition-all duration-300 transform scale-90 origin-top-right flex flex-col items-end gap-4",children:(0,a.jsxs)("div",{className:"relative min-w-[500px]",children:[(0,a.jsx)("img",{src:"/assets/newsign.png",alt:"NEW",style:{position:"absolute",top:"-28px",left:"-12px",width:"56px",height:"56px",objectFit:"contain",transform:"rotate(-15deg)",zIndex:110,pointerEvents:"none"}}),(0,a.jsx)("div",{className:"relative bg-white h-[64px] shadow-[12px_12px_0_rgba(0,0,0,0.5)] border-t-[6px] border-[#c4001a]",children:(0,a.jsxs)("div",{className:"flex items-center h-full px-6 gap-6",children:[(0,a.jsx)("img",{src:i,className:"h-10 w-auto object-contain",alt:""}),(0,a.jsx)("span",{className:"flex-1 font-[family-name:var(--font-bebas)] text-3xl text-black tracking-widest truncate uppercase",children:h.label}),(0,a.jsxs)("div",{className:"bg-black text-white px-6 py-2 flex items-center gap-3",children:[(0,a.jsx)("span",{className:"text-[#4a8fff] font-[family-name:var(--font-bebas)] text-2xl",children:"🌐"}),(0,a.jsx)("span",{className:"font-[family-name:var(--font-anton)] text-2xl italic leading-none",children:h.handle})]})]})})]})}),(0,a.jsx)("div",{className:"sc-root",children:o.map((e,t)=>(0,a.jsxs)("div",{className:`sc-bar-outer${s===t?" active":""}${x?" mounted":""}`,style:{transitionDelay:`${80*t}ms`},onMouseEnter:()=>d(t),onClick:()=>window.open(e.href,"_blank"),children:[(0,a.jsx)("div",{className:"sc-bar-red"}),(0,a.jsxs)("div",{className:"sc-bar",children:[(0,a.jsx)("img",{className:"sc-char",src:r[t%r.length],alt:""}),(0,a.jsx)("div",{className:"sc-bar-fill"}),(0,a.jsx)("div",{className:"sc-bar-shade"}),(0,a.jsxs)("div",{className:"sc-bar-content relative z-10 h-full flex items-center px-5",children:[(0,a.jsx)("div",{className:"sc-role",children:n[t%n.length].text}),(0,a.jsx)("div",{className:"flex-1 flex justify-center px-10",children:(0,a.jsx)("div",{className:"sc-label truncate w-full text-center",children:e.label})}),(0,a.jsx)("div",{className:"sc-stats",children:e.stats.map(e=>(0,a.jsxs)("div",{className:"flex flex-col items-start gap-1",children:[(0,a.jsxs)("div",{className:"flex items-center gap-2",children:[(0,a.jsx)("span",{className:"sc-stat-tag px-2 py-0.5 border border-current text-[10px] leading-none",style:{color:e.color},children:e.tag}),(0,a.jsx)("span",{className:"sc-stat-num font-bold",children:e.value})]}),(0,a.jsx)("div",{className:"w-16 h-1 bg-black/30 overflow-hidden",children:(0,a.jsx)("div",{className:"h-full bg-white transition-all duration-500",style:{width:"70%",backgroundColor:e.color}})})]},e.tag))})]})]})]},e.id))}),x&&Array.from({length:h.bars}).map((e,t)=>(0,a.jsx)("div",{className:"scale-105 opacity-100 transition-all duration-300",style:{top:`${220+65*t}px`,position:"fixed",right:"40px",left:"auto",width:"380px",zIndex:100},onClick:()=>window.open(h.href,"_blank"),children:(0,a.jsx)("div",{className:"bg-white rounded-lg p-1 shadow-xl h-14 flex items-center",children:(0,a.jsxs)("div",{className:"flex items-center h-full w-full px-4 gap-4 bg-white rounded-md overflow-hidden border-t-4 border-[#c4001a]",children:[(0,a.jsx)("img",{src:h.barIcon,className:"w-8 h-8 object-contain",alt:""}),(0,a.jsx)("span",{className:"flex-1 font-[family-name:var(--font-bebas)] text-black text-xl tracking-widest truncate",children:h.links[t]}),(0,a.jsx)("div",{className:"bg-[#c4001a] text-white px-4 py-1 font-[family-name:var(--font-bebas)] text-lg tracking-widest skew-x-[-12deg]",children:(0,a.jsx)("span",{className:"inline-block skew-x-[12deg]",children:"OPEN"})})]})})},`info-${s}-${t}`)),(0,a.jsxs)("div",{className:"sc-footer mounted",children:[(0,a.jsxs)("div",{className:"sc-footer-row",children:[(0,a.jsx)("span",{className:"sc-footer-key",children:"↑↓"}),(0,a.jsx)("span",{children:"SELECT NETWORK"})]}),(0,a.jsxs)("div",{className:"sc-footer-row",children:[(0,a.jsx)("span",{className:"sc-footer-key",children:"↵"}),(0,a.jsx)("span",{children:"OPEN PROFILE"})]}),(0,a.jsxs)("div",{className:"sc-footer-row",children:[(0,a.jsx)("span",{className:"sc-footer-key",children:"ESC"}),(0,a.jsx)("span",{children:"BACK"})]})]}),(0,a.jsx)("style",{children:`
        .sc-root {
          position: absolute; inset: 0; z-index: 10; pointer-events: none;
          display: flex; flex-direction: column; align-items: flex-start; justify-content: center; gap: 6px;
        }
        .sc-bar-outer {
          position: relative; transform: translateX(-100%); transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .sc-bar-outer.mounted { transform: translateX(0); }
        .sc-bar {
          position: relative; width: 45vw; height: 64px; background: #111; cursor: pointer; pointer-events: all;
          clip-path: polygon(0 0, 100% 0, calc(100% - 14px) 100%, 0 100%); transition: height 0.3s ease;
        }
        .sc-bar-outer.active .sc-bar { height: 90px; }
        .sc-bar-red {
          position: absolute; top: 0; left: 0; width: 45vw; height: 64px; background: #c4001a;
          clip-path: polygon(50% 0, 100% 0, 100% 100%, calc(50% - 10px) 100%); transform: translateY(-7px);
          opacity: 0; transition: opacity 0.2s, height 0.3s;
        }
        .sc-bar-outer.active .sc-bar-red { opacity: 1; height: 90px; }
        .sc-bar-fill {
          position: absolute; inset: 0; background: #fff;
          clip-path: polygon(100% 0, 100% 0, calc(100% - 32px) 100%, calc(100% - 32px) 100%);
          transition: clip-path 0.35s ease;
        }
        .sc-bar-outer.active .sc-bar-fill {
          clip-path: polygon(22% 0, 100% 0, calc(100% - 14px) 100%, calc(22% + 138px) 100%);
        }
        .sc-role {
          font-family: var(--font-anton); font-size: 50px; color: #fff;
          transform: rotate(-30deg); flex-shrink: 0;
        }
        .sc-label { font-family: var(--font-bebas); font-size: 32px; color: #fff; transition: color 0.2s; letter-spacing: 2px; }
        .sc-bar-outer.active .sc-label { color: #111; }
        .sc-char {
          position: absolute; left: 110px; top: 0; height: 100%; z-index: 3;
          clip-path: polygon(20px 0%, 100% 0%, calc(100% - 20px) 100%, 0% 100%);
        }
        .sc-stats { display: flex; gap: 20px; padding-right: 20px; }
        .sc-stat-num { font-family: var(--font-bebas); font-size: 26px; color: #fff; }
        .sc-bar-outer.active .sc-stat-num { color: #111; }
        
        .sc-footer {
          position: fixed; bottom: 20px; right: 28px; display: flex; flex-direction: column; align-items: flex-end; gap: 5px; z-index: 14;
        }
        .sc-footer-row { display: flex; align-items: center; gap: 8px; color: rgba(255,255,255,0.4); font-family: var(--font-bebas); }
        .sc-footer-key { border: 1px solid rgba(255,255,255,0.2); padding: 1px 6px; font-size: 11px; }
      `})]})}e.s(["default",0,function(){return(0,a.jsx)(s.default,{variant:"socials",children:(0,a.jsx)(c,{src:"/assets/main1.mp4"})})}],39194)}]);