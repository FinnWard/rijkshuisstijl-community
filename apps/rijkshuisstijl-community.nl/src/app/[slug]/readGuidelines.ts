import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { slugifyHeading } from './slugifyHeading';

export interface GuidelinesSection {
  id: string;
  label: string;
}

export interface Guidelines {
  markdown: string;
  sections: GuidelinesSection[];
}

const contentDirectory = path.join(process.cwd(), 'src', 'content', 'componenten');

/**
 * Leest de algemene documentatie van een component uit `src/content/componenten/<slug>.md`.
 * Geeft `undefined` terug als er (nog) geen documentatie is.
 */
export const readGuidelines = async (slug: string): Promise<Guidelines | undefined> => {
  let markdown: string;

  try {
    markdown = await readFile(path.join(contentDirectory, `${slug}.md`), 'utf-8');
  } catch {
    return undefined;
  }

  markdown = markdown.replaceAll(/<!--[\s\S]*?-->/g, '').trim();

  const sections = [...markdown.matchAll(/^## (.+)$/gm)].map(([, label]) => ({
    id: slugifyHeading(label.trim()),
    label: label.trim(),
  }));

  return { markdown, sections };
};
