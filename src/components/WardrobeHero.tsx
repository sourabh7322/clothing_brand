'use client';

import Link from 'next/link';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  DET_COLS,
  DET_ROWS,
  FAB_COLS,
  FAB_ROWS,
  ITEMS,
  SHEET_DETAIL,
  SHEET_FABRIC,
  SHEET_SMOCK,
  SHEET_SPRITE,
  TABS,
  railY,
  scaleForX,
  slotX,
} from '@/data/wardrobe';

export default function WardrobeHero() {
  const [cur, setCur] = useState(0);
  const [displayCur, setDisplayCur] = useState(0);
  const [isSwapping, setIsSwapping] = useState(false);
  const [isDetail, setIsDetail] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  const stageRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const railSvgRef = useRef<SVGSVGElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const floorShadowRef = useRef<HTMLDivElement>(null);
  const garmentsRef = useRef<HTMLDivElement>(null);
  const garmentElsRef = useRef<(HTMLDivElement | null)[]>([]);
  const leftIndexRef = useRef<HTMLDivElement>(null);
  const infoRuleRef = useRef<HTMLDivElement>(null);
  const viewDetailsBtnRef = useRef<HTMLButtonElement>(null);
  const pagerRef = useRef<HTMLDivElement>(null);
  const footerTagRef = useRef<HTMLDivElement>(null);
  const hintBarRef = useRef<HTMLDivElement>(null);
  const detailPanelRef = useRef<HTMLElement>(null);
  const panelBoxRef = useRef<HTMLDivElement>(null);
  const photoRefs = useRef<(HTMLDivElement | null)[]>([]);
  const tabBtnRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Mutable refs for 60fps imperative rail/hover/animation state
  const curRef = useRef(0);
  const hoverSlotRef = useRef(-1);
  const isDetailRef = useRef(false);
  const isMobileRef = useRef(false);
  const frameScaleRef = useRef(1);
  const reducedMotionRef = useRef(false);
  const lastStepTimeRef = useRef(0);
  const wheelAccumRef = useRef(0);
  const swapTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const detailAnimTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const clickFollowTimersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const exitingPiecesRef = useRef<Set<number>>(new Set());
  const touchStartRef = useRef({ x: 0, y: 0, handled: false });

  const layout = useCallback(() => {
    const activeCur = curRef.current;
    const frontItem = ITEMS[activeCur];
    if (floorShadowRef.current) {
      floorShadowRef.current.style.top = `${railY(352) + frontItem.h * 0.93 - 26}px`;
    }

    for (let i = 0; i < ITEMS.length; i++) {
      const el = garmentElsRef.current[i];
      if (!el) continue;
      const item = ITEMS[i];

      if (exitingPiecesRef.current.has(i)) {
        const xOff = slotX(-1.3);
        const sOff = 0.93;
        const tx = xOff - (item.hookX - item.x);
        const ty = railY(xOff) - 9 * sOff;
        el.style.zIndex = '110';
        el.style.opacity = '0';
        el.style.filter = 'none';
        el.style.transform = `translate(${tx}px, ${ty}px) rotate(0deg) scale(${sOff})`;
        continue;
      }

      const slot = (i - activeCur + 12) % 12;
      let xPos = slotX(slot);
      let s = slot === 0 ? 0.93 : scaleForX(xPos);
      let dx = 0;
      let dy = 0;
      let rot = 0;
      let opacity = 1;
      let filter = 'none';

      if (isDetailRef.current && slot > 0) {
        xPos = 352 + (xPos - 352) * 0.36;
        s = scaleForX(xPos);
        opacity = 0.62;
        filter = 'blur(7px) saturate(.55) brightness(1.04)';
      } else if (!isDetailRef.current && hoverSlotRef.current > 0) {
        if (slot === hoverSlotRef.current) {
          dx = 38 * s;
          dy = 6;
          rot = -6;
          s = s * 1.035;
        } else if (slot > hoverSlotRef.current) {
          dx = 18 * s;
        }
      }

      const tx = xPos - (item.hookX - item.x) + dx;
      const ty = railY(xPos) - 9 * s + dy;

      el.style.zIndex = String(100 - slot);
      el.style.opacity = String(opacity);
      el.style.filter = filter;
      el.style.transform = `translate(${tx}px, ${ty}px) rotate(${rot}deg) scale(${s})`;
    }
  }, []);

  const updatePanelPhotos = useCallback((targetCur: number) => {
    const box = panelBoxRef.current;
    if (!box) return;
    const boxW = box.clientWidth || 270;
    const boxH = box.clientHeight || 470;
    const item = ITEMS[targetCur];
    const [p0, p1, p2] = photoRefs.current;
    if (!p0 || !p1 || !p2) return;

    if (targetCur === 0) {
      const s0 = boxW / 990;
      const h0 = Math.round(1007 * s0);
      p0.style.width = `${boxW}px`;
      p0.style.height = `${h0}px`;
      p0.style.left = '0px';
      p0.style.top = `${Math.round((boxH - h0) / 2)}px`;
      p0.style.backgroundImage = `url(${SHEET_SMOCK})`;
      p0.style.backgroundSize = `${2048 * s0}px ${2048 * s0}px`;
      p0.style.backgroundPosition = '0px 0px';

      const sCover = Math.max(boxW, boxH) / 995;
      const bgSize = `${2048 * sCover}px ${2048 * sCover}px`;

      p1.style.width = `${boxW}px`;
      p1.style.height = `${boxH}px`;
      p1.style.left = '0px';
      p1.style.top = '0px';
      p1.style.backgroundImage = `url(${SHEET_SMOCK})`;
      p1.style.backgroundSize = bgSize;
      p1.style.backgroundPosition =
        `${(boxW - 995 * sCover) / 2 - 6 * sCover}px ${(boxH - 995 * sCover) / 2 - 1047 * sCover}px`;

      p2.style.width = `${boxW}px`;
      p2.style.height = `${boxH}px`;
      p2.style.left = '0px';
      p2.style.top = '0px';
      p2.style.backgroundImage = `url(${SHEET_SMOCK})`;
      p2.style.backgroundSize = bgSize;
      p2.style.backgroundPosition =
        `${(boxW - 995 * sCover) / 2 - 1047 * sCover}px ${(boxH - 995 * sCover) / 2 - 6 * sCover}px`;
    } else {
      const s0 = Math.min((boxW * 0.9) / item.w, (boxH * 0.88) / item.h);
      const pw = item.w * s0;
      const ph = item.h * s0;
      p0.style.width = `${pw}px`;
      p0.style.height = `${ph}px`;
      p0.style.left = `${(boxW - pw) / 2}px`;
      p0.style.top = `${(boxH - ph) / 2}px`;
      p0.style.backgroundImage = `url(${SHEET_SPRITE})`;
      p0.style.backgroundSize = `${3312 * s0}px ${2480 * s0}px`;
      p0.style.backgroundPosition = `${-item.x * s0}px ${-item.y * s0}px`;

      const col = targetCur % 4;
      const row = Math.floor(targetCur / 4);

      const applyGridCell = (
        photoEl: HTMLDivElement,
        sheetUrl: string,
        cols: [number, number][],
        rows: [number, number][]
      ) => {
        const [x0, x1] = cols[col];
        const [y0, y1] = rows[row];
        const cx = x0 + 6;
        const cy = y0 + 6;
        const cw = x1 - x0 - 12;
        const ch = y1 - y0 - 12;
        const sc = Math.max(boxW / cw, boxH / ch);
        photoEl.style.width = `${boxW}px`;
        photoEl.style.height = `${boxH}px`;
        photoEl.style.left = '0px';
        photoEl.style.top = '0px';
        photoEl.style.backgroundImage = `url(${sheetUrl})`;
        photoEl.style.backgroundSize = `${3312 * sc}px ${2480 * sc}px`;
        photoEl.style.backgroundPosition =
          `${(boxW - cw * sc) / 2 - cx * sc}px ${(boxH - ch * sc) / 2 - cy * sc}px`;
      };

      applyGridCell(p1, SHEET_FABRIC, FAB_COLS, FAB_ROWS);
      applyGridCell(p2, SHEET_DETAIL, DET_COLS, DET_ROWS);
    }
  }, []);

  const clearClickFollow = useCallback(() => {
    clickFollowTimersRef.current.forEach((id) => clearTimeout(id));
    clickFollowTimersRef.current = [];
  }, []);

  const triggerTextSwap = useCallback((nextCur: number) => {
    if (reducedMotionRef.current) {
      setDisplayCur(nextCur);
      return;
    }
    if (swapTimerRef.current) clearTimeout(swapTimerRef.current);
    setIsSwapping(true);
    swapTimerRef.current = setTimeout(() => {
      setDisplayCur(nextCur);
      setIsSwapping(false);
    }, 140);
  }, []);

  const stepForward = useCallback(
    (fromUser = true) => {
      if (fromUser) clearClickFollow();
      hoverSlotRef.current = -1;
      if (stageRef.current) stageRef.current.style.cursor = '';

      const oldFront = curRef.current;
      const nextCur = (oldFront + 1) % 12;
      curRef.current = nextCur;
      setCur(nextCur);

      if (!reducedMotionRef.current) {
        exitingPiecesRef.current.add(oldFront);
        layout();
        setTimeout(() => {
          exitingPiecesRef.current.delete(oldFront);
          const el = garmentElsRef.current[oldFront];
          if (el) {
            el.classList.add('no-trans');
            layout();
            el.style.opacity = '0';
            void el.offsetWidth;
            el.classList.remove('no-trans');
          }
          layout();
        }, 360);
      } else {
        layout();
      }

      triggerTextSwap(nextCur);
      if (isDetailRef.current) updatePanelPhotos(nextCur);
    },
    [clearClickFollow, layout, triggerTextSwap, updatePanelPhotos]
  );

  const stepBackward = useCallback(() => {
    clearClickFollow();
    hoverSlotRef.current = -1;
    if (stageRef.current) stageRef.current.style.cursor = '';

    const incoming = (curRef.current - 1 + 12) % 12;
    curRef.current = incoming;
    setCur(incoming);

    if (!reducedMotionRef.current) {
      const el = garmentElsRef.current[incoming];
      const item = ITEMS[incoming];
      if (el) {
        const xOff = slotX(-1.3);
        const sOff = 0.93;
        el.classList.add('no-trans');
        el.style.zIndex = '120';
        el.style.opacity = '0';
        el.style.filter = 'none';
        el.style.transform = `translate(${xOff - (item.hookX - item.x)}px, ${railY(xOff) - 9 * sOff}px) rotate(0deg) scale(${sOff})`;
        void el.offsetWidth;
        el.classList.remove('no-trans');
      }
    }

    layout();
    triggerTextSwap(incoming);
    if (isDetailRef.current) updatePanelPhotos(incoming);
  }, [clearClickFollow, layout, triggerTextSwap, updatePanelPhotos]);

  const throttledStep = useCallback(
    (dir: 1 | -1) => {
      const now = performance.now();
      if (now - lastStepTimeRef.current < 95) return;
      lastStepTimeRef.current = now;
      if (dir > 0) stepForward(true);
      else stepBackward();
    },
    [stepBackward, stepForward]
  );

  const openDetail = useCallback(() => {
    if (isDetailRef.current) return;
    clearClickFollow();
    hoverSlotRef.current = -1;
    if (stageRef.current) stageRef.current.style.cursor = '';

    isDetailRef.current = true;
    setIsDetail(true);
    setActiveTab(0);

    if (!reducedMotionRef.current && garmentsRef.current) {
      if (detailAnimTimerRef.current) clearTimeout(detailAnimTimerRef.current);
      garmentsRef.current.classList.add('detail-anim');
      detailAnimTimerRef.current = setTimeout(() => {
        garmentsRef.current?.classList.remove('detail-anim');
      }, 760);
    }

    document.body.classList.add('detail');
    layout();
    requestAnimationFrame(() => {
      updatePanelPhotos(curRef.current);
      if (isMobileRef.current && detailPanelRef.current) {
        detailPanelRef.current.scrollIntoView({
          behavior: reducedMotionRef.current ? 'auto' : 'smooth',
          block: 'start',
        });
      }
    });
  }, [clearClickFollow, layout, updatePanelPhotos]);

  const closeDetail = useCallback(() => {
    if (!isDetailRef.current) return;
    isDetailRef.current = false;
    setIsDetail(false);

    if (!reducedMotionRef.current && garmentsRef.current) {
      if (detailAnimTimerRef.current) clearTimeout(detailAnimTimerRef.current);
      garmentsRef.current.classList.add('detail-anim');
      detailAnimTimerRef.current = setTimeout(() => {
        garmentsRef.current?.classList.remove('detail-anim');
      }, 760);
    }

    document.body.classList.remove('detail');
    layout();
  }, [layout]);

  const hitTest = useCallback((clientX: number, clientY: number) => {
    const frame = frameRef.current;
    if (!frame) return null;
    const rect = frame.getBoundingClientRect();
    const px = (clientX - rect.left) / frameScaleRef.current;
    const py = (clientY - rect.top) / frameScaleRef.current;

    const activeCur = curRef.current;
    const front = ITEMS[activeCur];
    const fX = 352;
    const fS = 0.93;
    const fLeft = fX - (front.hookX - front.x) * fS;
    const fRight = fX + (front.x + front.w - front.hookX) * fS;
    const fTop = railY(fX) - 9 * fS;
    const fBottom = fTop + front.h * fS;

    if (px >= fLeft + 30 && px <= fRight - 20 && py >= fTop + 60 && py <= fBottom) {
      return { type: 'front' as const, slot: 0 };
    }

    if (isDetailRef.current) return null;

    for (let s = 1; s < 12; s++) {
      const idx = (activeCur + s) % 12;
      const item = ITEMS[idx];
      const xPos = slotX(s);
      const sc = scaleForX(xPos);
      const right = xPos + (item.x + item.w - item.hookX) * sc;
      if (right - 6 >= px) {
        const top = railY(xPos) - 9 * sc;
        const bottom = top + item.h * sc;
        if (py >= top + 40 && py <= bottom - 10 && px > fRight - 20) {
          return { type: 'rail' as const, slot: s };
        }
        return null;
      }
    }
    return null;
  }, []);

  const handleStageTap = useCallback(
    (clientX: number, clientY: number) => {
      const hit = hitTest(clientX, clientY);
      if (!hit) return;
      if (hit.type === 'front') {
        if (isDetailRef.current) closeDetail();
        else openDetail();
      } else if (hit.type === 'rail') {
        clearClickFollow();
        hoverSlotRef.current = hit.slot;
        layout();
        const steps = hit.slot;
        const startTimer = setTimeout(() => {
          for (let s = 0; s < steps; s++) {
            const t = setTimeout(() => stepForward(false), s * 120);
            clickFollowTimersRef.current.push(t);
          }
        }, 260);
        clickFollowTimersRef.current.push(startTimer);
      }
    },
    [clearClickFollow, closeDetail, hitTest, layout, openDetail, stepForward]
  );

  // Initialize, resize, preload, opening animation, and global listeners
  useEffect(() => {
    reducedMotionRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canHover = window.matchMedia('(hover: hover)').matches;

    [SHEET_SPRITE, SHEET_SMOCK, SHEET_FABRIC, SHEET_DETAIL].forEach((src) => {
      const img = new Image();
      img.src = src;
    });

    const handleResize = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const ns = Math.max(0.62, Math.min(1, vw / 1440));
      document.documentElement.style.setProperty('--ns', String(ns));

      const nowMobile = vw <= 820;
      if (nowMobile !== isMobileRef.current) {
        isMobileRef.current = nowMobile;
        setIsMobile(nowMobile);
      }

      const frame = frameRef.current;
      const stage = stageRef.current;
      if (frame && stage) {
        if (nowMobile) {
          const stageH = stage.clientHeight || Math.max(430, vh * 0.64);
          const sc = stageH / 780;
          frameScaleRef.current = sc;
          const left = Math.min(0, Math.max(vw - 1100 * sc, (vw - 760 * sc) / 2 - 40 * sc));
          const top = -stageH / 2 - 20 * sc;
          frame.style.left = '0px';
          frame.style.top = '50%';
          frame.style.transform = `translate(${left}px, ${top}px) scale(${sc})`;
        } else {
          const sc = Math.min(Math.max(vw / 1440, vh / 900), vh / 870, vw / 1380);
          frameScaleRef.current = sc;
          frame.style.left = '50%';
          frame.style.top = '50%';
          frame.style.transform = `translate(${-720 * sc}px, ${-450 * sc}px) scale(${sc})`;
        }
      }

      if (isDetailRef.current) {
        requestAnimationFrame(() => updatePanelPhotos(curRef.current));
      }
    };

    handleResize();
    layout();
    updatePanelPhotos(0);

    // Opening animation
    const failsafe = setTimeout(() => document.documentElement.classList.remove('pre'), 4000);
    if (document.documentElement.classList.contains('pre') && !reducedMotionRef.current) {
      const ease = 'cubic-bezier(.2,.75,.2,1)';
      document.documentElement.classList.remove('pre');

      railSvgRef.current?.animate(
        [
          { opacity: 0, clipPath: 'inset(0 100% 0 0)' },
          { opacity: 1, clipPath: 'inset(0 0% 0 0)' },
        ],
        { duration: 1000, delay: 100, easing: ease, fill: 'backwards' }
      );

      navRef.current?.animate(
        [{ opacity: 0 }, { opacity: 1 }],
        { duration: 900, delay: 200, easing: ease, fill: 'backwards' }
      );

      floorShadowRef.current?.animate(
        [{ opacity: 0 }, { opacity: 1 }],
        { duration: 900, delay: 250, easing: ease, fill: 'backwards' }
      );

      for (let slot = 0; slot < 12; slot++) {
        const el = garmentElsRef.current[(curRef.current + slot) % 12];
        el?.animate(
          [
            { opacity: 0, translate: '0px -14px' },
            { opacity: 1, translate: '0px 0px' },
          ],
          { duration: 900, delay: 250 + slot * 35, easing: ease, fill: 'backwards' }
        );
      }

      const revealLines = Array.from(document.querySelectorAll('.reveal-line'));
      revealLines.forEach((line, idx) => {
        line.animate(
          [
            { transform: 'translateY(105%)', opacity: 0 },
            { transform: 'translateY(0%)', opacity: 1 },
          ],
          { duration: 1000, delay: 650 + idx * 70, easing: ease, fill: 'backwards' }
        );
      });

      [
        leftIndexRef.current,
        infoRuleRef.current,
        viewDetailsBtnRef.current,
        pagerRef.current,
        footerTagRef.current,
        hintBarRef.current,
      ].forEach((el, idx) => {
        el?.animate(
          [{ opacity: 0 }, { opacity: 1 }],
          { duration: 900, delay: 900 + idx * 70, easing: ease, fill: 'backwards' }
        );
      });
    } else {
      document.documentElement.classList.remove('pre');
    }

    const onWheel = (e: WheelEvent) => {
      if (isMobileRef.current) return;
      e.preventDefault();
      wheelAccumRef.current += e.deltaY + e.deltaX;
      if (Math.abs(wheelAccumRef.current) >= 40) {
        const dir: 1 | -1 = wheelAccumRef.current > 0 ? 1 : -1;
        wheelAccumRef.current = 0;
        throttledStep(dir);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        throttledStep(1);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        throttledStep(-1);
      } else if (e.key === 'Escape' && isDetailRef.current) {
        closeDetail();
      }
    };

    const stage = stageRef.current;
    const onMouseMove = (e: MouseEvent) => {
      if (!canHover || isMobileRef.current || isDetailRef.current || !stage) return;
      if ((e.target as HTMLElement | null)?.closest('.frame-ui > *')) {
        if (hoverSlotRef.current !== -1) {
          hoverSlotRef.current = -1;
          stage.style.cursor = '';
          layout();
        }
        return;
      }
      const hit = hitTest(e.clientX, e.clientY);
      if (!hit) {
        stage.style.cursor = '';
        if (hoverSlotRef.current !== -1) {
          hoverSlotRef.current = -1;
          layout();
        }
        return;
      }
      stage.style.cursor = 'pointer';
      const nextHover = hit.type === 'rail' ? hit.slot : -1;
      if (nextHover !== hoverSlotRef.current) {
        hoverSlotRef.current = nextHover;
        layout();
      }
    };

    const onMouseLeave = () => {
      if (hoverSlotRef.current !== -1 && stage) {
        hoverSlotRef.current = -1;
        stage.style.cursor = '';
        layout();
      }
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKeyDown);
    stage?.addEventListener('mousemove', onMouseMove);
    stage?.addEventListener('mouseleave', onMouseLeave);

    return () => {
      clearTimeout(failsafe);
      document.body.classList.remove('detail');
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
      stage?.removeEventListener('mousemove', onMouseMove);
      stage?.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [closeDetail, hitTest, layout, throttledStep, updatePanelPhotos]);

  useEffect(() => {
    if (isDetail) {
      requestAnimationFrame(() => updatePanelPhotos(cur));
    }
  }, [cur, isDetail, isMobile, updatePanelPhotos]);

  const item = ITEMS[displayCur];
  const counterStr = `${String(displayCur + 1).padStart(2, '0')} / 12`;
  const indexStr = String(cur + 1).padStart(2, '0');
  const swapClass = `swap-item${isSwapping ? ' swapping' : ''}`;

  const infoAndPanel = (
    <>
      <section className="info-col" aria-live="polite">
        <div className="reveal-mask">
          <div className="counter reveal-line">
            <span className={swapClass}>{counterStr}</span>
          </div>
        </div>

        <h1 className="product-title">
          <span className="reveal-mask title-line">
            <span className={`reveal-line ${swapClass}`}>{item.t1}</span>
          </span>
          <span className="reveal-mask title-line">
            <span className={`reveal-line ${swapClass}`}>{item.t2}</span>
          </span>
        </h1>

        <div className="info-rule" ref={infoRuleRef} />

        <p className="product-desc">
          <span className="reveal-mask desc-line">
            <span className={`reveal-line ${swapClass}`}>{item.d1}</span>
          </span>
          <span className="reveal-mask desc-line">
            <span className={`reveal-line ${swapClass}`}>{item.d2}</span>
          </span>
        </p>

        <dl className="specs">
          <div className="reveal-mask">
            <div className="spec-row reveal-line">
              <dt className="spec-label">MATERIAL</dt>
              <dd className={`spec-value ${swapClass}`}>{item.mat}</dd>
            </div>
          </div>
          <div className="reveal-mask">
            <div className="spec-row reveal-line">
              <dt className="spec-label">COLOUR</dt>
              <dd className={`spec-value ${swapClass}`}>{item.col}</dd>
            </div>
          </div>
          <div className="reveal-mask">
            <div className="spec-row reveal-line">
              <dt className="spec-label">SIZE</dt>
              <dd className={`spec-value ${swapClass}`}>{item.size}</dd>
            </div>
          </div>
        </dl>

        <button
          type="button"
          className="view-details-btn"
          ref={viewDetailsBtnRef}
          onClick={openDetail}
        >
          <span>VIEW DETAILS</span>
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
            <path d="M1.5 8.5L8.5 1.5M8.5 1.5H2.5M8.5 1.5V7.5" stroke="currentColor" strokeWidth="1" />
          </svg>
        </button>
      </section>

      <div className="pager" ref={pagerRef}>
        <button
          type="button"
          className="pager-btn"
          aria-label="Previous garment"
          onClick={() => throttledStep(-1)}
        >
          <svg width="36" height="12" viewBox="0 0 36 12" fill="none" aria-hidden="true">
            <path d="M35 6H2M2 6L7 1.5M2 6L7 10.5" stroke="currentColor" strokeWidth="1" />
          </svg>
        </button>
        <span className={`pager-counter ${swapClass}`}>{counterStr}</span>
        <button
          type="button"
          className="pager-btn"
          aria-label="Next garment"
          onClick={() => throttledStep(1)}
        >
          <svg width="36" height="12" viewBox="0 0 36 12" fill="none" aria-hidden="true">
            <path d="M1 6H34M34 6L29 1.5M34 6L29 10.5" stroke="currentColor" strokeWidth="1" />
          </svg>
        </button>
      </div>

      <aside className="detail-panel" ref={detailPanelRef} aria-label="Garment details">
        <button type="button" className="back-btn" onClick={closeDetail}>
          <span>BACK TO COLLECTION</span>
          <svg width="9" height="9" viewBox="0 0 9 9" fill="none" aria-hidden="true">
            <path d="M1 1L8 8M8 1L1 8" stroke="currentColor" strokeWidth="1" />
          </svg>
        </button>

        <div className="panel-meta">
          <span>{TABS[activeTab].name}</span>
          <span>{TABS[activeTab].count}</span>
        </div>

        <div className="panel-tabs" role="tablist" aria-label="Detail views">
          {(['01 / ON HANGER', '02 / FABRIC', '03 / DETAIL'] as const).map((label, idx) => (
            <button
              key={label}
              type="button"
              className="panel-tab"
              role="tab"
              id={`tabBtn${idx}`}
              aria-selected={activeTab === idx}
              tabIndex={activeTab === idx ? 0 : -1}
              ref={(el) => {
                tabBtnRefs.current[idx] = el;
              }}
              onClick={() => setActiveTab(idx)}
              onKeyDown={(e) => {
                let nextIdx: number | null = null;
                if (e.key === 'ArrowRight') nextIdx = (idx + 1) % 3;
                else if (e.key === 'ArrowLeft') nextIdx = (idx + 2) % 3;
                else if (e.key === 'Home') nextIdx = 0;
                else if (e.key === 'End') nextIdx = 2;
                if (nextIdx !== null) {
                  e.preventDefault();
                  setActiveTab(nextIdx);
                  tabBtnRefs.current[nextIdx]?.focus();
                }
              }}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="panel-box" ref={panelBoxRef}>
          {[0, 1, 2].map((idx) => {
            const active = activeTab === idx;
            return (
              <div
                key={idx}
                className={`panel-layer${active ? ' active' : ''}`}
                role="tabpanel"
                aria-labelledby={`tabBtn${idx}`}
                hidden={!active}
                tabIndex={active ? 0 : undefined}
              >
                <div
                  className="panel-photo"
                  ref={(el) => {
                    photoRefs.current[idx] = el;
                  }}
                />
              </div>
            );
          })}
        </div>

        <p className="panel-caption">{TABS[activeTab].caption}</p>

        <div className="panel-scroll-track" aria-hidden="true">
          <div className="panel-scroll-thumb" style={{ top: `${activeTab * 200}px` }} />
        </div>
      </aside>
    </>
  );

  return (
    <>
      <div className="wall" aria-hidden="true" />

      <header className="nav" ref={navRef}>
        <Link href="/" className="nav-logo">
          HINA
        </Link>
        <nav className="nav-center" aria-label="Primary">
          <a href="#clothing" className="nav-active">
            CLOTHING
          </a>
          <span className="nav-label">ACCESSORY</span>
          <span className="nav-label">JOURNAL</span>
          <span className="nav-label">ABOUT</span>
        </nav>
        <div className="nav-right">
          <span className="nav-search">SEARCH</span>
          <button type="button" className="nav-menu-btn" aria-label="Menu">
            <span>MENU</span>
            <span className="burger" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>
      </header>

      <main
        className="stage"
        ref={stageRef}
        onTouchStart={(e) => {
          if (e.touches.length !== 1) return;
          touchStartRef.current = {
            x: e.touches[0].clientX,
            y: e.touches[0].clientY,
            handled: false,
          };
        }}
        onTouchEnd={(e) => {
          if (e.changedTouches.length !== 1) return;
          const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
          const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
          if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) {
            touchStartRef.current.handled = true;
            throttledStep(dx < 0 ? 1 : -1);
          } else if (
            Math.abs(dx) < 12 &&
            Math.abs(dy) < 12 &&
            !(e.target as HTMLElement | null)?.closest('.frame-ui > *')
          ) {
            touchStartRef.current.handled = true;
            handleStageTap(e.changedTouches[0].clientX, e.changedTouches[0].clientY);
          }
        }}
        onClick={(e) => {
          if (touchStartRef.current.handled) {
            touchStartRef.current.handled = false;
            return;
          }
          if ((e.target as HTMLElement | null)?.closest('.frame-ui > *')) return;
          handleStageTap(e.clientX, e.clientY);
        }}
      >
        <div className="frame" ref={frameRef}>
          <svg className="rail-svg" ref={railSvgRef} viewBox="0 0 1440 900" aria-hidden="true">
            <defs>
              <linearGradient id="railGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="55%" stopColor="#F3F1F5" />
                <stop offset="100%" stopColor="#C9C5D0" />
              </linearGradient>
            </defs>
            <polygon points="250,-55.28 1062,471.61 1065,477.01 250,-37.28" fill="url(#railGrad)" />
          </svg>

          <div className="floor-shadow" ref={floorShadowRef} aria-hidden="true" />

          <div className="garments" ref={garmentsRef} aria-hidden="true">
            {ITEMS.map((g, i) => (
              <div
                key={`${g.t1}-${g.t2}`}
                className="garment"
                ref={(el) => {
                  garmentElsRef.current[i] = el;
                }}
                style={{
                  width: `${g.w}px`,
                  height: `${g.h}px`,
                  backgroundImage: `url(${SHEET_SPRITE})`,
                  backgroundPosition: `${-g.x}px ${-g.y}px`,
                  transformOrigin: `${g.hookX - g.x}px 0px`,
                }}
              />
            ))}
          </div>

          <div className="frame-ui">
            <div className="left-index" ref={leftIndexRef} aria-hidden="true">
              <span>{indexStr}</span>
              <div className="index-track">
                <div className="index-fill" style={{ transform: `scaleY(${(cur + 1) / 12})` }} />
              </div>
              <span className="index-total">12</span>
            </div>

            {!isMobile && infoAndPanel}

            <div className="footer-tag" ref={footerTagRef}>
              HINA · LITTLE WARDROBE | 07
            </div>
            <div className="hint-bar" ref={hintBarRef} aria-hidden="true">
              <span>CLICK TO PEEK</span>
              <svg width="20" height="10" viewBox="0 0 20 10" fill="none">
                <path
                  d="M2 5H18M2 5L5 2M2 5L5 8M18 5L15 2M18 5L15 8"
                  stroke="currentColor"
                  strokeWidth="1"
                />
              </svg>
              <span>CLICK AGAIN TO FOLLOW</span>
            </div>
          </div>
        </div>
      </main>

      <section className="mobile-info">{isMobile && infoAndPanel}</section>
    </>
  );
}
