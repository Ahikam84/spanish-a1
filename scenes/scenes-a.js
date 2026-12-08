/* Home-screen scenes, one per unit. Each is a 336×330 SVG; the key elements sit between y≈40 and y≈210,
   because the lower part fades into the dark title card. Ids are prefixed per scene so they can share a page.
   Over the course the light moves from dawn (unit 1) to night (unit 12). */
const SCENES = {};

/* 1 · ¡Hola! — dawn over a white Andalusian village */
SCENES[1] = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 336 330" preserveAspectRatio="xMidYMid slice">
 <defs><linearGradient id="s1sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7FC1DE"/><stop offset=".55" stop-color="#CFE6EE"/><stop offset="1" stop-color="#F8DDB0"/></linearGradient></defs>
 <rect width="336" height="330" fill="url(#s1sky)"/>
 <g transform="translate(0 -58)">
  <circle cx="70" cy="190" r="38" fill="#FFE7A3"/>
  <g fill="#fff" opacity=".9"><ellipse cx="230" cy="96" rx="34" ry="10"/><ellipse cx="252" cy="88" rx="20" ry="10"/><ellipse cx="96" cy="120" rx="26" ry="8"/></g>
  <path d="M0 214 Q80 186 170 202 T336 196 L336 400 L0 400Z" fill="#D9C7A4"/>
  <g fill="#F7F1E6"><rect x="40" y="196" width="16" height="12"/><rect x="62" y="200" width="12" height="10"/><rect x="250" y="188" width="18" height="14"/><rect x="274" y="192" width="12" height="10"/></g>
  <rect x="150" y="132" width="34" height="110" fill="#F7F1E6"/><path d="M146 134 L167 104 L188 134Z" fill="#C4572F"/><rect x="160" y="146" width="14" height="20" rx="7" fill="#5A4636"/><circle cx="167" cy="186" r="7" fill="#fff" stroke="#C9B48E" stroke-width="2"/>
  <rect x="0" y="222" width="92" height="180" fill="#FBF8F2"/><path d="M-4 224 L44 204 L96 224Z" fill="#C4572F"/>
  <rect x="16" y="244" width="16" height="22" fill="#2F6E9E"/><rect x="58" y="244" width="16" height="22" fill="#2F6E9E"/>
  <rect x="12" y="266" width="24" height="4" fill="#8A6A43"/><g fill="#D7263D"><circle cx="16" cy="264" r="3"/><circle cx="24" cy="263" r="3"/><circle cx="32" cy="264" r="3"/></g>
  <rect x="96" y="238" width="76" height="160" fill="#F4EDE0"/><path d="M92 240 L134 222 L176 240Z" fill="#B44B28"/>
  <rect x="110" y="258" width="14" height="20" fill="#2F6E9E"/><rect x="144" y="258" width="14" height="20" fill="#2F6E9E"/>
  <rect x="196" y="228" width="140" height="170" fill="#FBF8F2"/><path d="M190 230 L262 206 L342 230Z" fill="#C4572F"/>
  <rect x="212" y="248" width="18" height="24" fill="#2F6E9E"/><rect x="250" y="248" width="18" height="24" fill="#2F6E9E"/><rect x="290" y="248" width="18" height="24" fill="#2F6E9E"/>
  <rect x="246" y="272" width="26" height="4" fill="#8A6A43"/><g fill="#E3A600"><circle cx="251" cy="270" r="3"/><circle cx="259" cy="269" r="3"/><circle cx="267" cy="270" r="3"/></g>
  <path d="M84 214 Q170 244 256 212" fill="none" stroke="#6B5640" stroke-width="1.2"/>
  <g><path d="M98 220 l6 12 l6 -10z" fill="#B4232A"/><path d="M118 227 l6 12 l6 -9z" fill="#E3A600"/><path d="M140 231 l6 12 l6 -12z" fill="#B4232A"/><path d="M162 233 l6 12 l6 -12z" fill="#E3A600"/><path d="M184 231 l6 12 l6 -12z" fill="#B4232A"/><path d="M206 227 l6 12 l6 -10z" fill="#E3A600"/><path d="M228 221 l6 11 l6 -9z" fill="#B4232A"/></g>
 </g></svg>`;

/* 2 · ¿Quién eres? — morning arrival under the iron-and-glass roof of a Spanish station */
SCENES[2] = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 336 330" preserveAspectRatio="xMidYMid slice">
 <defs><linearGradient id="s2sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8CC8E6"/><stop offset="1" stop-color="#E6F2F2"/></linearGradient></defs>
 <rect width="336" height="330" fill="url(#s2sky)"/>
 <!-- brick end walls -->
 <rect x="0" y="70" width="28" height="260" fill="#B65A3C"/><rect x="308" y="70" width="28" height="260" fill="#B65A3C"/>
 <g fill="#9E4A30"><rect x="0" y="90" width="28" height="4"/><rect x="0" y="120" width="28" height="4"/><rect x="0" y="150" width="28" height="4"/><rect x="308" y="90" width="28" height="4"/><rect x="308" y="120" width="28" height="4"/><rect x="308" y="150" width="28" height="4"/></g>
 <!-- the vaulted iron roof -->
 <path d="M28 150 Q168 -10 308 150" fill="none" stroke="#4A4F57" stroke-width="7"/>
 <path d="M28 150 Q168 30 308 150" fill="#DDEEF4" opacity=".55"/>
 <g stroke="#4A4F57" stroke-width="2.5" fill="none"><path d="M60 112 L60 150"/><path d="M98 82 L98 150"/><path d="M136 66 L136 150"/><path d="M168 62 L168 150"/><path d="M200 66 L200 150"/><path d="M238 82 L238 150"/><path d="M276 112 L276 150"/><path d="M28 150 H308"/></g>
 <!-- station clock -->
 <path d="M168 150 V168" stroke="#4A4F57" stroke-width="3"/><circle cx="168" cy="182" r="15" fill="#FBF8F2" stroke="#4A4F57" stroke-width="3"/><path d="M168 182 V172 M168 182 L175 186" stroke="#1C1412" stroke-width="2"/>
 <!-- sign -->
 <rect x="42" y="160" width="74" height="18" rx="3" fill="#1D4E89"/><text x="79" y="173" text-anchor="middle" font-family="Heebo,Arial" font-size="10" font-weight="700" fill="#fff">MADRID</text>
 <!-- train nose and platform -->
 <path d="M190 236 L190 196 Q190 180 214 178 L308 178 L308 236Z" fill="#F4F1EC"/><path d="M190 214 L308 214 L308 224 L190 224Z" fill="#B4232A"/><rect x="216" y="188" width="40" height="16" rx="5" fill="#2B3440"/><rect x="264" y="188" width="38" height="16" rx="4" fill="#2B3440"/>
 <rect x="0" y="236" width="336" height="94" fill="#C9BBA4"/><rect x="0" y="236" width="336" height="5" fill="#E3A600"/>
 <!-- suitcase and a traveller -->
 <rect x="70" y="198" width="34" height="38" rx="5" fill="#B4232A"/><rect x="80" y="190" width="14" height="9" rx="3" fill="none" stroke="#7A1A1F" stroke-width="3"/><rect x="72" y="214" width="30" height="4" fill="#E3A600"/>
 <g fill="#3A2A26"><circle cx="128" cy="178" r="9"/><path d="M116 236 L118 196 Q128 188 138 196 L140 236Z"/></g>
</svg>`;

