import type { SimulationEvent } from '../engine/types';
import type { FanInstance, MagnetInstance } from '../engine/world';

interface Particle {
  kind: 'air' | 'spark' | 'confetti' | 'ring';
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  angle: number;
  spin: number;
}

const CONFETTI_COLORS = ['#10B981', '#F59E0B', '#3B82F6', '#EF4444', '#8B5CF6'];

export class ParticleSystem {
  private particles: Particle[] = [];
  private seed = 4242;
  private spawnAccum = 0;

  private nextRand(): number {
    this.seed = (this.seed * 1664525 + 1013904223) >>> 0;
    return this.seed / 0xffffffff;
  }

  public clear(): void {
    this.particles = [];
    this.spawnAccum = 0;
  }

  public emitFromEvents(events: SimulationEvent[]): void {
    for (const ev of events) {
      if (ev.type === 'spring') {
        for (let i = 0; i < 10; i++) {
          const ang = -Math.PI + this.nextRand() * Math.PI * 2;
          const spd = 60 + this.nextRand() * 140;
          this.particles.push({
            kind: 'spark',
            x: ev.x,
            y: ev.y,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd,
            life: 0,
            maxLife: 0.45,
            size: 3.5,
            color: '#FB923C',
            angle: 0,
            spin: 0,
          });
        }
      } else if (ev.type === 'bell') {
        this.particles.push({
          kind: 'ring',
          x: ev.x,
          y: ev.y,
          vx: 0,
          vy: 0,
          life: 0,
          maxLife: 0.7,
          size: 32,
          color: '#F59E0B',
          angle: 0,
          spin: 0,
        });
      } else if (ev.type === 'glass_crack') {
        for (let i = 0; i < 6; i++) {
          const ang = -Math.PI + this.nextRand() * Math.PI * 2;
          const spd = 40 + this.nextRand() * 90;
          this.particles.push({
            kind: 'spark',
            x: ev.x,
            y: ev.y,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd,
            life: 0,
            maxLife: 0.35,
            size: 2.5,
            color: '#BAE6FD',
            angle: 0,
            spin: 0,
          });
        }
      } else if (ev.type === 'glass_break') {
        for (let i = 0; i < 18; i++) {
          const ang = -Math.PI + this.nextRand() * Math.PI * 2;
          const spd = 70 + this.nextRand() * 190;
          this.particles.push({
            kind: 'confetti',
            x: ev.x + (this.nextRand() - 0.5) * 140,
            y: ev.y + (this.nextRand() - 0.5) * 10,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd - 40,
            life: 0,
            maxLife: 0.65 + this.nextRand() * 0.35,
            size: 4 + this.nextRand() * 4,
            color: i % 3 === 0 ? '#FFFFFF' : i % 3 === 1 ? '#7DD3FC' : '#BAE6FD',
            angle: this.nextRand() * Math.PI * 2,
            spin: (this.nextRand() - 0.5) * 14,
          });
        }
      } else if (ev.type === 'goal_won') {
        for (let i = 0; i < 36; i++) {
          const ang = -Math.PI * 0.9 + this.nextRand() * Math.PI * 0.8;
          const spd = 110 + this.nextRand() * 240;
          this.particles.push({
            kind: 'confetti',
            x: ev.x,
            y: ev.y,
            vx: Math.cos(ang) * spd,
            vy: Math.sin(ang) * spd - 60,
            life: 0,
            maxLife: 1.5 + this.nextRand() * 0.6,
            size: 6 + this.nextRand() * 4,
            color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
            angle: this.nextRand() * Math.PI * 2,
            spin: (this.nextRand() - 0.5) * 9,
          });
        }
      }
    }
  }

  public update(
    dtSec: number,
    isRunning: boolean,
    fans: FanInstance[],
    magnets: MagnetInstance[],
  ): void {
    const safeDt = Math.min(0.05, Math.max(0, dtSec));

    if (isRunning) {
      this.spawnAccum += safeDt;
      if (this.spawnAccum >= 0.06) {
        this.spawnAccum = 0;
        for (const fan of fans) {
          const cos = Math.cos(fan.angle);
          const sin = Math.sin(fan.angle);
          const lateral = (this.nextRand() - 0.5) * 66;
          this.particles.push({
            kind: 'air',
            x: fan.x + cos * 36 - sin * lateral,
            y: fan.y + sin * 36 + cos * lateral,
            vx: cos * (290 + this.nextRand() * 110),
            vy: sin * (290 + this.nextRand() * 110),
            life: 0,
            maxLife: 0.72,
            size: 16 + this.nextRand() * 14,
            color: '#38BDF8',
            angle: fan.angle,
            spin: 0,
          });
        }

        for (const magnet of magnets) {
          if (this.nextRand() < 0.45) {
            const ang = this.nextRand() * Math.PI * 2;
            const dist = 48 + this.nextRand() * 34;
            this.particles.push({
              kind: 'spark',
              x: magnet.x + Math.cos(ang) * dist,
              y: magnet.y + Math.sin(ang) * dist,
              vx: -Math.cos(ang) * 40,
              vy: -Math.sin(ang) * 40,
              life: 0,
              maxLife: 0.55,
              size: 2.8,
              color: '#F43F5E',
              angle: 0,
              spin: 0,
            });
          }
        }
      }
    }

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life += safeDt;
      if (p.life >= p.maxLife) {
        this.particles.splice(i, 1);
        continue;
      }
      p.x += p.vx * safeDt;
      p.y += p.vy * safeDt;
      p.angle += p.spin * safeDt;
      if (p.kind === 'confetti') {
        p.vy += 280 * safeDt;
        p.vx *= 0.985;
      }
    }
  }

  public draw(ctx: CanvasRenderingContext2D): void {
    for (const p of this.particles) {
      const progress = p.life / p.maxLife;
      const alpha = 1 - progress;

      ctx.save();
      ctx.globalAlpha = alpha * 0.85;

      if (p.kind === 'air') {
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 2.4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-p.size * 0.5, 0);
        ctx.lineTo(p.size * 0.5, 0);
        ctx.stroke();
      } else if (p.kind === 'ring') {
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 3 * (1 - progress);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size + progress * 68, 0, Math.PI * 2);
        ctx.stroke();
      } else if (p.kind === 'confetti') {
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size * 0.3, p.size, p.size * 0.6);
      } else {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }
  }
}
