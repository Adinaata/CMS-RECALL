import { Fragment } from 'react';
import { CodeBlock } from './CodeBlock';

function renderInline(text) {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={idx}
          style={{
            backgroundColor: 'var(--ef-bg-muted)',
            padding: '0.1rem 0.35rem',
            borderRadius: '2px',
            fontSize: '0.86em',
            border: '1px solid var(--ef-border-subtle)',
          }}
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>;
    }
    return <Fragment key={idx}>{part}</Fragment>;
  });
}

function slugHeading(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

export function extractHeadings(markdown = '') {
  return markdown
    .split('\n')
    .filter((line) => /^##\s+/.test(line))
    .map((line) => {
      const text = line.replace(/^##\s+/, '').trim();
      return { id: slugHeading(text), text };
    });
}

function parseBlocks(markdown = '') {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const blocks = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Fenced code block
    if (line.trim().startsWith('```')) {
      const lang = line.trim().slice(3).trim() || 'jsx';
      const codeLines = [];
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i += 1;
      }
      i += 1;
      blocks.push({ type: 'code', lang, code: codeLines.join('\n') });
      continue;
    }

    // Callout blockquote (> [!TYPE] optional title)
    if (line.trim().startsWith('>')) {
      const quoteLines = [];
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        quoteLines.push(lines[i].trim().replace(/^>\s?/, ''));
        i += 1;
      }
      const first = quoteLines[0] || '';
      const match = first.match(/^\[!(LEARN|PITFALL|NOTE|DEEPDIVE|RECAP)\]\s*(.*)$/i);
      if (match) {
        blocks.push({
          type: 'callout',
          variant: match[1].toUpperCase(),
          title: match[2]?.trim() || '',
          lines: quoteLines.slice(1),
        });
      } else {
        blocks.push({ type: 'quote', lines: quoteLines });
      }
      continue;
    }

    // Headings
    if (/^##\s+/.test(line)) {
      const text = line.replace(/^##\s+/, '').trim();
      blocks.push({ type: 'h2', text, id: slugHeading(text) });
      i += 1;
      continue;
    }
    if (/^###\s+/.test(line)) {
      const text = line.replace(/^###\s+/, '').trim();
      blocks.push({ type: 'h3', text });
      i += 1;
      continue;
    }

    // Bullet list
    if (/^-\s+/.test(line.trim())) {
      const items = [];
      while (i < lines.length && /^-\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^-\s+/, ''));
        i += 1;
      }
      blocks.push({ type: 'ul', items });
      continue;
    }

    // Numbered list
    if (/^\d+\.\s+/.test(line.trim())) {
      const items = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ''));
        i += 1;
      }
      blocks.push({ type: 'ol', items });
      continue;
    }

    // Blank line
    if (!line.trim()) {
      i += 1;
      continue;
    }

    // Paragraph
    const para = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].trim().startsWith('```') &&
      !lines[i].trim().startsWith('>') &&
      !/^#{2,3}\s+/.test(lines[i]) &&
      !/^-\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim())
    ) {
      para.push(lines[i].trim());
      i += 1;
    }
    blocks.push({ type: 'p', text: para.join(' ') });
  }

  return blocks;
}

const CALLOUT_LABELS = {
  LEARN: 'YANG AKAN ANDA INGAT',
  PITFALL: 'PITFALL // JEBAKAN UMUM',
  NOTE: 'NOTE // CATATAN',
  RECAP: 'RECAP // RANGKUMAN INTI',
};