/* 3 · Mi familia — a Córdoba patio: blue flowerpots on white walls, a fountain and the family table */
SCENES[3] = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 336 330" preserveAspectRatio="xMidYMid slice">
 <defs><g id="s3pot"><path d="M0 0 h12 l-2 12 h-8z" fill="#1D5FA8"/><circle cx="2" cy="-3" r="4" fill="#4E9A3C"/><circle cx="10" cy="-3" r="4" fill="#4E9A3C"/><circle cx="4" cy="-6" r="3" fill="#D7263D"/><circle cx="9" cy="-7" r="3" fill="#E84A5F"/></g><linearGradient id="s3sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5DB2E0"/><stop offset="1" stop-color="#BFE2F2"/></linearGradient></defs>
 <rect width="336" height="330" fill="url(#s3sky)"/>
 <rect x="0" y="62" width="336" height="268" fill="#FBF8F2"/>
 <path d="M0 62 H336 V74 H0Z" fill="#C4572F"/>
 <!-- arches -->
 <g fill="#E9E1D2"><path d="M22 240 V140 a30 30 0 0 1 60 0 V240Z"/><path d="M254 240 V140 a30 30 0 0 1 60 0 V240Z"/></g>
 <g fill="#2F6E9E"><path d="M30 240 V146 a22 22 0 0 1 44 0 V240Z" opacity=".25"/><path d="M262 240 V146 a22 22 0 0 1 44 0 V240Z" opacity=".25"/></g>
 <!-- blue pots with geraniums, in rows on the wall -->

 <g>
  <use href="#s3pot" x="104" y="96"/><use href="#s3pot" x="128" y="92"/><use href="#s3pot" x="152" y="96"/><use href="#s3pot" x="176" y="92"/><use href="#s3pot" x="200" y="96"/><use href="#s3pot" x="224" y="92"/>
  <use href="#s3pot" x="116" y="126"/><use href="#s3pot" x="140" y="122"/><use href="#s3pot" x="190" y="122"/><use href="#s3pot" x="214" y="126"/>
  <use href="#s3pot" x="40" y="100"/><use href="#s3pot" x="64" y="100"/><use href="#s3pot" x="272" y="100"/><use href="#s3pot" x="296" y="100"/>
 </g>
 <!-- fountain -->
 <ellipse cx="168" cy="214" rx="44" ry="11" fill="#8CC6E3" stroke="#6AA8C8" stroke-width="2"/><rect x="163" y="176" width="10" height="36" fill="#D9C7A4"/><ellipse cx="168" cy="176" rx="18" ry="6" fill="#8CC6E3" stroke="#6AA8C8"/>
 <path d="M168 170 Q158 158 152 172 M168 170 Q178 158 184 172" stroke="#8CC6E3" stroke-width="2" fill="none"/>
 <!-- floor and the family table with a paella -->
 <rect x="0" y="236" width="336" height="94" fill="#C98A5A"/>
 <g stroke="#B57446" stroke-width="1"><path d="M0 256 H336 M0 280 H336 M56 236 V330 M112 236 V330 M168 236 V330 M224 236 V330 M280 236 V330"/></g>
 <rect x="230" y="200" width="70" height="6" rx="3" fill="#7A4A2A"/><rect x="236" y="206" width="5" height="30" fill="#7A4A2A"/><rect x="290" y="206" width="5" height="30" fill="#7A4A2A"/>
 <ellipse cx="265" cy="198" rx="20" ry="5" fill="#E3A600" stroke="#2B2B2B" stroke-width="2"/><g fill="#D7263D"><circle cx="258" cy="197" r="1.6"/><circle cx="270" cy="198" r="1.6"/></g>
 <g fill="#3A2A26"><circle cx="222" cy="182" r="7"/><path d="M214 236 V196 q8 -6 16 0 V236Z"/><circle cx="310" cy="184" r="6"/><path d="M304 236 V198 q6 -5 12 0 V236Z"/></g>
