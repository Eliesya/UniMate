'use strict';

/**
 * UniMAP Knowledge Base Builder
 * 
 * Scrapes official UniMAP web pages and builds a structured knowledge-base.json
 * Usage: node build-kb.js
 * 
 * The knowledge base JSON is embedded in the PWA as a static asset.
 * At runtime, the chatbot uses BM25 search over this KB to retrieve
 * relevant context before sending to OpenRouter.
 */

const fs = require('fs');
const path = require('path');

const UNIMAP_PAGES = [
  { url: 'https://www.unimap.edu.my/index.php/tentang-kami', category: 'umum', enCategory: 'general' },
  { url: 'https://www.unimap.edu.my/index.php/kampus', category: 'kampus', enCategory: 'campus' },
  { url: 'https://www.unimap.edu.my/index.php/fakulti', category: 'akademik', enCategory: 'academic' },
  { url: 'https://www.unimap.edu.my/index.php/kolej-kediaman', category: 'kehidupan', enCategory: 'lifestyle' },
  { url: 'https://www.unimap.edu.my/index.php/perpustakaan', category: 'kemudahan', enCategory: 'facilities' },
  { url: 'https://www.unimap.edu.my/index.php/pusat-kesihatan', category: 'kemudahan', enCategory: 'facilities' },
  { url: 'https://www.unimap.edu.my/index.php/kompleks-sukan', category: 'kemudahan', enCategory: 'facilities' },
  { url: 'https://www.unimap.edu.my/index.php/pendaftaran-pelajar-baharu', category: 'akademik', enCategory: 'academic' },
  { url: 'https://www.unimap.edu.my/index.php/yuran', category: 'kewangan', enCategory: 'finance' },
  { url: 'https://www.unimap.edu.my/index.php/biasiswa', category: 'kewangan', enCategory: 'finance' },
  { url: 'https://www.unimap.edu.my/index.php/pengangkutan', category: 'kemudahan', enCategory: 'facilities' },
  { url: 'https://www.unimap.edu.my/index.php/keselamatan', category: 'kehidupan', enCategory: 'lifestyle' },
  { url: 'https://www.unimap.edu.my/index.php/persatuan-pelajar', category: 'kehidupan', enCategory: 'lifestyle' },
  { url: 'https://www.unimap.edu.my/index.php/kalendar-akademik', category: 'akademik', enCategory: 'academic' },
  { url: 'https://www.unimap.edu.my/index.php/hubungi-kami', category: 'umum', enCategory: 'general' },
  { url: 'https://www.unimap.edu.my/index.php/kehidupan-pelajar', category: 'kehidupan', enCategory: 'lifestyle' },
  { url: 'https://www.unimap.edu.my/index.php/konvokesyen', category: 'akademik', enCategory: 'academic' },
  { url: 'https://www.unimap.edu.my/index.php/kaunseling', category: 'kehidupan', enCategory: 'lifestyle' },
];

const STOP_WORDS_MS = new Set([
  'dan', 'atau', 'yang', 'di', 'ke', 'dari', 'pada', 'untuk', 'dengan', 'ini',
  'itu', 'adalah', 'ialah', 'akan', 'telah', 'boleh', 'perlu', 'sila', 'anda',
  'saya', 'kita', 'mereka', 'dalam', 'bagi', 'oleh', 'sebagai', 'tetapi', 'juga',
  'sahaja', 'lagi', 'sangat', 'lebih', 'antara', 'setiap', 'semua', 'ada', 'tidak',
  'belum', 'sudah', 'masih', 'itu', 'ini', 'tersebut', 'seperti', 'bagaimana',
  'mengapa', 'berapa', 'bila', 'mana', 'apa', 'siapa'
]);

const STOP_WORDS_EN = new Set([
  'the', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with',
  'from', 'by', 'as', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
  'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could', 'should',
  'may', 'might', 'can', 'shall', 'you', 'your', 'we', 'our', 'they', 'their',
  'it', 'its', 'this', 'that', 'these', 'those', 'a', 'an', 'not', 'no',
  'all', 'each', 'every', 'both', 'few', 'more', 'most', 'other', 'some', 'such',
  'only', 'own', 'same', 'so', 'than', 'too', 'very', 'just', 'about', 'up',
  'out', 'if', 'then', 'here', 'there', 'when', 'where', 'why', 'how', 'which'
]);

