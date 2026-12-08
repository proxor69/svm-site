// api.js — чтение/запись rooms.json через GitHub API (статический хостинг не умеет писать сам).
// ВНИМАНИЕ: это НЕ сервер. GitHub Pages отдаёт файлы, но не записывает.
// Чтобы запись работала — нужен Personal Access Token (PAT) с правом repo.
// Как создать PAT (2 минуты, сам, не код):
//   1. Открой github.com → Settings → Developer settings → Personal access tokens → Tokens (classic) → Generate new token.
//   2. Отметь галочку "repo" (и только её).
//   3. Скопируй токен (начинается с ghp_...).
//   4. Вставь его НИЖЕ вместо __PAT__ (одна строка, без кавычек и пробелов).
//   5. Запушь api.js. НЕ коммить сам токен — только эту строку с __PAT__.
//   6. Тренер открывает trainer-login.html → trainer-room.html — видит комнаты.
//
// БЕЗ PAT — readRooms() работает (публичный файл), writeRoom() упадёт.
// PAT В КОДЕ ВИДЕН ВСЕМ, кто откроет DevTools. Для "примерно / 5 клиентов" — терпимо.
// Для реального бизнеса — нужен бэкенд (Replit/VPS), не статика. Это не баг, это предел GitHub Pages.

const PAT = '__PAT__';          // ← ВСТАВЬ СЮДА СВОЙ ТОКЕН (ghp_...), не коммить его
const REPO = 'proxor69/svm-site';
const PATH = 'rooms.json';     // файл в корне репозитория
const API = 'https://api.github.com';
const SHA_KEY = 'svm_rooms_sha';

// Читаем rooms.json (публично — PAT не обязателен)
async function readRooms(){
  const url = `https://raw.githubusercontent.com/${REPO}/master/${PATH}`;
  const r = await fetch(url, {cache:'no-store'});
  if(!r.ok){
    if(r.status===404) return [];   // файла ещё нет — пусто
    throw new Error('read '+r.status);
  }
  const text = await r.text();
  try{ return JSON.parse(text||'[]'); }catch(e){ return []; }
}

// Пишем rooms.json через GitHub API (нужен PAT)
async function writeRoom(email, room){
  if(!PAT||PAT==='__PAT__') throw new Error('PAT не вставлен в api.js (строка const PAT)');
  const sha = localStorage.getItem(SHA_KEY) || '';
  const all = await readRooms();
  const idx = all.findIndex(r=>r.email===email);
  if(idx>=0) all[idx]=room; else all.push(room);
  const body = JSON.stringify(all, null, 2);
  const r = await fetch(`${API}/repos/${REPO}/contents/${PATH}`, {
    method:'PUT',
    headers:{
      'Authorization':'token '+PAT,
      'Accept':'application/vnd.github+json',
      'Content-Type':'application/json'
    },
    body: JSON.stringify({
      message: 'room update: '+email,
      content: btoa(unescape(encodeURIComponent(body))),
      sha: sha || undefined
    })
  });
  if(!r.ok){
    const t = await r.text().catch(()=>'');
    throw new Error('write '+r.status+' '+t.slice(0,200));
  }
  const j = await r.json();
  localStorage.setItem(SHA_KEY, j.content.sha);
}

// Экспорт для страниц (без window — просто global)
if(typeof window!=='undefined'){
  window.readRooms = readRooms;
  window.writeRoom = writeRoom;
}