</svg>`;

/* 4 · Mi casa — a narrow street of balconies with wrought-iron rails and flowers */
SCENES[4] = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 336 330" preserveAspectRatio="xMidYMid slice">
 <defs><linearGradient id="s4sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6FB6DC"/><stop offset="1" stop-color="#D9EDF2"/></linearGradient></defs>
 <rect width="336" height="330" fill="url(#s4sky)"/>
 <!-- left facade, ochre -->
 <path d="M0 30 L120 52 L120 330 L0 330Z" fill="#E7B45C"/>
 <!-- right facade, pink -->
 <path d="M336 30 L216 52 L216 330 L336 330Z" fill="#E59A86"/>
 <!-- far facade, cream, at the end of the street -->
 <rect x="120" y="96" width="96" height="234" fill="#F3E3C4"/><path d="M116 98 L168 80 L220 98Z" fill="#C4572F"/>
 <rect x="150" y="120" width="36" height="46" rx="18" fill="#2F6E9E"/>
 <!-- windows with balconies, left -->
 <g>
  <rect x="24" y="78" width="30" height="44" fill="#2F6E9E"/><rect x="76" y="86" width="26" height="40" fill="#2F6E9E"/>
  <rect x="18" y="120" width="42" height="4" fill="#2B2B2B"/><g stroke="#2B2B2B" stroke-width="1.6"><path d="M20 124 v12 M28 124 v12 M36 124 v12 M44 124 v12 M52 124 v12 M58 124 v12"/></g><rect x="18" y="135" width="42" height="3" fill="#2B2B2B"/>
  <g fill="#D7263D"><circle cx="24" cy="117" r="4"/><circle cx="34" cy="116" r="4"/><circle cx="50" cy="117" r="4"/></g><g fill="#4E9A3C"><circle cx="29" cy="118" r="3"/><circle cx="44" cy="118" r="3"/></g>
  <rect x="24" y="170" width="30" height="44" fill="#2F6E9E"/><rect x="18" y="212" width="42" height="4" fill="#2B2B2B"/><g stroke="#2B2B2B" stroke-width="1.6"><path d="M20 216 v12 M30 216 v12 M40 216 v12 M50 216 v12 M58 216 v12"/></g>
 </g>
 <!-- windows with balconies, right -->
 <g>
  <rect x="282" y="78" width="30" height="44" fill="#1D4E89"/><rect x="234" y="86" width="26" height="40" fill="#1D4E89"/>
  <rect x="276" y="120" width="42" height="4" fill="#2B2B2B"/><g stroke="#2B2B2B" stroke-width="1.6"><path d="M278 124 v12 M286 124 v12 M294 124 v12 M302 124 v12 M310 124 v12 M316 124 v12"/></g><rect x="276" y="135" width="42" height="3" fill="#2B2B2B"/>
  <g fill="#E3A600"><circle cx="282" cy="117" r="4"/><circle cx="296" cy="116" r="4"/><circle cx="310" cy="117" r="4"/></g>
  <rect x="282" y="170" width="30" height="44" fill="#1D4E89"/>
 </g>
 <!-- washing line across the street -->
 <path d="M60 150 Q168 176 276 150" fill="none" stroke="#5A4636" stroke-width="1.2"/>
 <path d="M110 160 h16 v20 h-16z" fill="#FBF8F2"/><path d="M136 164 h14 l2 18 h-18z" fill="#B4232A"/><path d="M186 164 h16 v16 h-16z" fill="#E3A600"/><path d="M212 160 h14 v18 h-14z" fill="#8CC6E3"/>
 <!-- street lamp -->
 <path d="M216 120 h-14 v8" stroke="#2B2B2B" stroke-width="2" fill="none"/><path d="M196 128 h12 l-2 12 h-8z" fill="#2B2B2B"/><rect x="198" y="132" width="8" height="6" fill="#FFD27A"/>
 <!-- cobbles -->
 <path d="M120 330 L0 330 L0 236 L120 236Z" fill="#C9A26A"/><path d="M216 236 L336 236 L336 330 L216 330Z" fill="#D88C78"/>
 <rect x="0" y="236" width="336" height="94" fill="#BCA98C"/>
 <g fill="#A8957A"><circle cx="40" cy="252" r="5"/><circle cx="70" cy="262" r="5"/><circle cx="110" cy="250" r="5"/><circle cx="160" cy="258" r="5"/><circle cx="210" cy="250" r="5"/><circle cx="260" cy="262" r="5"/><circle cx="300" cy="252" r="5"/></g>
 <!-- front door with house number -->
 <rect x="74" y="184" width="30" height="52" rx="3" fill="#7A2E22"/><rect x="82" y="174" width="14" height="8" rx="2" fill="#FBF8F2" stroke="#1D4E89"/><text x="89" y="181" text-anchor="middle" font-family="Heebo,Arial" font-size="7" fill="#1D4E89">4</text>
</svg>`;

