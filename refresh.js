# Market Pulse — Guida al Deploy

## Struttura del progetto

```
marketpulse/
├── api/
│   ├── quotes.js      ← endpoint che scarica i dati da Yahoo Finance
│   └── refresh.js     ← endpoint chiamato ogni lunedì alle 7:00 (cron)
├── public/
│   └── index.html     ← la dashboard
├── package.json
├── vercel.json        ← configurazione Vercel + cron job
└── README.md
```

---

## Deploy su Vercel (20 minuti, gratuito)

### Passo 1 — Creare un account GitHub
1. Andate su https://github.com e create un account gratuito
2. Cliccate **"New repository"**
3. Nome: `market-pulse`, visibilità **Private**
4. Caricate tutti i file di questa cartella nel repository

### Passo 2 — Creare un account Vercel
1. Andate su https://vercel.com
2. Cliccate **"Sign Up"** → **"Continue with GitHub"**
3. Autorizzate Vercel ad accedere a GitHub

### Passo 3 — Deploy
1. In Vercel, cliccate **"Add New Project"**
2. Selezionate il repository `market-pulse`
3. Cliccate **"Deploy"** — Vercel rileva automaticamente la configurazione
4. Aspettate 2-3 minuti → il deploy è completato

### Passo 4 — Ottenete il vostro URL
Vercel vi assegna un URL tipo:
```
https://market-pulse-xxxxxx.vercel.app
```
Questo è il vostro link permanente. Bookmarkatelo.

### Passo 5 — Aggiornamento automatico
Il file `vercel.json` già configura un **cron job** che aggiorna i dati
ogni lunedì alle 07:00 UTC (09:00 ora italiana).

Potete anche aggiornare manualmente in qualsiasi momento
cliccando il pulsante **"↻ Aggiorna"** nella dashboard.

---

## Come funziona

- **`/api/quotes`** — scarica prezzi e storico 52 settimane per tutti i ticker
  via Yahoo Finance (gratuito, nessuna API key necessaria)
- **`/api/refresh`** — chiamato automaticamente ogni lunedì mattina da Vercel
- **Grafici storici** — mini sparkline Chart.js (dati Yahoo) + grafici
  interattivi completi TradingView nella tab "Grafici Live"
- **Note settimanali** — salvate nel browser (localStorage)

---

## Aggiornare i ticker monitorati

Aprire `api/quotes.js` e modificare l'array `TICKERS`.
Ogni ticker deve essere un simbolo valido su Yahoo Finance.

Per trovare il simbolo corretto:
→ https://finance.yahoo.com → cercare il nome → copiare il ticker dalla URL

---

## Costi

| Servizio | Costo |
|---|---|
| Vercel (Hobby plan) | Gratuito |
| Yahoo Finance API | Gratuito |
| TradingView widgets | Gratuito |
| **Totale** | **€0 / mese** |

Il piano gratuito Vercel include 100GB di banda e 100k invocazioni/mese,
più che sufficienti per uso interno di uno studio.
