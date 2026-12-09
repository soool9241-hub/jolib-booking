'use client';

import { useState, useEffect, useRef } from 'react';
import { PROJECTS } from '@/projects';
import MediaViewer from './MediaViewer';
import s from '../styles/PublicReviews.module.css';

// 김민정 → 김*정, 민준 → 민*
export function maskName(name = '') {
  const n = name.trim();
  if (n.length <= 1) return n;
  if (n.length === 2) return n[0] + '*';
  return n[0] + '*'.repeat(n.length - 2) + n.at(-1);
}

const projectLabel = (id) => {
  const p = PROJECTS.find(x => x.id === id);
  return p ? (p.reviewLabel || p.name) : '';
};

const AUTO_MS = 3500; // 다음 후기로 저절로 넘어가는 간격
const RESUME_MS = 6000; // 손으로 만진 뒤 다시 저절로 넘어가기까지

// 손님 화면 '지난 체험 후기' (rows는 IntroStep이 최신순으로 읽어서 넘긴다. 새 후기는 맨 앞 + NEW)
export default function PublicReviews({ rows }) {
  const [view, setView] = useState(null);
  const [broken, setBroken] = useState(() => new Set());
  const trackRef = useRef(null);
  const pausedUntil = useRef(0);
  const count = rows?.length || 0;

  // 가만히 있어도 한 장씩 옆으로 넘어간다. 끝까지 가면 처음으로. 손으로 만지거나 사진을 크게 보는 동안은 멈춘다
  useEffect(() => {
    const el = trackRef.current;
    if (!el || count < 2) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const pause = () => { pausedUntil.current = Date.now() + RESUME_MS; };
    const evs = ['pointerdown', 'touchstart', 'wheel', 'mouseenter'];
    evs.forEach(e => el.addEventListener(e, pause, { passive: true }));
    const timer = setInterval(() => {
      if (Date.now() < pausedUntil.current || document.hidden) return;
      const card = el.firstElementChild;
      if (!card) return;
      const step = card.getBoundingClientRect().width + 12;
      const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 8;
      el.scrollTo({ left: atEnd ? 0 : el.scrollLeft + step, behavior: 'smooth' });
    }, AUTO_MS);
    return () => { clearInterval(timer); evs.forEach(e => el.removeEventListener(e, pause)); };
  }, [count]);
  useEffect(() => { if (view !== null) pausedUntil.current = Infinity; else pausedUntil.current = Date.now() + RESUME_MS; }, [view]);

  if (!count) return null;
  const newCount = rows.filter(r => r.isNew).length;

  // 공개 사진(얼굴 가린 사본)을 한 줄로 모아서 누르면 전체 화면으로 넘겨 본다
  const gallery = [];
  const photoOf = {};
  rows.forEach(r => {
    if (!r.photos?.length) return;
    photoOf[r.id] = gallery.length;
    r.photos.forEach(src => gallery.push({ src, type: 'image', caption: `${maskName(r.child_name)} 어린이 · ${projectLabel(r.project_id)}` }));
  });

  return (
    <div id="reviews" className={s.wrap}>
      {view !== null && <MediaViewer items={gallery} start={view} onClose={() => setView(null)} />}
      <h3 className={s.title}>⭐ 지난 체험 후기 <span className={s.count}>{rows.length}</span></h3>
      {newCount > 0 && <div className={s.newLine}>🔥 따끈따끈한 새 후기 {newCount}개가 올라왔어요!</div>}
      <p className={s.sub}>먼저 다녀간 친구들과 부모님이 남겨 주셨어요</p>
      <div className={s.track} ref={trackRef}>
        {rows.map(r => (
          <div key={r.id} className={`${s.card} ${r.isNew ? s.cardNew : ''}`}>
            {r.isNew && <span className={s.newBadge}>NEW</span>}
            {r.id in photoOf && !broken.has(r.id) && (
              <button type="button" className={s.photo} onClick={() => setView(photoOf[r.id])} aria-label="사진 크게 보기">
                <img src={gallery[photoOf[r.id]].src} alt="체험 후기 사진" loading="lazy"
                  onError={() => setBroken(b => new Set(b).add(r.id))} />
                {r.photos.length > 1 && <span className={s.more}>📷 {r.photos.length}</span>}
              </button>
            )}
            <div className={s.project}>📍 {projectLabel(r.project_id)}{r.isNew && <span className={s.hot}> · 🔥 HOT</span>}</div>
            <p className={s.comment}>“{r.comment}”</p>
            <div className={s.name}>{maskName(r.child_name)} 어린이 가족</div>
          </div>
        ))}
      </div>
      {rows.length > 1 && <div className={s.hint}>옆으로 넘겨서 더 보기 →</div>}
    </div>
  );
}