/* 5 · Mi día a día — mid-morning in a Plaza Mayor: arcades, clock tower and café umbrellas */
SCENES[5] = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 336 330" preserveAspectRatio="xMidYMid slice">
 <defs><linearGradient id="s5sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#79BFE2"/><stop offset="1" stop-color="#F3E6C9"/></linearGradient></defs>
 <rect width="336" height="330" fill="url(#s5sky)"/>
 <!-- the square's red facade -->
 <rect x="0" y="96" width="336" height="234" fill="#B5543A"/>
 <g fill="#E8C9A0"><rect x="0" y="96" width="336" height="6"/></g>
 <!-- clock tower in the middle -->
 <rect x="138" y="34" width="60" height="100" fill="#B5543A"/><path d="M132 36 L168 6 L204 36Z" fill="#3A3F48"/><rect x="164" y="0" width="8" height="10" fill="#3A3F48"/>
 <circle cx="168" cy="66" r="17" fill="#FBF8F2" stroke="#3A3F48" stroke-width="3"/><path d="M168 66 V54 M168 66 L178 70" stroke="#1C1412" stroke-width="2.5" stroke-linecap="round"/>
 <g fill="#E8C9A0"><rect x="146" y="98" width="12" height="20"/><rect x="178" y="98" width="12" height="20"/></g>
 <!-- rows of windows with small balconies -->
 <g fill="#3A2A26"><rect x="14" y="112" width="12" height="18"/><rect x="44" y="112" width="12" height="18"/><rect x="74" y="112" width="12" height="18"/><rect x="104" y="112" width="12" height="18"/><rect x="220" y="112" width="12" height="18"/><rect x="250" y="112" width="12" height="18"/><rect x="280" y="112" width="12" height="18"/><rect x="310" y="112" width="12" height="18"/></g>
 <g fill="#2B2B2B"><rect x="10" y="130" width="20" height="3"/><rect x="40" y="130" width="20" height="3"/><rect x="70" y="130" width="20" height="3"/><rect x="100" y="130" width="20" height="3"/><rect x="216" y="130" width="20" height="3"/><rect x="246" y="130" width="20" height="3"/><rect x="276" y="130" width="20" height="3"/><rect x="306" y="130" width="20" height="3"/></g>
 <!-- arcade -->
 <g fill="#7A3524"><path d="M8 210 V170 a14 14 0 0 1 28 0 V210Z"/><path d="M50 210 V170 a14 14 0 0 1 28 0 V210Z"/><path d="M92 210 V170 a14 14 0 0 1 28 0 V210Z"/><path d="M134 210 V170 a14 14 0 0 1 28 0 V210Z"/><path d="M176 210 V170 a14 14 0 0 1 28 0 V210Z"/><path d="M218 210 V170 a14 14 0 0 1 28 0 V210Z"/><path d="M260 210 V170 a14 14 0 0 1 28 0 V210Z"/><path d="M302 210 V170 a14 14 0 0 1 28 0 V210Z"/></g>
 <rect x="0" y="208" width="336" height="122" fill="#D9C3A0"/>
 <!-- café umbrellas, tables, coffee -->
 <g><path d="M30 196 q34 -26 68 0z" fill="#FBF8F2"/><path d="M30 196 q17 -26 34 0z" fill="#B4232A" opacity=".85"/><rect x="62" y="196" width="3" height="26" fill="#5A4636"/></g>
 <g><path d="M238 196 q34 -26 68 0z" fill="#FBF8F2"/><path d="M272 196 q17 -26 34 0z" fill="#E3A600" opacity=".9"/><rect x="270" y="196" width="3" height="26" fill="#5A4636"/></g>
 <g fill="#5A4636"><rect x="46" y="220" width="36" height="4" rx="2"/><rect x="254" y="220" width="36" height="4" rx="2"/></g>
 <g fill="#FBF8F2"><rect x="56" y="212" width="8" height="8" rx="2"/><rect x="266" y="212" width="8" height="8" rx="2"/></g>
 <!-- pigeons -->
 <g fill="#6E7480"><ellipse cx="150" cy="226" rx="7" ry="4"/><circle cx="156" cy="222" r="3"/><ellipse cx="190" cy="230" rx="7" ry="4"/><circle cx="184" cy="226" r="3"/></g>