function renderCalloutLines(lines) {
  const ulItems = [];
  const other = [];
  for (const l of lines) {
    if (/^-\s+/.test(l)) {
      ulItems.push(l.replace(/^-\s+/, ''));
    } else if (l.trim()) {
      other.push(l);
    }
  }
  return (
    <>
      {other.map((p, idx) => (
        <p key={idx} style={{ marginBottom: ulItems.length || idx < other.length - 1 ? '0.45rem' : 0 }}>
          {renderInline(p)}
        </p>
      ))}
      {ulItems.length > 0 && (
        <ul style={{ paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
          {ulItems.map((item, idx) => (
            <li key={idx}>{renderInline(item)}</li>
          ))}
        </ul>
      )}
    </>
  );
}

export function ConceptGuideRenderer({ markdown = '' }) {
  const blocks = parseBlocks(markdown);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {blocks.map((block, idx) => {
        if (block.type === 'h2') {
          return (
            <h2
              key={idx}
              id={block.id}
              style={{
                fontFamily: 'var(--ef-font-display)',
                fontSize: '1.28rem',
                fontWeight: 700,
                marginTop: '0.75rem',
                paddingBottom: '0.35rem',
                borderBottom: '1px solid var(--ef-border-subtle)',
              }}
            >
              {block.text}
            </h2>
          );
        }

        if (block.type === 'h3') {
          return (
            <h3
              key={idx}
              style={{
                fontFamily: 'var(--ef-font-display)',
                fontSize: '1.05rem',
                fontWeight: 700,
                marginTop: '0.25rem',
              }}
            >
              {block.text}
            </h3>
          );
        }

        if (block.type === 'p') {
          return (
            <p key={idx} style={{ fontSize: '0.95rem', lineHeight: 1.65 }}>
              {renderInline(block.text)}
            </p>
          );
        }

        if (block.type === 'ul') {
          return (
            <ul
              key={idx}
              style={{ paddingLeft: '1.35rem', display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.94rem' }}
            >
              {block.items.map((item, i) => (
                <li key={i}>{renderInline(item)}</li>
              ))}
            </ul>
          );
        }

        if (block.type === 'ol') {
          return (
            <ol
              key={idx}
              style={{ paddingLeft: '1.35rem', display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.94rem' }}
            >
              {block.items.map((item, i) => (
                <li key={i}>{renderInline(item)}</li>
              ))}
            </ol>
          );
        }

        if (block.type === 'code') {
          return <CodeBlock key={idx} code={block.code} language={block.lang} title="EXAMPLE" />;
        }

        if (block.type === 'callout') {
          if (block.variant === 'DEEPDIVE') {
            return (
              <details
                key={idx}
                style={{
                  border: '1px solid var(--ef-border-light)',
                  backgroundColor: 'var(--ef-bg-surface)',
                  padding: '0.85rem 1rem',
                  borderRadius: 'var(--ef-radius-sm)',
                }}
              >
                <summary
                  style={{
                    cursor: 'pointer',
                    fontFamily: 'var(--ef-font-mono)',
                    fontSize: '0.82rem',
                    fontWeight: 700,
                  }}
                >
                  [ DEEP DIVE ] {block.title || 'Lihat Detail Tambahan'}
                </summary>
                <div style={{ marginTop: '0.65rem', fontSize: '0.92rem' }}>
                  {renderCalloutLines(block.lines)}
                </div>
              </details>
            );
          }

          const isPitfall = block.variant === 'PITFALL';
          const isLearn = block.variant === 'LEARN';
          const isRecap = block.variant === 'RECAP';

          return (
            <div
              key={idx}
              style={{
                padding: '1rem 1.15rem',
                border: '1px solid var(--ef-border-light)',
                borderLeft: isPitfall
                  ? '4px solid var(--ef-accent-yellow)'
                  : isRecap
                    ? '4px solid var(--ef-ink-black)'
                    : '4px solid var(--ef-ink-dark-btn)',
                backgroundColor: isPitfall
                  ? '#fffef0'
                  : isLearn || isRecap
                    ? 'var(--ef-bg-surface)'
                    : 'var(--ef-bg-white)',
                borderRadius: 'var(--ef-radius-sm)',
                fontSize: '0.93rem',
              }}
            >
              <p
                className="ef-telemetry-tag"
                style={{
                  marginBottom: '0.45rem',
                  color: isPitfall ? 'var(--ef-ink-black)' : 'var(--ef-text-muted)',
                  fontWeight: 700,
                }}
              >
                [ {block.title || CALLOUT_LABELS[block.variant] || block.variant} ]
              </p>
              {renderCalloutLines(block.lines)}
            </div>
          );
        }

        return null;
      })}
    </div>
  );
}
