import Phaser from 'phaser';
import type {Terrain} from './core/types';

const SIZE = 64;

/** Separate silhouettes keep the three materials legible even without colour. */
export function createHydrologyTextures(scene: Phaser.Scene): void {
  for (const material of ['acid', 'water', 'water-surface', 'quicksand']) {
    const texture = scene.textures.createCanvas('mine-' + material, SIZE, SIZE);
    if (!texture) continue;
    const ctx = texture.getContext();
    const gradient = ctx.createLinearGradient(0, 0, 0, SIZE);
    const sand = material === 'quicksand';
    const acid = material === 'acid';
    gradient.addColorStop(0, sand ? '#c59b5e' : acid ? '#829d35' : '#2c7184');
    gradient.addColorStop(1, sand ? '#795431' : acid ? '#35491d' : '#193d57');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, SIZE, SIZE);
    if (acid) {
      for (const [x, y, radius] of [[6, 12, 4], [28, 33, 6], [52, 16, 7], [47, 54, 3], [12, 54, 2]]) {
        ctx.fillStyle = '#526824';
        ctx.beginPath();
        ctx.ellipse(x, y, radius, radius * 0.8, 0, 0, 2 * Math.PI);
        ctx.fill();
        ctx.strokeStyle = '#d1e485';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = '#f1f5ad';
        ctx.fillRect(x - radius / 2, y - radius / 2, 2, 2);
      }
    } else {
      for (let band = 0; band < (sand ? 8 : 3); band++) {
        const y = sand ? 5 + band * 8 : 12 + band * 19;
        ctx.strokeStyle = sand ? (band % 2 ? '#ad824e' : '#e1bb7e') : '#5596a9';
        ctx.lineWidth = sand ? 2 : 1.5;
        ctx.beginPath();
        ctx.moveTo(-2, y);
        ctx.bezierCurveTo(16, sand ? y + 13 : y - 5, 37, y - 8, 66, y);
        ctx.stroke();
      }
      if (sand) {
        ctx.fillStyle = '#795738';
        for (let i = 0; i < 80; i++) ctx.fillRect((i * 43) % SIZE, (i * 29 + Math.floor(i / 4)) % SIZE, 1.5, 1.5);
      } else if (material === 'water-surface') {
        ctx.strokeStyle = '#b7eee9';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(0, 3);
        ctx.bezierCurveTo(16, 0, 48, 6, SIZE, 3);
        ctx.stroke();
      }
    }
    texture.refresh();
  }
}

export function liquidOrSandTexture(terrain: Terrain, above?: Terrain): string | undefined {
  if (terrain === 'water') return above === 'water' ? 'mine-water' : 'mine-water-surface';
  if (terrain === 'acid' || terrain === 'quicksand') return 'mine-' + terrain;
}
