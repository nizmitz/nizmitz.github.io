import { render as renderDom } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { render } from './entry-server';
import { SkillIcon } from './components/SkillIcon';
import { skills } from './data';

describe('prerender', () => {
  it('renders the résumé content to static HTML', () => {
    const html = render();
    expect(html).toContain('Fattah Emir Yanuar');
    expect(html).toContain('Experience');
    expect(html).toContain('Technical Skills');
  });
});

describe('SkillIcon', () => {
  it('has an icon for every skill in data.ts', () => {
    for (const skill of skills) {
      const { container, unmount } = renderDom(<SkillIcon name={skill.icon} />);
      // lucide adds a class named after the icon; the fallback would render "lucide-code".
      expect(container.querySelector('svg')?.getAttribute('class')).not.toContain('lucide-code');
      unmount();
    }
  });

  it('falls back to the Code icon for an unknown name', () => {
    const { container } = renderDom(<SkillIcon name="NoSuchIcon" />);
    expect(container.querySelector('svg')?.getAttribute('class')).toContain('lucide-code');
  });
});
