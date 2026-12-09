import React, { useEffect, useRef, useCallback } from 'react';
import pfpImg from '../assets/pfp.webp';

export interface DetachOrigin {
  x: number;
  y: number;
  size: number;
  angle: number;
  angularVelocity: number;
}

export interface BrokenStats {
  broken: number;
  total: number;
  terminalBroken: boolean;
}

interface PfpChaosOverlayProps {
  origin: DetachOrigin | null;
  onReset: () => void;
  onDamageChange?: (stats: BrokenStats) => void;
}

interface TargetBox {
  el: HTMLElement;
  rect: DOMRect;
  isSmall: boolean;
}

const SMALL_SELECTOR =
  'a[id^="nav-link-"], #hero-link-github, #hero-link-linkedin, #hero-link-email';

const LARGE_SELECTOR = [
  '#candidate-name',
  '#editorial-display-banner',
  '#field-spec-ledger',
  '#project-filter-bar',
  'article[id^="project-card-"]',
  'div[id^="skill-group-"]',
  '#education-record',
  '#linguistic-record',
  '#transmission-terminal',
].join(', ');

const restoreDomElements = () => {
  const brokenEls = document.querySelectorAll<HTMLElement>('[data-pfp-broken="true"]');
  brokenEls.forEach((el) => {
    delete el.dataset.pfpBroken;
    el.classList.remove('pfp-broken-card', 'pfp-dropped');
    el.classList.add('pfp-reassembling');
    el.style.removeProperty('--break-x');
    el.style.removeProperty('--break-y');
    el.style.removeProperty('--break-rot');
    window.setTimeout(() => {
      el.classList.remove('pfp-reassembling');
    }, 500);
  });

  const cvRoot = document.getElementById('cv-root');
  if (cvRoot) {
    cvRoot.classList.remove('pfp-impact-shake');
  }
};

