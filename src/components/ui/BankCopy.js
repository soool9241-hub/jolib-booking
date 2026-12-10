'use client';

import { useState } from 'react';
import { BANK } from '@/lib/constants';
import s from '../styles/BankCopy.module.css';

// '기업은행 056-108526-02-016 임세진' → 은행 / 계좌번호 / 예금주
function parseBank(text = '') {
  const m = text.match(/^(\S+)\s+([\d-]+)\s*(.*)$/);
  return m ? { bank: m[1], number: m[2], holder: m[3] } : { bank: '', number: text, holder: '' };
}

// 카카오톡 같은 앱 안 브라우저는 navigator.clipboard 가 막혀 있을 때가 있어 예전 방식으로 한 번 더 시도한다
async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch { /* 아래 방식으로 */ }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;font-size:16px';
    document.body.appendChild(ta);
    ta.select();
    ta.setSelectionRange(0, text.length);
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

// 입금 계좌 + [복사] 버튼. 은행 앱에 붙여넣기 좋게 '은행명 숫자만' 으로 복사한다
export default function BankCopy({ compact = false }) {
  const [state, setState] = useState('idle'); // idle | done | fail
  const { bank, number, holder } = parseBank(BANK);
  const copyValue = `${bank} ${number.replace(/-/g, '')}`.trim();

  const onCopy = async () => {
    const ok = await copyText(copyValue);
    setState(ok ? 'done' : 'fail');
    setTimeout(() => setState('idle'), 2500);
  };

  return (
    <div className={`${s.box} ${compact ? s.compact : ''}`}>
      <div className={s.info}>
        <div className={s.bank}>{bank}{holder && <span className={s.holder}> · 예금주 {holder}</span>}</div>
        {/* 휴대폰이 계좌번호를 전화번호로 잘못 알아보지 않게 x-apple-data-detectors 끔 */}
        <div className={s.number} x-apple-data-detectors="false">{number}</div>
      </div>
      <button type="button" className={`${s.btn} ${state === 'done' ? s.btnDone : ''}`} onClick={onCopy}>
        {state === 'done' ? '✅ 복사됨' : state === 'fail' ? '길게 눌러 복사' : '📋 복사'}
      </button>
    </div>
  );
}
