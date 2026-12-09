import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { PUBLIC_REVIEWS } from '@/projects/public-reviews';
import Image from 'next/image';
import { BOOKING_OPEN, INTRO, INVITE, FROM_PRICE } from '@/lib/constants';
import { fmt } from '@/utils/helpers';
import ReviewModal from '../ui/ReviewModal';
import PublicReviews from '../ui/PublicReviews';
import rv from '../styles/PublicReviews.module.css';
import Slider from '../ui/Slider';
import s from '../styles/IntroStep.module.css';

const BADGE_COLORS = ['var(--accent-2)', 'var(--accent)', '#4caf50', '#9C6ADE', '#E91E63'];

export default function IntroStep({ onStart, onAdminClick }) {
  const [showReview, setShowReview] = useState(false);
  // 공개로 고른 지난 체험 후기 (모든 행사 것을 최신순으로, 목록은 src/projects/public-reviews.js)
  const [reviews, setReviews] = useState([]);
  useEffect(() => {
    supabase.from('reviews')
      .select('id, created_at, project_id, child_name, comment')
      .or(`id.in.(${PUBLIC_REVIEWS.text.join(',')}),created_at.gt."${PUBLIC_REVIEWS.autoAfter}"`)
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        const P = PUBLIC_REVIEWS;
        const newSince = Date.now() - P.newDays * 864e5;
        setReviews((data || [])
          // 골라 둔 후기 + 새로 들어온 후기(너무 짧거나 숨긴 것 제외)
          .filter(r => P.text.includes(r.id) || (!P.hidden.includes(r.id) && (r.comment || '').trim().length >= P.minLength))
          .map(r => ({ ...r, photos: P.photos[r.id] || [], isNew: new Date(r.created_at).getTime() > newSince })));
      });
  }, []);
  return (
    <div>
      {showReview && <ReviewModal invite={INVITE} onClose={() => setShowReview(false)} />}
      <div className={s.hero}>
        <div className={s.heroBg1} />
        <div className={s.heroBg2} />
        <div className={s.heroBg3} />
        <div className={s.heroContent}>
          <div className={s.festTag}>{INTRO.tag}</div>
          <h1 className={s.heroTitle}>{INTRO.title}</h1>
          <p className={s.heroSub}>{INTRO.sub}</p>
          {reviews.length > 0 && (
            <button type="button" className={rv.heroBadge}
              onClick={() => document.getElementById('reviews')?.scrollIntoView({ behavior: 'smooth' })}>
              ⭐ 지난 체험 후기 {reviews.length}개 보기
            </button>
          )}
        </div>
      </div>

      <div style={{ padding: '28px 20px 0' }}>
        <div className={s.aboutCard}>
          {INTRO.image ? (
            <Image src={INTRO.image} alt={INTRO.imageAlt || INTRO.title} width={1440} height={1440} priority
              sizes="(max-width: 480px) 100vw, 440px" className={s.missionImg} />
          ) : (
            <div style={{ fontSize: 44, marginBottom: 12, animation: 'float 3s ease-in-out infinite' }}>{INTRO.icon}</div>
          )}
          <h3 className={s.aboutH}>{INTRO.missionTitle}</h3>
          <p className={s.aboutP}>{INTRO.mission}</p>
        </div>
      </div>

      {INTRO.cards?.length > 0 && (
        <div style={{ padding: '28px 20px 0' }}>
          <h3 className={s.secTitle}>체험 소개</h3>
          <div className={s.cardList}>
            {INTRO.cards.map(c => (
              <div key={c.src} className={c.badge ? s.bonusWrap : undefined}>
                {c.badge && (
                  <div className={s.bonusHead}>
                    <span className={s.bonusBadge}>{c.badge}</span>
                    {c.badgeDesc && <span className={s.bonusDesc}>{c.badgeDesc}</span>}
                  </div>
                )}
                <Image src={c.src} alt={c.alt} width={1440} height={1440}
                  sizes="(max-width: 480px) 100vw, 440px" className={s.cardImg} />
              </div>
            ))}
          </div>
        </div>
      )}

      {INTRO.assembly && (() => {
        const A = INTRO.assembly;
        return (
          <div style={{ padding: '28px 0 0' }}>
            <h3 className={s.secTitle}>{A.title}</h3>
            <div className={s.howList} style={{ padding: '0 20px' }}>
              {A.steps.map((st, i) => (
                <div key={i} className={`${s.howCard} ${st.highlight ? s.howCardHot : ''}`}>
                  <div className={s.howBadge} style={{ background: BADGE_COLORS[i % BADGE_COLORS.length] }}>{st.label}</div>
                  <div style={{ fontSize: 36, marginBottom: 8, marginTop: 4 }}>{st.icon}</div>
                  <div className={s.howTitle}>{st.title}</div>
                  <div className={s.howDesc}>{st.desc}</div>
                </div>
              ))}
            </div>

            {A.exampleGroups?.length > 0 && (
              <div className={s.exampleBox}>
                <div className={s.exampleTitle}>{A.examplesTitle}</div>
                {A.exampleGroups.map(g => (
                  <div key={g.name} className={s.exampleGroup}>
                    <div className={s.exampleLabel}>{g.name}</div>
                    {g.desc && <div className={s.exampleDesc}>{g.desc}</div>}
                    <Slider images={g.images} alt={`${g.name} 예시`} />
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })()}

      {INTRO.steps?.length > 0 && <div style={{ padding: '28px 20px 0' }}>
        <h3 className={s.secTitle}>체험 방법 안내</h3>
        <div className={s.howList}>
          {INTRO.steps.map((st, i) => (
            <div key={i} className={s.howCard}>
              <div className={s.howBadge} style={{ background: BADGE_COLORS[i % BADGE_COLORS.length] }}>STEP {i + 1}</div>
              <div style={{ fontSize: 36, marginBottom: 8, marginTop: 4 }}>{st.icon}</div>
              <div className={s.howTitle}>{st.title}</div>
              <div className={s.howDesc}>{st.desc}</div>
            </div>
          ))}
        </div>
      </div>}

      {INTRO.info.length > 3 && (
        <div className={s.infoGrid}>
          {INTRO.info.map((it, i) => (
            <div key={i} className={s.infoCell}>
              <div style={{ fontSize: 24, marginBottom: 6 }}>{it.icon}</div>
              <div className={s.infoLabel}>{it.label}</div>
              <div className={s.infoValue}>{it.value}</div>
            </div>
          ))}
        </div>
      )}

      {INTRO.info.length > 0 && INTRO.info.length <= 3 && (
        <div className={s.infoStrip}>
          {INTRO.info.map((it, i) => (
            <div key={i} style={{ display: 'contents' }}>
              {i > 0 && <div className={s.infoDivider} />}
              <div className={s.infoItem}>
                <div style={{ fontSize: 24, marginBottom: 6 }}>{it.icon}</div>
                <div className={s.infoLabel}>{it.label}</div>
                <div className={s.infoValue}>{it.value}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {INTRO.recommend?.length > 0 && (
        <div style={{ padding: '28px 20px 0' }}>
          <h3 className={s.secTitle}>{INTRO.recommendTitle}</h3>
          <ul className={s.recList}>
            {INTRO.recommend.map((r, i) => <li key={i} className={s.recItem}>✔️ {r}</li>)}
          </ul>
        </div>
      )}


      {INTRO.notice && (
        <div className={s.noticeBox}>
          <div style={{ fontSize: 28, flexShrink: 0 }}>📢</div>
          <div className={s.noticeText}>{INTRO.notice}</div>
        </div>
      )}

      <PublicReviews rows={reviews} />

      <div className={s.ctaSection}>
        <button className={s.ctaBtn} onClick={onStart}>체험 예약하기 →</button>
        {BOOKING_OPEN && <div className={s.ctaSub}>{INTRO.priceNote || <>체험비 1인 {fmt(FROM_PRICE)}부터</>}</div>}
      </div>

      {INVITE && (
        <div style={{ padding: '20px 20px 0' }}>
          {INVITE.review
            ? <button type="button" className={s.inviteBtn} onClick={() => setShowReview(true)}>{INVITE.label}</button>
            : <a href={INVITE.url} target="_blank" rel="noopener noreferrer" className={s.inviteBtn}>{INVITE.label}</a>}
        </div>
      )}

      <button className={s.adminLink} onClick={onAdminClick}>관리자 모드</button>
    </div>
  );
}
