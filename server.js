import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { pitchData } from './data/pitch.js';
import { designSystemData } from './data/designSystem.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.json());

// In-memory store for pitch deck requests during runtime
const deckRequests = [];

// Serve extracted client CSS/JS assets
app.use(express.static(path.join(__dirname, 'public')));

// Page routes rendered by Node.js + EJS
app.get('/', (req, res) => {
  res.render('pitch', { pitch: pitchData });
});

app.get(['/pitch', '/pitch/'], (req, res) => {
  res.redirect(301, '/');
});

app.get(['/design-system', '/design-system/'], (req, res) => {
  res.render('design-system', { ds: designSystemData });
});

app.get(['/08_Design_System', '/08_Design_System/'], (req, res) => {
  res.redirect(301, '/design-system');
});

// JSON API routes
app.get('/api/pitch', (req, res) => {
  res.json(pitchData);
});

app.get('/api/design-system', (req, res) => {
  res.json(designSystemData);
});

app.post('/api/request-deck', (req, res) => {
  const { name, email, organization, note } = req.body || {};
  const cleanName = typeof name === 'string' ? name.trim() : '';
  const cleanEmail = typeof email === 'string' ? email.trim() : '';
  const cleanOrg = typeof organization === 'string' ? organization.trim() : '';
  const cleanNote = typeof note === 'string' ? note.trim() : '';

  if (!cleanName || cleanName.length < 2) {
    return res.status(400).json({ error: 'Please enter your name.' });
  }
  if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return res.status(400).json({ error: 'Please enter a valid work email address.' });
  }

  const record = {
    id: `req_${Date.now()}`,
    name: cleanName,
    email: cleanEmail,
    organization: cleanOrg || 'Independent',
    note: cleanNote,
    createdAt: new Date().toISOString()
  };
  deckRequests.push(record);

  return res.status(201).json({
    ok: true,
    message: `Deck request logged for ${cleanEmail}. We will follow up shortly.`,
    requestId: record.id
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'siphon-pre' });
});

// Brand asset directories & guidelines PDF
const assetDirs = [
  '01_Logo',
  '02_App_Icon',
  '03_Favicon',
  '04_Social',
  '06_Fonts',
  '08_Design_System'
];

for (const dir of assetDirs) {
  app.use(`/${dir}`, express.static(path.join(__dirname, dir)));
}

app.get('/Siphon_Brand_Guidelines.pdf', (req, res) => {
  res.sendFile(path.join(__dirname, 'Siphon_Brand_Guidelines.pdf'));
});

// 404 handler
app.use((req, res) => {
  res.status(404).render('404');
});

app.listen(PORT, HOST, () => {
  console.log(`Siphon Node.js server running at http://${HOST}:${PORT}`);
});
