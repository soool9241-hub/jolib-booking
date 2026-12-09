'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { PROJECTS } from '@/projects';
import MediaViewer from './MediaViewer';
import s from '../styles/PublicReviews.module.css';

const publicUrl = (path) => supabase.storage.from('reviews').getPublicUrl(path).data.publicUrl;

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

// 손님 화면 '지난 체험 후기': 관리자가 공개로 켠 후기만 보여준다 (rows는 IntroStep이 읽어서 넘긴다)
export default function PublicReviews({ rows }) {
  const [view, setView] = useState(null);
  const [broken, setBroken] = useState(() => new Set());
  if (!rows?.length) return null;

  // 사진 공개를 켠 후기의 사진만 모은다. 같이 올린 형제는 같은 사진이라 한 번만
  const seen = new Set();
  const gallery = [];
  const photoOf = {};
  rows.forEach(r => {
    if (!r.photo_public) return;
    const imgs = (r.media?.length ? r.media : (r.photo_path ? [{ path: r.photo_path, type: 'image' }] : []))
      .filter(m => m.type === 'image');
    const key = r.submission_id || r.id;
    if (!imgs.length || seen.has(key)) return;
    seen.add(key);
    photoOf[r.id] = gallery.length;
    imgs.forEach(m => gallery.push({ src: publicUrl(m.path), type: 'image', caption: `${maskName(r.child_name)} 어린이 · ${projectLabel(r.project_id)}` }));
  });

  return (
    <div id="reviews" className={s.wrap}>
      {view !== null && <MediaViewer items={gallery} start={view} onClose={() => setView(null)} />}
      <h3 className={s.title}>⭐ 지난 체험 후기 <span className={s.count}>{rows.length}</span></h3>
      <p className={s.sub}>먼저 다녀간 친구들과 부모님이 남겨 주셨어요</p>
      <div className={s.track}>
        {rows.map(r => (
          <div key={r.id} className={s.card}>
            {r.id in photoOf && !broken.has(r.id) && (
              <button type="button" className={s.photo} onClick={() => setView(photoOf[r.id])} aria-label="사진 크게 보기">
                <img src={gallery[photoOf[r.id]].src} alt="체험 후기 사진" loading="lazy"
                  onError={() => setBroken(b => new Set(b).add(r.id))} />
              </button>
            )}
            <div className={s.project}>📍 {projectLabel(r.project_id)}</div>
            <p className={s.comment}>“{r.comment}”</p>
            <div className={s.name}>{maskName(r.child_name)} 어린이 가족</div>
          </div>
        ))}
      </div>
      {rows.length > 1 && <div className={s.hint}>옆으로 넘겨서 더 보기 →</div>}
    </div>
  );
}
