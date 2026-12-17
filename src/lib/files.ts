import { existsSync } from 'node:fs';
import path from 'node:path';

// Server-only checks, so a page never shows a broken image or a dead player.
export const hasImage = (slug: string) => existsSync(path.join(process.cwd(), 'public', 'img', `${slug}.jpg`));
export const hasAudio = (name: string) => existsSync(path.join(process.cwd(), 'public', 'audio', name));