</svg>`;

/* 6 · Comer y beber — golden hour at a tapas bar: hams in the window, barrels as tables */
SCENES[6] = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 336 330" preserveAspectRatio="xMidYMid slice">
 <defs><linearGradient id="s6sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9A04F"/><stop offset="1" stop-color="#F6CF8E"/></linearGradient></defs>
 <rect width="336" height="330" fill="url(#s6sky)"/>
 <circle cx="62" cy="96" r="30" fill="#FFE3A3"/>
 <!-- rooftops behind -->
 <path d="M0 120 L30 120 L30 96 L58 82 L86 96 L86 118 L250 118 L250 90 L264 78 L278 90 L278 120 L336 120 L336 330 L0 330Z" fill="#9A4A2E"/>
 <!-- the bar's facade -->
 <rect x="40" y="108" width="256" height="222" fill="#F3E3C4"/>
 <rect x="40" y="108" width="256" height="10" fill="#C4572F"/>
 <!-- sign -->
 <rect x="104" y="124" width="128" height="26" rx="4" fill="#7A1A1F"/><text x="168" y="142" text-anchor="middle" font-family="Georgia,serif" font-size="15" font-weight="700" fill="#F6CF8E" letter-spacing="2">BAR · TAPAS</text>
 <!-- window with hanging hams -->
 <rect x="56" y="160" width="104" height="70" fill="#3A1A1A"/><rect x="56" y="160" width="104" height="70" fill="#FFD27A" opacity=".25"/>
 <path d="M60 164 H156" stroke="#5A4636" stroke-width="2"/>
 <g fill="#8A3A24"><path d="M74 166 q-8 22 0 40 q10 6 14 -6 q2 -20 -8 -34z"/><path d="M104 166 q-8 22 0 40 q10 6 14 -6 q2 -20 -8 -34z"/><path d="M134 166 q-8 22 0 40 q10 6 14 -6 q2 -20 -8 -34z"/></g>
 <g fill="#F3E3C4"><rect x="76" y="164" width="4" height="6"/><rect x="106" y="164" width="4" height="6"/><rect x="136" y="164" width="4" height="6"/></g>
 <!-- open door -->
 <rect x="186" y="160" width="46" height="76" fill="#5A2418"/><rect x="190" y="164" width="38" height="72" fill="#FFD27A" opacity=".55"/>
 <!-- barrel tables with wine and a tapa -->
 <rect x="0" y="236" width="336" height="94" fill="#B9946A"/>
 <g><rect x="248" y="194" width="34" height="42" rx="8" fill="#8A4B1C"/><rect x="248" y="204" width="34" height="3" fill="#5A3010"/><rect x="248" y="222" width="34" height="3" fill="#5A3010"/>
  <path d="M256 184 q4 8 0 10 h4 q-4 -2 0 -10z" fill="#7A1A1F"/><rect x="257" y="194" width="2" height="0"/><path d="M254 182 h8 q0 8 -4 8 q-4 0 -4 -8z" fill="#7A1A1F"/><path d="M258 190 v4" stroke="#7A1A1F" stroke-width="1.5"/>
  <ellipse cx="272" cy="192" rx="8" ry="3" fill="#FBF8F2"/><circle cx="270" cy="190" r="2.5" fill="#E3A600"/><circle cx="275" cy="190" r="2" fill="#4E9A3C"/></g>
 <!-- string of lights -->
 <path d="M40 104 Q168 128 296 104" fill="none" stroke="#5A4030" stroke-width="1"/>
 <g fill="#FFE29A"><circle cx="72" cy="110" r="3"/><circle cx="110" cy="116" r="3"/><circle cx="150" cy="118" r="3"/><circle cx="190" cy="118" r="3"/><circle cx="230" cy="115" r="3"/><circle cx="266" cy="110" r="3"/></g>
</svg>`;
