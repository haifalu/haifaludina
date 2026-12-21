/* Shared by index.html and about.html: beach illustrations + the tools list.
   To add a tool, add one entry to TOOLS (icon is a 24x24 SVG body drawn in currentColor). */
(function () {
  function starPath(R, r, cx, cy) { let d = ''; for (let i = 0; i < 10; i++) { const a = Math.PI * i / 5 - Math.PI / 2, rr = i % 2 ? r : R; d += (i ? 'L' : 'M') + (cx + Math.cos(a) * rr).toFixed(1) + ' ' + (cy + Math.sin(a) * rr).toFixed(1) } return d + 'Z' }
  function starDots(R, cx, cy, col) { let s = ''; for (let i = 0; i < 5; i++) { const a = Math.PI * 2 * i / 5 - Math.PI / 2; for (let j = 1; j <= 3; j++) { const rr = R * (.25 + j * .2); s += `<circle cx="${(cx + Math.cos(a) * rr).toFixed(1)}" cy="${(cy + Math.sin(a) * rr).toFixed(1)}" r="${(3.2 - j * .6).toFixed(1)}" fill="${col}"/>` } } return s }

  window.ART = {
    scallop: `<svg viewBox="0 0 100 100"><path d="M50 90 L12 46 Q14 30 24 24 Q30 14 40 14 Q50 8 60 14 Q70 14 76 24 Q86 30 88 46 Z" fill="#f5e6d2"/>
      <path d="M50 90 L50 10 Q60 12 66 16 Q74 18 78 26 Q86 32 88 46 Z" fill="#e9d3b6" opacity=".55"/>
      <g stroke="#d4b38e" stroke-width="2.2" stroke-linecap="round" fill="none"><path d="M50 86 L18 40"/><path d="M50 86 L27 24"/><path d="M50 86 L38 15"/><path d="M50 86 L50 11"/><path d="M50 86 L62 15"/><path d="M50 86 L73 24"/><path d="M50 86 L82 40"/></g>
      <path d="M40 86 L60 86 L57 95 L43 95 Z" fill="#e2c6a2"/></svg>`,
    conch: `<svg viewBox="0 0 100 100"><path d="M16 74 C8 52 28 20 60 18 C82 17 94 32 88 50 C82 68 58 82 34 82 Z" fill="#efcfa6"/>
      <g fill="none" stroke="#d6a473" stroke-width="2.4" stroke-linecap="round"><path d="M30 70 C40 50 54 38 76 34"/><path d="M38 78 C48 62 62 52 84 48"/><path d="M24 58 C32 42 46 30 66 26"/></g>
      <path d="M62 28 C78 28 84 40 76 48 C70 54 58 50 60 42 C62 36 70 38 68 44" fill="none" stroke="#b97c48" stroke-width="3" stroke-linecap="round"/>
      <path d="M14 76 C10 62 20 54 30 58 C40 62 36 78 24 80 Z" fill="#f6d9dc"/></svg>`,
    starfish: `<svg viewBox="0 0 100 100"><path d="${starPath(44, 19, 50, 53)}" fill="#e8743b" stroke="#e8743b" stroke-width="9" stroke-linejoin="round"/>
      <path d="${starPath(30, 12, 50, 53)}" fill="#d9602a" opacity=".45"/>${starDots(44, 50, 53, '#fbc49a')}</svg>`,
    starCream: `<svg viewBox="0 0 100 100"><path d="${starPath(44, 19, 50, 53)}" fill="#f2d79c" stroke="#f2d79c" stroke-width="9" stroke-linejoin="round"/>${starDots(44, 50, 53, '#e5bd73')}</svg>`,
    pebble: `<svg viewBox="0 0 100 100"><ellipse cx="50" cy="54" rx="40" ry="30" fill="#9cc8dd"/><ellipse cx="40" cy="44" rx="16" ry="8" fill="#c8e3ef" opacity=".8"/></svg>`,
    sandDollar: `<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#f1e4cb"/><circle cx="50" cy="50" r="40" fill="none" stroke="#e0caa4" stroke-width="3"/>
      <g fill="none" stroke="#cfb184" stroke-width="2.6" stroke-linecap="round">${[0,72,144,216,288].map(a=>`<path transform="rotate(${a} 50 50)" d="M50 46 C44 36 44 24 50 18 C56 24 56 36 50 46Z"/>`).join('')}</g>
      <circle cx="50" cy="50" r="3" fill="#cfb184"/></svg>`,
    bubble: `<svg viewBox="0 0 100 100"><defs><radialGradient id="bg1" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".45" stop-color="#cdeaf7" stop-opacity=".45"/><stop offset="1" stop-color="#7cc0e0" stop-opacity=".35"/></radialGradient></defs>
      <circle cx="50" cy="50" r="44" fill="url(#bg1)" stroke="#ffffff" stroke-opacity=".8" stroke-width="2"/><ellipse cx="36" cy="32" rx="12" ry="7" fill="#fff" opacity=".9" transform="rotate(-30 36 32)"/></svg>`,
  };

  /* monochrome tool glyphs */
  const txt = (s, size) => `<text x="12" y="${size > 8 ? 15.6 : 15}" text-anchor="middle" font-size="${size}" font-weight="800" fill="currentColor" stroke="none" font-family="Plus Jakarta Sans,system-ui,sans-serif">${s}</text>`;
  const G = {
    figma: '<path d="M9 2.5h3v6H9a3 3 0 0 1 0-6zM12 2.5h3a3 3 0 0 1 0 6h-3zM9 8.5h3v6H9a3 3 0 0 1 0-6z"/><circle cx="15" cy="11.5" r="3"/><path d="M9 14.5h3v3a3 3 0 1 1-3-3z"/>',
    xd: '<rect x="3" y="3" width="18" height="18" rx="4.5"/>' + txt('Xd', 8.6),
    ps: '<rect x="3" y="3" width="18" height="18" rx="4.5"/>' + txt('Ps', 8.6),
    framer: '<path fill="currentColor" stroke="none" d="M6 2h12v7h-6zM6 9h6l6 7H6zM6 16h6v6z"/>',
    maze: '<path stroke-width="2.4" d="M3.5 17 8 8l4 7 4-7 4.5 9"/>',
    canva: '<circle cx="12" cy="12" r="9"/>' + `<text x="12" y="14.8" text-anchor="middle" font-size="7.4" font-style="italic" font-weight="700" fill="currentColor" stroke="none" font-family="Georgia,serif">Ca</text>`,
    notion: '<rect x="4" y="3.5" width="16" height="17" rx="2.5"/><path d="M9 8v8M9 8l6 8M15 8v8"/>',
    drawio: '<rect x="3" y="3" width="18" height="18" rx="4.5"/><circle cx="9" cy="14" r="2.3"/><path d="M12.5 11.5h5v5h-5zM11 6.5l2.5 2.5"/>',
    mysql: '<ellipse cx="12" cy="6" rx="7" ry="2.6"/><path d="M5 6v12c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6V6M5 12c0 1.4 3.1 2.6 7 2.6s7-1.2 7-2.6"/>',
    vscode: '<rect x="3" y="3" width="18" height="18" rx="4.5"/><path d="m10 9-3 3 3 3M14 9l3 3-3 3"/>',
    jira: '<path d="M12 3.5 16 7.5 12 11.5 8 7.5zM12 12.5l4 4-4 4-4-4z"/>',
    webflow: '<path stroke-width="2.2" d="M3 7.5 6.8 17l3.7-7 2.5 7 8-9.5"/>',
    claude: '<path stroke-width="2.2" d="M12 3.5v17M3.5 12h17M6 6l12 12M18 6 6 18"/>',
    claudeCode: '<rect x="3" y="4.5" width="18" height="15" rx="3.5"/><path d="m7 10 3 2.5L7 15M12.5 15H17"/>',
    higgsfield: '<rect x="3" y="3" width="18" height="18" rx="4.5"/><path stroke-width="2.2" d="M8.5 7.5v9M15.5 7.5v9M8.5 12h7"/>',
    magnific: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/><path fill="currentColor" stroke="none" d="M10.5 7l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9z"/>',
  };
  const spark = '<path fill="currentColor" stroke="none" d="M19.5 1.5l.9 2.4 2.4.9-2.4.9-.9 2.4-.9-2.4-2.4-.9 2.4-.9z"/>';
  const withSpark = g => `<g transform="translate(-1.6 1.6) scale(.86)">${g}</g>${spark}`;
  const svg = body => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;

  /* cat: ai | design | build. d = what I use it for (en / id) */
  window.TOOLS = [
    { n: 'Figma', cat: 'design', icon: svg(G.figma), en: 'Interface design and prototyping', id: 'Desain antarmuka dan prototipe' },
    { n: 'Adobe XD', cat: 'design', icon: svg(G.xd), en: 'Wireframes and prototypes', id: 'Wireframe dan prototipe' },
    { n: 'Framer', cat: 'design', icon: svg(G.framer), en: 'Interactive prototypes and sites', id: 'Prototipe interaktif dan website' },
    { n: 'Maze', cat: 'design', icon: svg(G.maze), en: 'Usability testing', id: 'Uji usability' },
    { n: 'Adobe Photoshop', cat: 'design', icon: svg(G.ps), en: 'Image editing', id: 'Edit gambar' },
    { n: 'Canva', cat: 'design', icon: svg(G.canva), en: 'Social and marketing visuals', id: 'Visual sosial dan marketing' },
    { n: 'Claude Code', cat: 'ai', icon: svg(G.claudeCode), en: 'Building prototypes and pages with an AI coding agent', id: 'Membangun prototipe dan halaman dengan agen coding AI' },
    { n: 'Claude', cat: 'ai', icon: svg(G.claude), en: 'Research synthesis and UX writing', id: 'Merangkum riset dan UX writing' },
    { n: 'Figma AI', cat: 'ai', icon: svg(withSpark(G.figma)), en: 'Faster first drafts inside Figma', id: 'Draft awal lebih cepat di Figma' },
    { n: 'Higgsfield', cat: 'ai', icon: svg(G.higgsfield), en: 'AI images and video for mockups', id: 'Gambar dan video AI untuk mockup' },
    { n: 'Magnific', cat: 'ai', icon: svg(G.magnific), en: 'AI image generation and upscaling', id: 'Generate dan upscale gambar dengan AI' },
    { n: 'Canva AI', cat: 'ai', icon: svg(withSpark(G.canva)), en: 'Quick AI visuals for social content', id: 'Visual AI cepat untuk konten sosial' },
    { n: 'Notion AI', cat: 'ai', icon: svg(withSpark(G.notion)), en: 'Summaries from research notes', id: 'Ringkasan dari catatan riset' },
    { n: 'Notion', cat: 'build', icon: svg(G.notion), en: 'Docs and project notes', id: 'Dokumen dan catatan proyek' },
    { n: 'Draw.io', cat: 'build', icon: svg(G.drawio), en: 'User flows and system diagrams', id: 'User flow dan diagram sistem' },
    { n: 'Jira', cat: 'build', icon: svg(G.jira), en: 'Backlogs and sprints', id: 'Backlog dan sprint' },
    { n: 'VS Code', cat: 'build', icon: svg(G.vscode), en: 'Writing code', id: 'Menulis kode' },
    { n: 'MySQL Workbench', cat: 'build', icon: svg(G.mysql), en: 'Database design', id: 'Desain database' },
    { n: 'Webflow', cat: 'build', icon: svg(G.webflow), en: 'Building websites', id: 'Membangun website' },
  ];
  /* projects shown on the home page; the nav menu on both pages lists them too.
     d is a description key in index.html's copy. */
  window.PROJECTS = {
    recent: [
      {t:'Kimee',y:'2026',tags:['Contract','UI/UX Designer'],img:'assets/projects/kimee.jpg',url:'kimee.html'},
      {t:'Quiz Pro',y:'2026',tags:['UI/UX Designer'],img:'assets/projects/quiz-pro.jpg',url:'project.html?p=quiz-pro'},
      {t:'Book Snap',y:'2026',tags:['UI/UX Designer'],img:'assets/projects/book-snap.jpg',url:'project.html?p=book-snap'},
      {t:'RusVPN',y:'2026',tags:['UI/UX Designer'],img:'assets/projects/rusvpn.jpg',url:'project.html?p=rusvpn'},
      {t:'Pipo Mori',y:'2026',tags:['UI/UX Designer'],img:'assets/projects/pipo-mori.jpg',url:'project.html?p=pipo-mori'},
      {t:'DramaChi',y:'2026',tags:['UI/UX Designer'],img:'assets/projects/dramachi.jpg',url:'project.html?p=dramachi'},
      {t:'Mega Combo',y:'2026',tags:['UI/UX Designer'],img:'assets/projects/mega-combo.jpg',url:'project.html?p=mega-combo'},
      {t:'Growth Plus',y:'2026',tags:['UI/UX Designer'],img:'assets/projects/growth-plus.jpg',url:'project.html?p=growth-plus'},
      {t:'GameJoy',y:'2026',tags:['UI/UX Designer'],img:'assets/projects/gamejoy.jpg',url:'project.html?p=gamejoy'},
      {t:'Life Fit',y:'2026',tags:['UI/UX Designer'],img:'assets/projects/life-fit.jpg',url:'project.html?p=life-fit'},
      {t:'Coffe Dewa',y:'2026',tags:['Contract','UI/UX Designer'],img:'assets/projects/coffe-dewa.jpg',url:'project.html?p=coffe-dewa'},
      {t:'Lunette',y:'2026',tags:['Contract','UI/UX Designer'],img:'assets/projects/lunette.jpg'},
      {t:'CMS Equipment Interchange Receipt (EIR) Laos',y:'2026',tags:['Contract','UI/UX Designer'],img:'assets/projects/eir-laos.jpg'},
      {t:'Caraka Youth Clinic',y:'2026',tags:['Project Based','UI/UX Designer'],img:'assets/projects/coraka.jpg'},
    ],
    older: [
      {t:'SAKURA',y:'2025',d:'d.sakura',tags:['UI/UX Designer'],img:'assets/projects/sakura.jpg',fit:1},
      {t:'Online Single Submission (OSS)',y:'2024-2025',d:'d.oss',tags:['Product Designer','UI/UX Designer'],img:'assets/projects/oss.jpg',fit:1},
      {t:'Web Rumah Sulam Sefni',y:'2024',d:'d.sefni',tags:['Software Engineer','System Analyst','UI/UX Designer'],img:'assets/projects/rumah-sulam-sefni.jpg',fit:1},
      {t:'Tenang',y:'2024',d:'d.tenang',tags:['UX Designer','Graphic Designer'],img:'assets/projects/tenang.jpg',fit:1},
      {t:'Budget Mate',y:'2023',d:'d.budget',tags:['UI/UX Designer'],img:'assets/projects/budget-mate.jpg',fit:1},
      {t:'Giant Hypermart',y:'2023',d:'d.giant',tags:['System Analyst','UI/UX Designer'],img:'assets/projects/giant-hypermart.jpg',fit:1},
      {t:'Hereyugo.id',y:'2023',d:'d.social',tags:['Graphic Designer'],img:'assets/projects/hereyugo.jpg'},
      {t:'Kreativa Scope',y:'2023',d:'d.social',tags:['Graphic Designer'],img:'assets/projects/kreativo-scoope.jpg'},
    ],
  };
  window.slug = t => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

  window.TOOL_CATS = {
    design: { en: 'Design & research', id: 'Desain & riset' },
    ai: { en: 'AI', id: 'AI' },
    build: { en: 'Docs & build', id: 'Dokumen & build' },
  };
})();
