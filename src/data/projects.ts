import { basename } from 'node:path';
import * as loom from './projects/loom.md';
import * as yara from './projects/yara.md';
import * as crimsonTrader from './projects/crimson-trader.md';
import * as gitGif from './projects/git-gif.md';

export const projects = [loom, yara, crimsonTrader, gitGif].map(
  ({ Content, frontmatter, file }) => ({
    slug: basename(file, '.md'),
    Content,
    frontmatter,
  }),
);