async function fetchPage(url) {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    const response = await fetch(url, {
      signal: controller.signal,
      headers: { 'User-Agent': 'UniMAP-KB-Builder/1.0' }
    });
    clearTimeout(timeout);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.text();
  } catch (err) {
    console.warn(`Failed to fetch ${url}: ${err.message}`);
    return null;
  }
}

function extractText(html) {
  const text = html
    .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
    .replace(/<nav[^>]*>[\s\S]*?<\/nav>/gi, '')
    .replace(/<footer[^>]*>[\s\S]*?<\/footer>/gi, '')
    .replace(/<header[^>]*>[\s\S]*?<\/header>/gi, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();

  return text;
}

function splitIntoChunks(text, maxLength = 500) {
  const sentences = text.match(/[^.!?]+[.!?]+/g) || [text];
  const chunks = [];
  let current = '';

  for (const sentence of sentences) {
    if ((current + sentence).length > maxLength && current.length > 0) {
      chunks.push(current.trim());
      current = sentence;
    } else {
      current += sentence;
    }
  }
  if (current.trim()) {
    chunks.push(current.trim());
  }

  return chunks.filter(c => c.length > 30);
}

function extractKeywords(text, lang) {
  const stopWords = lang === 'ms' ? STOP_WORDS_MS : STOP_WORDS_EN;
  const words = text.toLowerCase().match(/\b[a-z]{3,}\b/g) || [];
  const freq = {};
  for (const w of words) {
    if (!stopWords.has(w)) {
      freq[w] = (freq[w] || 0) + 1;
    }
  }
  return Object.entries(freq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 15)
    .map(([k]) => k);
}

function inferTitle(text, url) {
  const firstSentence = text.split(/[.!?]+/)[0];
  if (firstSentence && firstSentence.length < 120) {
    return firstSentence.trim();
  }

  const pathPart = url.split('/').pop().replace(/-/g, ' ');
  return pathPart.charAt(0).toUpperCase() + pathPart.slice(1);
}

async function build() {
  console.log('UniMAP Knowledge Base Builder\n');
  
  const chunks = [];
  let idCounter = 0;

  for (const page of UNIMAP_PAGES) {
    console.log(`Fetching: ${page.url}`);
    const html = await fetchPage(page.url);
    
    if (!html) continue;

    const text = extractText(html);
    if (!text || text.length < 50) {
      console.warn(`  Skipped — insufficient content`);
      continue;
    }

    const textChunks = splitIntoChunks(text, 500);
    console.log(`  Extracted ${textChunks.length} chunks`);

    for (const chunkText of textChunks) {
      const title = inferTitle(chunkText, page.url);
      const msKeywords = extractKeywords(chunkText, 'ms');
      const enKeywords = extractKeywords(chunkText, 'en');

      idCounter++;

      chunks.push({
        id: `kb-${String(idCounter).padStart(4, '0')}`,
        title: title,
        source: page.url,
        sourceName: 'Portal Rasmi UniMAP',
        category: page.category,
        keywords: [...new Set([...msKeywords, ...enKeywords])].slice(0, 20),
        lang: 'ms',
        content: chunkText
      });
    }
  }

  const outputPath = path.join(__dirname, 'knowledge-base.json');
  fs.writeFileSync(outputPath, JSON.stringify(chunks, null, 2), 'utf-8');
  
  console.log(`\nDone! ${chunks.length} chunks written to knowledge-base.json`);

  const stats = {};
  for (const c of chunks) {
    stats[c.category] = (stats[c.category] || 0) + 1;
  }
  console.log('By category:');
  for (const [cat, count] of Object.entries(stats)) {
    console.log(`  ${cat}: ${count}`);
  }
}

build().catch(err => {
  console.error('Build failed:', err);
  process.exit(1);
});