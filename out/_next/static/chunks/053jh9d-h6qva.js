(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,18566,(e,a,s)=>{a.exports=e.r(76562)},63936,e=>{"use strict";var a=e.i(43476),s=e.i(25813),t=e.i(71645),r=e.i(18566);let l=["/assets/char1.png","/assets/char2.png","/assets/char3.png"],i=[{text:"REPO",color:"#e8c100"},{text:"PROJ",color:"#4a8fff"},{text:"CODE",color:"#4a8fff"}];function n({src:e}){let[s,c]=(0,t.useState)(0),[o,p]=(0,t.useState)(!1),[d,x]=(0,t.useState)([]),f=(0,r.useRouter)();if((0,t.useEffect)(()=>{let e=setTimeout(()=>p(!0),60);return async function(){try{let e=await fetch("https://api.github.com/users/ItsOkazaki/repos?sort=updated&per_page=5"),a=await e.json();Array.isArray(a)&&x(a.map((e,a)=>({id:e.id,label:e.name.toUpperCase().replace(/-/g," "),handle:e.language||"CODE",href:e.html_url,icon:"📂",stars:e.stargazers_count,stats:[{tag:"STR",value:e.stargazers_count,color:"#4a8fff"},{tag:"FORK",value:e.forks_count,color:"#bf94ff"}],reveal:{upper:[e.name,`Language: ${e.language||"Unknown"}`],lower:e.description||"No description provided for this repository archive."}})))}catch(e){console.error(e)}}(),()=>clearTimeout(e)},[]),(0,t.useEffect)(()=>{let e=e=>{"ArrowUp"===e.key&&c(e=>Math.max(0,e-1)),"ArrowDown"===e.key&&c(e=>Math.min(d.length-1,e+1)),("Enter"===e.key||"ArrowRight"===e.key)&&window.open(d[s].href,"_blank"),("ArrowLeft"===e.key||"Escape"===e.key||"Backspace"===e.key)&&f.back()};return window.addEventListener("keydown",e),()=>window.removeEventListener("keydown",e)},[s,f,d]),0===d.length)return(0,a.jsx)("div",{className:"bg-black w-full h-screen flex items-center justify-center font-[family-name:var(--font-bebas)] text-4xl text-white tracking-widest uppercase",children:"Accessing Archives..."});let h=d[s];return(0,a.jsxs)("div",{id:"menu-screen",className:"relative w-full h-screen overflow-hidden bg-black",children:[(0,a.jsx)("video",{src:e||"/assets/main1.mp4",autoPlay:!0,loop:!0,playsInline:!0,className:"absolute inset-0 w-full h-full object-cover opacity-40"}),(0,a.jsxs)("div",{className:"absolute top-20 right-10 z-[100] transition-all duration-300 transform scale-90 origin-top-right flex flex-col items-end gap-4",children:[(0,a.jsxs)("div",{className:"relative min-w-[500px]",children:[(0,a.jsx)("img",{src:"/assets/newsign.png",alt:"NEW",style:{position:"absolute",top:"-28px",left:"-12px",width:"56px",height:"56px",objectFit:"contain",transform:"rotate(-15deg)",zIndex:110,pointerEvents:"none"}}),(0,a.jsx)("div",{className:"relative bg-white h-[64px] shadow-[12px_12px_0_rgba(0,0,0,0.5)] border-t-[6px] border-[#c4001a]",children:(0,a.jsxs)("div",{className:"flex items-center h-full px-6 gap-6",children:[(0,a.jsx)("img",{src:"/assets/icon3.png",className:"h-10 w-auto object-contain",alt:""}),(0,a.jsx)("span",{className:"flex-1 font-[family-name:var(--font-bebas)] text-3xl text-black tracking-widest truncate uppercase",children:h.label}),h.handle&&(0,a.jsx)("div",{className:"bg-[#c4001a] text-white px-5 py-1 border-l-4 border-white font-[family-name:var(--font-anton)] text-xl italic tracking-widest shadow-[4px_4px_0_rgba(0,0,0,0.2)]",style:{clipPath:"polygon(0% 0%, 100% 10%, 96% 100%, 4% 90%)"},children:(0,a.jsx)("span",{className:"uppercase leading-none",children:h.handle})}),(0,a.jsxs)("div",{className:"bg-black text-white px-6 py-2 flex items-center gap-3",children:[(0,a.jsx)("span",{className:"text-[#e8c100] font-[family-name:var(--font-bebas)] text-2xl",children:"★"}),(0,a.jsx)("span",{className:"font-[family-name:var(--font-anton)] text-2xl italic leading-none",children:h.stars})]})]})})]}),(0,a.jsxs)("div",{className:"w-[450px] bg-black/70 backdrop-blur-md p-6 border-l-[10px] border-[#c4001a] text-white font-[family-name:var(--font-bebas)] text-2xl tracking-[0.1em] leading-relaxed shadow-xl",children:[(0,a.jsx)("div",{className:"text-sm opacity-40 mb-2 tracking-[0.3em] uppercase italic",children:"System Memory Block:"}),h.reveal.lower]})]}),(0,a.jsx)("div",{className:"sc-root",children:d.map((e,t)=>(0,a.jsxs)("div",{className:`sc-bar-outer${s===t?" active":""}${o?" mounted":""}`,style:{transitionDelay:`${80*t}ms`},onMouseEnter:()=>c(t),onClick:()=>window.open(e.href,"_blank"),children:[(0,a.jsx)("div",{className:"sc-bar-red"}),(0,a.jsxs)("div",{className:"sc-bar",children:[(0,a.jsx)("img",{className:"sc-char",src:l[t%l.length],alt:""}),(0,a.jsx)("div",{className:"sc-bar-fill"}),(0,a.jsx)("div",{className:"sc-bar-shade"}),(0,a.jsxs)("div",{className:"sc-bar-content relative z-10 h-full flex items-center px-5",children:[(0,a.jsx)("div",{className:"sc-role",children:i[t%i.length].text}),(0,a.jsx)("div",{className:"flex-1 flex justify-center px-10",children:(0,a.jsx)("div",{className:"sc-label truncate w-full text-center",children:e.label})}),(0,a.jsx)("div",{className:"sc-stats flex items-center gap-6",children:e.stats.map(e=>(0,a.jsxs)("div",{className:"flex flex-col items-start gap-1",children:[(0,a.jsxs)("div",{className:"flex items-center gap-2",children:[(0,a.jsx)("span",{className:"sc-stat-tag px-2 py-0.5 border border-current text-[10px] leading-none",style:{color:e.color},children:e.tag}),(0,a.jsx)("span",{className:"sc-stat-num font-bold",children:e.value})]}),(0,a.jsx)("div",{className:"w-16 h-1 bg-black/30 overflow-hidden",children:(0,a.jsx)("div",{className:"h-full bg-white transition-all duration-500",style:{width:"70%",backgroundColor:e.color}})})]},e.tag))})]})]})]},e.id))}),(0,a.jsxs)("div",{className:"sc-footer mounted",children:[(0,a.jsxs)("div",{className:"sc-footer-row",children:[(0,a.jsx)("span",{className:"sc-footer-key",children:"↑↓"}),(0,a.jsx)("span",{children:"NAVIGATE ARCHIVES"})]}),(0,a.jsxs)("div",{className:"sc-footer-row",children:[(0,a.jsx)("span",{className:"sc-footer-key",children:"↵"}),(0,a.jsx)("span",{children:"VISIT REPOSITORY"})]}),(0,a.jsxs)("div",{className:"sc-footer-row",children:[(0,a.jsx)("span",{className:"sc-footer-key",children:"ESC"}),(0,a.jsx)("span",{children:"BACK"})]})]}),(0,a.jsx)("style",{children:`
        .sc-root {
          position: absolute; inset: 0; z-index: 6; pointer-events: none;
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
        .sc-stat-num { font-family: var(--font-bebas); font-size: 26px; color: #fff; }
        .sc-bar-outer.active .sc-stat-num { color: #111; }

        .sc-footer {
          position: fixed; bottom: 20px; right: 28px; display: flex; flex-direction: column; align-items: flex-end; gap: 5px; z-index: 14;
        }
        .sc-footer-row { display: flex; align-items: center; gap: 8px; color: rgba(255,255,255,0.4); font-family: var(--font-bebas); }
        .sc-footer-key { border: 1px solid rgba(255,255,255,0.2); padding: 1px 6px; font-size: 11px; }
      `})]})}e.s(["default",0,function(){return(0,a.jsx)(s.default,{variant:"default",children:(0,a.jsx)(n,{})})}],63936)}]);