export const PfpChaosOverlay: React.FC<PfpChaosOverlayProps> = ({
  origin,
  onReset,
  onDamageChange,
}) => {
  const projectileRef = useRef<HTMLImageElement>(null);
  const rafRef = useRef<number | null>(null);
  const shakeTimerRef = useRef<number | null>(null);
  const onDamageChangeRef = useRef(onDamageChange);
  onDamageChangeRef.current = onDamageChange;

  const handleReassemble = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    restoreDomElements();
    onDamageChangeRef.current?.({ broken: 0, total: 0, terminalBroken: false });
    onReset();
  }, [onReset]);

  useEffect(() => {
    if (!origin) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleReassemble();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    // Cache targetable DOM elements once on mount
    const smallTargets: TargetBox[] = Array.from(
      document.querySelectorAll<HTMLElement>(SMALL_SELECTOR)
    ).map((el) => ({
      el,
      rect: el.getBoundingClientRect(),
      isSmall: true,
    }));

    const largeTargets: TargetBox[] = Array.from(
      document.querySelectorAll<HTMLElement>(LARGE_SELECTOR)
    ).map((el) => ({
      el,
      rect: el.getBoundingClientRect(),
      isSmall: false,
    }));

    const targets = [...smallTargets, ...largeTargets];
    const totalTargets = targets.length;
    let brokenCount = 0;
    let isTerminalBroken = false;
    onDamageChangeRef.current?.({
      broken: 0,
      total: totalTargets,
      terminalBroken: false,
    });

    // Physics state
    const size = origin.size;
    let x = origin.x;
    let y = origin.y;
    let angle = origin.angle;
    let vx = 650 + Math.random() * 200;
    let vy = -380;
    let angularVel = Math.min(origin.angularVelocity * 0.25, 1400);

    const gravity = 980;
    const wallRestitution = 0.92;
    const cardRestitution = 0.88;
    const floorFriction = 0.996;

    let lastTime = performance.now();
    const startTime = lastTime;
    let lowBounceFrames = 0;

    const triggerMicroShake = () => {
      const cvRoot = document.getElementById('cv-root');
      if (!cvRoot) return;
      cvRoot.classList.remove('pfp-impact-shake');
      // Force reflow so rapid consecutive hits re-trigger the 120ms animation
      void cvRoot.offsetWidth;
      cvRoot.classList.add('pfp-impact-shake');
      if (shakeTimerRef.current !== null) {
        window.clearTimeout(shakeTimerRef.current);
      }
      shakeTimerRef.current = window.setTimeout(() => {
        cvRoot.classList.remove('pfp-impact-shake');
      }, 120);
    };

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const elapsedSec = (now - startTime) / 1000;

      // Integrate velocity & position
      vy += gravity * dt;
      x += vx * dt;
      y += vy * dt;
      angle = (angle + angularVel * dt) % 360;

      const maxX = window.innerWidth - size;
      const maxY = window.innerHeight - size;

      // Viewport wall collisions
      if (x <= 0) {
        x = 0;
        vx = Math.abs(vx) * wallRestitution;
        angularVel = -angularVel * 0.85;
      } else if (x >= maxX) {
        x = maxX;
        vx = -Math.abs(vx) * wallRestitution;
        angularVel = -angularVel * 0.85;
      }

      if (y <= 0) {
        y = 0;
        vy = Math.abs(vy) * wallRestitution;
      } else if (y >= maxY) {
        y = maxY;
        if (Math.abs(vy) > 45 && elapsedSec < 11) {
          vy = -Math.abs(vy) * wallRestitution;
          vx *= floorFriction;
          angularVel = (vx / size) * 57.2958;
          lowBounceFrames = 0;
        } else {
          vy = 0;
          vx *= floorFriction;
          angularVel = (vx / size) * 57.2958;
          lowBounceFrames += 1;
        }
      } else {
        lowBounceFrames = 0;
      }

      // AABB collision against cached DOM targets
      for (let i = 0; i < targets.length; i += 1) {
        const target = targets[i];
        if (target.el.dataset.pfpBroken === 'true') continue;

        const r = target.rect;
        if (
          x < r.right &&
          x + size > r.left &&
          y < r.bottom &&
          y + size > r.top
        ) {
          target.el.dataset.pfpBroken = 'true';
          brokenCount += 1;
          if (target.el.id === 'transmission-terminal') {
            isTerminalBroken = true;
          }
          onDamageChangeRef.current?.({
            broken: brokenCount,
            total: totalTargets,
            terminalBroken: isTerminalBroken,
          });

          // Minimum penetration axis reflection
          const overlapLeft = x + size - r.left;
          const overlapRight = r.right - x;
          const overlapTop = y + size - r.top;
          const overlapBottom = r.bottom - y;
          const minOverlapX = Math.min(overlapLeft, overlapRight);
          const minOverlapY = Math.min(overlapTop, overlapBottom);

          if (minOverlapX < minOverlapY) {
            vx = (overlapLeft < overlapRight ? -Math.abs(vx) : Math.abs(vx)) * cardRestitution;
            x += overlapLeft < overlapRight ? -minOverlapX : minOverlapX;
          } else {
            vy = (overlapTop < overlapBottom ? -Math.abs(vy) : Math.abs(vy)) * cardRestitution;
            y += overlapTop < overlapBottom ? -minOverlapY : minOverlapY;
          }

          const dirSign = vx >= 0 ? 1 : -1;

          if (target.isSmall) {
            const dx = dirSign * (16 + Math.random() * 32);
            const rot = dirSign * (45 + Math.random() * 25);
            target.el.style.setProperty('--break-x', `${dx.toFixed(1)}px`);
            target.el.style.setProperty('--break-rot', `${rot.toFixed(1)}deg`);
            target.el.classList.add('pfp-dropped');
          } else {
            const dx = dirSign * (6 + Math.random() * 14);
            const dy = 14 + Math.random() * 28;
            const rot = dirSign * (5 + Math.random() * 11);
            target.el.style.setProperty('--break-x', `${dx.toFixed(1)}px`);
            target.el.style.setProperty('--break-y', `${dy.toFixed(1)}px`);
            target.el.style.setProperty('--break-rot', `${rot.toFixed(1)}deg`);
            target.el.classList.add('pfp-broken-card');
            triggerMicroShake();
          }
        }
      }

      if (projectileRef.current) {
        projectileRef.current.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${angle.toFixed(1)}deg)`;
      }

      // Stop loop once settled cleanly on bottom edge
      const isSettled =
        (elapsedSec >= 11 && y >= maxY - 1 && Math.abs(vy) < 5 && Math.abs(vx) < 8) ||
        (lowBounceFrames > 15 && Math.abs(vx) < 5);

      if (!isSettled) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        rafRef.current = null;
      }
    };

    rafRef.current = requestAnimationFrame(step);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      if (shakeTimerRef.current !== null) {
        window.clearTimeout(shakeTimerRef.current);
        shakeTimerRef.current = null;
      }
      restoreDomElements();
    };
  }, [origin, handleReassemble]);

  if (!origin) return null;

  return (
    <div
      id="pfp-chaos-overlay"
      className="fixed inset-0 z-[9999] pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      <img
        ref={projectileRef}
        src={pfpImg}
        alt=""
        width={origin.size}
        height={origin.size}
        style={{
          width: `${origin.size}px`,
          height: `${origin.size}px`,
          transform: `translate3d(${origin.x}px, ${origin.y}px, 0) rotate(${origin.angle}deg)`,
        }}
        className="rounded-full object-cover border-2 border-[#B34B2E] shadow-lg will-change-transform select-none"
      />
    </div>
  );
};
