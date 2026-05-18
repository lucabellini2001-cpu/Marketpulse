<!DOCTYPE html>
<html lang="it">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Market Pulse</title>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;1,400&family=JetBrains+Mono:wght@300;400;500&family=Figtree:wght@400;500;600&display=swap" rel="stylesheet">
<script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js"></script>
<style>
:root {
  --bg:        #f4f1eb;
  --bg2:       #ede9e0;
  --surface:   #ffffff;
  --surface2:  #f9f7f3;
  --border:    #ddd8ce;
  --border2:   #c8c2b6;
  --ink:       #1a1612;
  --ink2:      #4a4540;
  --ink3:      #8a8278;
  --gold:      #b8860b;
  --gold2:     #d4a017;
  --green:     #2d6a4f;
  --green-bg:  #eaf4ef;
  --red:       #a02020;
  --red-bg:    #faeaea;
  --amber:     #8a6520;
  --amber-bg:  #fdf3e3;
  --blue:      #1a4a7a;
  --sh:        0 2px 12px rgba(0,0,0,.07);
  --sh2:       0 4px 24px rgba(0,0,0,.11);
}
*{margin:0;padding:0;box-sizing:border-box}
body{
  background:var(--bg);
  color:var(--ink);
  font-family:'Figtree',sans-serif;
  min-height:100vh;
  background-image:url("data:image/svg+xml,%3Csvg width='60' height='60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23b8860b' fill-opacity='.04'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/svg%3E");
}

/* ── HEADER ── */
header{background:var(--ink);color:#f4f1eb;padding:0 48px;display:flex;align-items:center;justify-content:space-between;height:72px;gap:24px}
.brand{display:flex;align-items:baseline;gap:12px}
.brand h1{font-family:'Playfair Display',serif;font-size:1.6rem;font-weight:600;color:#f4f1eb}
.brand h1 em{color:var(--gold2);font-style:italic}
.brand-sub{font-family:'JetBrains Mono',monospace;font-size:.58rem;letter-spacing:.2em;text-transform:uppercase;color:#6a6258;padding-bottom:2px}
.hdr-right{display:flex;align-items:center;gap:20px}
.upd{font-family:'JetBrains Mono',monospace;font-size:.62rem;color:#6a6258;text-align:right;line-height:1.5}
.upd strong{color:var(--gold2);display:block}
.btn{background:var(--gold);color:#fff;border:none;border-radius:5px;padding:9px 18px;font-family:'Figtree',sans-serif;font-size:.82rem;font-weight:600;cursor:pointer;display:flex;align-items:center;gap:7px;transition:background .2s}
.btn:hover{background:var(--gold2)}
.btn:disabled{opacity:.5;pointer-events:none}

/* ── NAV ── */
nav{background:var(--surface);border-bottom:1px solid var(--border);padding:0 48px;display:flex;gap:0;overflow-x:auto;box-shadow:var(--sh)}
.ntab{padding:16px 22px;font-family:'JetBrains Mono',monospace;font-size:.65rem;letter-spacing:.15em;text-transform:uppercase;color:var(--ink3);cursor:pointer;border:none;background:none;border-bottom:3px solid transparent;margin-bottom:-1px;transition:all .2s;white-space:nowrap;display:flex;align-items:center;gap:7px}
.ntab:hover{color:var(--ink)}
.ntab.active{color:var(--ink);border-bottom-color:var(--gold);font-weight:500}
.ndot{width:7px;height:7px;border-radius:50%;flex-shrink:0}

/* ── MAIN ── */
main{padding:36px 48px 72px;max-width:1500px;margin:0 auto}
.panel{display:none}
.panel.active{display:block;animation:fu .3s ease}
@keyframes fu{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}

/* ── STRIP ── */
.strip{display:grid;grid-template-columns:repeat(auto-fill,minmax(155px,1fr));gap:14px;margin-bottom:32px}
.pill{background:var(--surface);border:1px solid var(--border);border-radius:10px;padding:16px 18px;box-shadow:var(--sh);position:relative;overflow:hidden}
.pill::before{content:'';position:absolute;top:0;left:0;right:0;height:3px}
.pill.eq::before{background:var(--gold)}
.pill.bo::before{background:var(--blue)}
.pill.co::before{background:var(--green)}
.pill.ma::before{background:#7a4a9a}
.pill.se::before{background:var(--amber)}
.plabel{font-family:'JetBrains Mono',monospace;font-size:.57rem;letter-spacing:.18em;text-transform:uppercase;color:var(--ink3);margin-bottom:5px}
.pval{font-family:'Playfair Display',serif;font-size:1.55rem;font-weight:600;line-height:1}
.pchg{font-family:'JetBrains Mono',monospace;font-size:.67rem;font-weight:500;margin-top:4px}
.up{color:var(--green)}.down{color:var(--red)}.flat{color:var(--ink3)}

/* ── SCORE BAR ── */
.scorewrap{margin-bottom:32px}
.scoretitle{font-family:'JetBrains Mono',monospace;font-size:.6rem;letter-spacing:.15em;text-transform:uppercase;color:var(--ink3);margin-bottom:8px}
.scorebar{display:flex;height:9px;border-radius:99px;overflow:hidden;gap:2px}
.scoreseg{height:100%;border-radius:99px;transition:flex .9s ease}
.scorelegend{display:flex;gap:20px;margin-top:8px}
.scorelegend span{font-family:'JetBrains Mono',monospace;font-size:.6rem;color:var(--ink3);display:flex;align-items:center;gap:5px}
.sdot{width:7px;height:7px;border-radius:50%;flex-shrink:0}

/* ── SECTION TITLE ── */
.stitle{display:flex;align-items:baseline;gap:14px;margin-bottom:22px}
.stitle h2{font-family:'Playfair Display',serif;font-size:1.35rem;font-weight:600}
.stitle p{font-size:.8rem;color:var(--ink3)}

/* ── CARDS ── */
.cgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(310px,1fr));gap:18px;margin-bottom:40px}
.mcard{background:var(--surface);border:1px solid var(--border);border-radius:12px;overflow:hidden;box-shadow:var(--sh);transition:box-shadow .2s,transform .2s}
.mcard:hover{box-shadow:var(--sh2);transform:translateY(-2px)}
.chead{padding:18px 20px 14px;border-bottom:1px solid var(--border);display:flex;align-items:flex-start;justify-content:space-between;gap:12px}
.cticker{font-family:'JetBrains Mono',monospace;font-size:.58rem;letter-spacing:.2em;text-transform:uppercase;color:var(--ink3);margin-bottom:3px}
.cname{font-family:'Playfair Display',serif;font-size:.98rem;font-weight:600;line-height:1.3}
.cvalarea{text-align:right;flex-shrink:0}
.cprice{font-family:'JetBrains Mono',monospace;font-size:1.2rem;font-weight:500}
.cchg{font-family:'JetBrains Mono',monospace;font-size:.7rem;font-weight:500;margin-top:2px}
.cchart{padding:12px 14px;height:105px;position:relative}
.cfoot{padding:12px 18px;border-top:1px solid var(--border);background:var(--surface2);display:flex;align-items:center;justify-content:space-between;gap:8px}
.cdesc{font-size:.72rem;color:var(--ink3);line-height:1.45;flex:1}
.sbadge{padding:4px 10px;border-radius:4px;font-family:'JetBrains Mono',monospace;font-size:.57rem;letter-spacing:.1em;text-transform:uppercase;font-weight:500;flex-shrink:0}
.sbadge.bull{background:var(--green-bg);color:var(--green)}
.sbadge.bear{background:var(--red-bg);color:var(--red)}
.sbadge.neut{background:var(--amber-bg);color:var(--amber)}
.sbadge.load{background:var(--bg2);color:var(--ink3)}

/* ── TV CHARTS ── */
.tvgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(460px,1fr));gap:18px;margin-bottom:40px}
.tvcard{background:var(--surface);border:1px solid var(--border);border-radius:12px;overflow:hidden;box-shadow:var(--sh)}
.tvhead{padding:14px 20px;border-bottom:1px solid var(--border);display:flex;justify-content:space-between;align-items:center}
.tvtitle{font-family:'Playfair Display',serif;font-size:.95rem;font-weight:600}
.tvsub{font-family:'JetBrains Mono',monospace;font-size:.58rem;color:var(--ink3);letter-spacing:.08em}

/* ── NOTES ── */
.notesbox{background:var(--surface);border:1px solid var(--border);border-radius:12px;padding:24px;box-shadow:var(--sh);margin-top:28px}
.notesbox h3{font-family:'Playfair Display',serif;font-size:1.05rem;margin-bottom:12px}
textarea{width:100%;min-height:100px;background:var(--surface2);border:1px solid var(--border);border-radius:6px;padding:12px 14px;font-family:'Figtree',sans-serif;font-size:.83rem;color:var(--ink);resize:vertical;outline:none;line-height:1.6}
textarea:focus{border-color:var(--gold)}

/* ── LOADING / ERROR ── */
.ldr{display:flex;align-items:center;justify-content:center;padding:56px;color:var(--ink3);font-family:'JetBrains Mono',monospace;font-size:.73rem;letter-spacing:.1em;gap:12px;grid-column:1/-1}
.spin{width:18px;height:18px;border:2px solid var(--border2);border-top-color:var(--gold);border-radius:50%;animation:spin .8s linear infinite;flex-shrink:0}
@keyframes spin{to{transform:rotate(360deg)}}
.errbanner{background:var(--red-bg);border:1px solid #e8c0c0;border-radius:8px;padding:13px 18px;font-size:.77rem;color:var(--red);margin-bottom:20px;display:none}

/* ── TOAST ── */
.toast{position:fixed;bottom:24px;right:24px;background:var(--green);color:#fff;padding:10px 18px;border-radius:6px;font-family:'JetBrains Mono',monospace;font-size:.68rem;opacity:0;transform:translateY(10px);transition:all .3s;pointer-events:none;z-index:999}
.toast.show{opacity:1;transform:translateY(0)}

@media(max-width:768px){
  header,nav{padding:0 20px}
  main{padding:24px 20px 60px}
  .tvgrid{grid-template-columns:1fr}
}
</style>
</head>
<body>

<header>
  <div class="brand">
    <h1>Market <em>Pulse</em></h1>
    <span class="brand-sub">Gestione Patrimoniale — Weekly Monitor</span>
  </div>
  <div class="hdr-right">
    <div class="upd">Ultimo aggiornamento<strong id="lastUpd">—</strong></div>
    <button class="btn" id="refreshBtn" onclick="loadData(true)">↻ Aggiorna</button>
  </div>
</header>

<nav>
  <button class="ntab active" onclick="showTab('overview',this)"><span class="ndot" style="background:#b8860b"></span>Overview</button>
  <button class="ntab" onclick="showTab('equity',this)"><span class="ndot" style="background:#b8860b"></span>Equity</button>
  <button class="ntab" onclick="showTab('bond',this)"><span class="ndot" style="background:#1a4a7a"></span>Bond & Tassi</button>
  <button class="ntab" onclick="showTab('commodity',this)"><span class="ndot" style="background:#2d6a4f"></span>Commodities</button>
  <button class="ntab" onclick="showTab('macro',this)"><span class="ndot" style="background:#7a4a9a"></span>Macro</button>
  <button class="ntab" onclick="showTab('sentiment',this)"><span class="ndot" style="background:#8a6520"></span>Sentiment</button>
  <button class="ntab" onclick="showTab('grafici',this)"><span class="ndot" style="background:#3a7a8a"></span>Grafici Live</button>
</nav>

<main>

<!-- OVERVIEW -->
<div id="panel-overview" class="panel active">
  <div class="strip" id="strip"><div class="ldr" style="grid-column:1/-1"><div class="spin"></div>Caricamento dati...</div></div>
  <div class="scorewrap" id="scorewrap" style="display:none">
    <div class="scoretitle">Sentiment complessivo settimana</div>
    <div class="scorebar">
      <div class="scoreseg" id="sbull" style="background:#2d6a4f;flex:1"></div>
      <div class="scoreseg" id="sneut" style="background:#d4a017;flex:1"></div>
      <div class="scoreseg" id="sbear" style="background:#a02020;flex:1"></div>
    </div>
    <div class="scorelegend">
      <span><span class="sdot" style="background:#2d6a4f"></span>Bullish (<span id="lbull">—</span>)</span>
      <span><span class="sdot" style="background:#d4a017"></span>Neutral (<span id="lneut">—</span>)</span>
      <span><span class="sdot" style="background:#a02020"></span>Bearish (<span id="lbear">—</span>)</span>
    </div>
  </div>
  <div class="notesbox">
    <h3>📝 Note della settimana</h3>
    <textarea id="weekNotes" placeholder="Annotazioni macro, eventi chiave, decisioni di portafoglio..." oninput="saveNotes()"></textarea>
  </div>
</div>

<!-- EQUITY -->
<div id="panel-equity" class="panel">
  <div class="stitle"><h2>Azionario</h2><p>Indici principali, valutazioni e breadth di mercato</p></div>
  <div class="errbanner" id="err-equity"></div>
  <div class="cgrid" id="grid-equity"><div class="ldr"><div class="spin"></div>Caricamento...</div></div>
</div>

<!-- BOND -->
<div id="panel-bond" class="panel">
  <div class="stitle"><h2>Bond & Tassi</h2><p>Curva dei rendimenti, spread creditizi e politica monetaria</p></div>
  <div class="cgrid" id="grid-bond"><div class="ldr"><div class="spin"></div>Caricamento...</div></div>
</div>

<!-- COMMODITY -->
<div id="panel-commodity" class="panel">
  <div class="stitle"><h2>Commodities</h2><p>Energia, metalli preziosi e industriali</p></div>
  <div class="cgrid" id="grid-commodity"><div class="ldr"><div class="spin"></div>Caricamento...</div></div>
</div>

<!-- MACRO -->
<div id="panel-macro" class="panel">
  <div class="stitle"><h2>Macro & Valute</h2><p>Dollar index, cross valutari e regime macro</p></div>
  <div class="cgrid" id="grid-macro"><div class="ldr"><div class="spin"></div>Caricamento...</div></div>
</div>

<!-- SENTIMENT -->
<div id="panel-sentiment" class="panel">
  <div class="stitle"><h2>Sentiment & Posizionamento</h2><p>Volatilità e proxy del risk appetite</p></div>
  <div class="cgrid" id="grid-sentiment"><div class="ldr"><div class="spin"></div>Caricamento...</div></div>
</div>

<!-- GRAFICI LIVE -->
<div id="panel-grafici" class="panel">
  <div class="stitle"><h2>Grafici Live — TradingView</h2><p>Grafici interattivi con storico completo — aggiornamento in tempo reale</p></div>
  <div class="tvgrid" id="tvgrid"></div>
</div>

</main>

<div class="toast" id="toast">✓ Aggiornato</div>

<script>
// ─── INDICATOR META ───────────────────────────────────────────
const DESCS = {
  SPY:        'Proxy principale del mercato azionario USA. Trend e livello come punto di partenza.',
  QQQ:        'Tech/Growth USA. Differenziale vs S&P500 indica il regime risk-on/risk-off.',
  VGK:        'Azionario europeo. Rotazione geografica USA vs EU.',
  EEM:        'Mercati emergenti: correlato a DXY e sentiment globale sul rischio.',
  '^VIX':     'Volatilità implicita S&P500. <15 = calma, >30 = paura estrema (spesso contrarian bullish).',
  IWM:        'Small cap USA: indicatore di salute interna del mercato americano.',
  '^TNX':     'Tasso di riferimento globale. Muove valutazioni, spread e currency.',
  '^TYX':     'Rendimento lungo USA. Pressione sui settori interest-rate sensitive.',
  '^IRX':     'Tasso a breve. Spread vs 10Y = pendenza curva (inversione = segnale recessivo).',
  HYG:        'ETF high yield: prezzo scende = spread allarga = stress creditizio.',
  LQD:        'ETF investment grade: proxy dello stress sui mercati del credito.',
  TIP:        'TIPS: proxy delle aspettative inflattive di mercato.',
  GLD:        'Oro: hedge su inflazione, dollaro debole e risk-off globale.',
  SLV:        'Argento ibrido oro/industriale. Ratio Gold/Silver = propensione al rischio.',
  USO:        'Petrolio USA: proxy della domanda globale e tensioni geopolitiche.',
  CPER:       '"Dr. Copper": leading indicator di crescita economica globale.',
  'DX-Y.NYB': 'Dollaro vs paniere valute. Forte = pressione su EM e commodities.',
  'EURUSD=X': 'Cross euro/dollaro: forza relativa EU vs USA.',
  'USDJPY=X': 'Carry trade globale. JPY forte = risk-off. JPY debole = risk-on.',
  UVXY:       'ETF volatilità: proxy del costo della copertura e del panico di mercato.',
  BITO:       'Bitcoin come proxy dell\'appetito al rischio globale e liquidità speculativa.',
};

const TV_CHARTS = [
  {title:'S&P 500',               sub:'SPX Weekly',           sym:'SP:SPX'},
  {title:'US 10Y Treasury Yield', sub:'Curva tassi USA',      sym:'TVC:US10Y'},
  {title:'Gold',                  sub:'XAU/USD Weekly',       sym:'TVC:GOLD'},
  {title:'VIX',                   sub:'CBOE Volatility',      sym:'TVC:VIX'},
  {title:'Curva 2Y–10Y',          sub:'Recessione watch',     sym:'TVC:US10Y-TVC:US02Y'},
  {title:'Rame',                  sub:'Dr. Copper',           sym:'COMEX:HG1!'},
  {title:'DXY — Dollar Index',    sub:'USD vs paniere',       sym:'TVC:DXY'},
  {title:'WTI Crude Oil',         sub:'Energia globale',      sym:'TVC:USOIL'},
  {title:'EUR/USD',               sub:'Cross principale',     sym:'FX:EURUSD'},
  {title:'HY Bond ETF',           sub:'Credit spread proxy',  sym:'NASDAQ:HYG'},
  {title:'MSCI EM',               sub:'Emerging Markets',     sym:'AMEX:EEM'},
  {title:'Bitcoin',               sub:'Risk appetite proxy',  sym:'BINANCE:BTCUSDT'},
];

// ─── STATE ───────────────────────────────────────────────────
let mktData   = {};
let tickerMeta = [];
let charts    = {};

// ─── FORMAT ──────────────────────────────────────────────────
function fmt(v, id) {
  if (v == null) return '—';
  if (['^TNX','^TYX','^IRX'].includes(id)) return v.toFixed(2)+'%';
  if (v > 999) return v.toLocaleString('it-IT',{maximumFractionDigits:0});
  if (v > 10)  return v.toFixed(2);
  return v.toFixed(4);
}
function fmtPct(p){ if(p==null)return '—'; return (p>=0?'+':'')+p.toFixed(2)+'%'; }
function chgClass(p){ return p==null?'flat':p>0?'up':p<0?'down':'flat'; }
function signal(pct, cat) {
  if (pct==null) return 'load';
  if (cat==='bond') { return pct>0.4?'bull':pct<-0.4?'bear':'neut'; }
  return pct>0.9?'bull':pct<-0.9?'bear':'neut';
}
function sigLabel(s){ return {bull:'▲ Bullish',bear:'▼ Bearish',neut:'— Neutral',load:'...'}[s]; }

// ─── MINI CHART ───────────────────────────────────────────────
function drawChart(id, series, cat) {
  if (charts[id]) { charts[id].destroy(); }
  const el = document.getElementById(id);
  if (!el || series.length<2) return;
  const vals  = series.map(x=>x.v);
  const up    = vals.at(-1) >= vals[0];
  const line  = up ? '#2d6a4f' : '#a02020';
  const fill  = up ? 'rgba(45,106,79,.09)' : 'rgba(160,32,32,.09)';
  charts[id] = new Chart(el,{
    type:'line',
    data:{
      labels: series.map(x=>new Date(x.t).toLocaleDateString('it-IT',{month:'short',day:'numeric'})),
      datasets:[{data:vals,borderColor:line,backgroundColor:fill,fill:true,borderWidth:1.5,pointRadius:0,tension:.3}]
    },
    options:{
      responsive:true,maintainAspectRatio:false,
      plugins:{legend:{display:false},tooltip:{
        callbacks:{label:c=>' '+c.parsed.y.toFixed(2)},
        backgroundColor:'#1a1612',
        titleFont:{family:'JetBrains Mono',size:10},
        bodyFont:{family:'JetBrains Mono',size:11}
      }},
      scales:{x:{display:false},y:{display:false}},
      animation:{duration:500}
    }
  });
}

// ─── RENDER CARDS ────────────────────────────────────────────
function renderCards(cat) {
  const grid = document.getElementById('grid-'+cat);
  if(!grid) return;
  const inds = tickerMeta.filter(i=>i.cat===cat);
  grid.innerHTML = '';
  inds.forEach(ind=>{
    const d   = mktData[ind.id] || {};
    const sig = d.ok===false?'load':signal(d.changePct??null, cat);
    const cid = 'ch_'+ind.id.replace(/[^a-z0-9]/gi,'_');
    const el  = document.createElement('div');
    el.className = 'mcard';
    el.innerHTML = `
      <div class="chead">
        <div><div class="cticker">${ind.ticker}</div><div class="cname">${ind.name}</div></div>
        <div class="cvalarea">
          <div class="cprice">${fmt(d.price,ind.id)}</div>
          <div class="cchg ${chgClass(d.changePct)}">${fmtPct(d.changePct)} sett.</div>
        </div>
      </div>
      <div class="cchart"><canvas id="${cid}"></canvas></div>
      <div class="cfoot">
        <div class="cdesc">${DESCS[ind.id]||''}</div>
        <div class="sbadge ${sig}">${sigLabel(sig)}</div>
      </div>`;
    grid.appendChild(el);
    if(d.series?.length>1) requestAnimationFrame(()=>drawChart(cid,d.series,cat));
  });
}

// ─── OVERVIEW ────────────────────────────────────────────────
const KEY_IDS = [
  {label:'S&P 500',    id:'SPY',       cls:'eq'},
  {label:'Nasdaq 100', id:'QQQ',       cls:'eq'},
  {label:'VIX',        id:'^VIX',      cls:'eq'},
  {label:'10Y Yield',  id:'^TNX',      cls:'bo'},
  {label:'HY Bond',    id:'HYG',       cls:'bo'},
  {label:'Gold',       id:'GLD',       cls:'co'},
  {label:'WTI Oil',    id:'USO',       cls:'co'},
  {label:'Copper',     id:'CPER',      cls:'co'},
  {label:'DXY',        id:'DX-Y.NYB',  cls:'ma'},
  {label:'EUR/USD',    id:'EURUSD=X',  cls:'ma'},
  {label:'USD/JPY',    id:'USDJPY=X',  cls:'ma'},
  {label:'Bitcoin',    id:'BITO',      cls:'se'},
];

function renderOverview() {
  const strip = document.getElementById('strip');
  strip.innerHTML = '';
  KEY_IDS.forEach(k=>{
    const d   = mktData[k.id]||{};
    const ind = tickerMeta.find(i=>i.id===k.id)||{};
    const pill = document.createElement('div');
    pill.className = 'pill '+k.cls;
    pill.innerHTML = `
      <div class="plabel">${k.label}</div>
      <div class="pval">${fmt(d.price,k.id)}</div>
      <div class="pchg ${chgClass(d.changePct)}">${fmtPct(d.changePct)} sett.</div>`;
    strip.appendChild(pill);
  });

  // score bar
  let bull=0,neut=0,bear=0;
  tickerMeta.forEach(ind=>{
    const d=mktData[ind.id];
    if(!d||!d.ok) return;
    const s=signal(d.changePct,ind.cat);
    if(s==='bull')bull++;else if(s==='bear')bear++;else neut++;
  });
  document.getElementById('sbull').style.flex=bull||0.01;
  document.getElementById('sneut').style.flex=neut||0.01;
  document.getElementById('sbear').style.flex=bear||0.01;
  document.getElementById('lbull').textContent=bull;
  document.getElementById('lneut').textContent=neut;
  document.getElementById('lbear').textContent=bear;
  document.getElementById('scorewrap').style.display='block';

  document.getElementById('weekNotes').value = localStorage.getItem('mp_notes')||'';
}

// ─── TV CHARTS ───────────────────────────────────────────────
function renderTV() {
  const g = document.getElementById('tvgrid');
  if(g.dataset.done) return;
  g.dataset.done='1';
  g.innerHTML='';
  TV_CHARTS.forEach(c=>{
    const div=document.createElement('div');
    div.className='tvcard';
    const cid='tv_'+c.sym.replace(/[^a-z0-9]/gi,'_');
    div.innerHTML=`
      <div class="tvhead"><div><div class="tvtitle">${c.title}</div><div class="tvsub">${c.sub}</div></div></div>
      <div id="${cid}" style="height:300px"></div>`;
    g.appendChild(div);
    const s=document.createElement('script');
    s.src='https://s3.tradingview.com/external-embedding/embed-widget-mini-symbol-overview.js';
    s.async=true;
    s.textContent=JSON.stringify({symbol:c.sym,width:'100%',height:'300',locale:'it',dateRange:'12M',colorTheme:'light',trendLineColor:'rgba(184,134,11,1)',underLineColor:'rgba(184,134,11,.1)',underLineBottomColor:'rgba(184,134,11,0)',isTransparent:true,autosize:true});
    div.querySelector('#'+cid).appendChild(s);
  });
}

// ─── LOAD DATA ───────────────────────────────────────────────
async function loadData(force=false) {
  const btn = document.getElementById('refreshBtn');
  btn.disabled = true;
  btn.textContent = '⟳ Caricamento...';

  // Show spinners
  ['equity','bond','commodity','macro','sentiment'].forEach(cat=>{
    const g=document.getElementById('grid-'+cat);
    if(g) g.innerHTML=`<div class="ldr"><div class="spin"></div>Caricamento dati...</div>`;
  });
  document.getElementById('strip').innerHTML=`<div class="ldr" style="grid-column:1/-1"><div class="spin"></div>Caricamento...</div>`;

  try {
    const res  = await fetch('/api/quotes');
    const json = await res.json();
    mktData    = json.data || {};
    tickerMeta = json.tickers || [];

    const ts = json.updatedAt ? new Date(json.updatedAt) : new Date();
    document.getElementById('lastUpd').textContent =
      ts.toLocaleTimeString('it-IT',{hour:'2-digit',minute:'2-digit'}) + ' — ' +
      ts.toLocaleDateString('it-IT',{weekday:'short',day:'numeric',month:'short'});

    renderOverview();
    ['equity','bond','commodity','macro','sentiment'].forEach(cat=>renderCards(cat));
    showToast();
  } catch(e) {
    document.getElementById('strip').innerHTML=`<div class="ldr" style="grid-column:1/-1;color:#a02020">⚠ Errore caricamento dati: ${e.message}</div>`;
  }

  btn.disabled=false;
  btn.textContent='↻ Aggiorna';
}

// ─── UTILS ───────────────────────────────────────────────────
function showTab(name, btn) {
  document.querySelectorAll('.panel').forEach(p=>p.classList.remove('active'));
  document.querySelectorAll('.ntab').forEach(t=>t.classList.remove('active'));
  document.getElementById('panel-'+name).classList.add('active');
  if(btn) btn.classList.add('active');
  if(name==='grafici') renderTV();
}
function saveNotes() {
  localStorage.setItem('mp_notes', document.getElementById('weekNotes').value);
}
function showToast() {
  const t=document.getElementById('toast');
  t.classList.add('show');
  clearTimeout(t._t);
  t._t=setTimeout(()=>t.classList.remove('show'),2000);
}

// ─── BOOT ────────────────────────────────────────────────────
loadData();
</script>
</body>
</html>
