import { useState } from 'react';
import { Button } from './Button';

export function CodeBlock({ code = '', language = 'jsx', title = 'SNIPPET' }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="ef-code-block">
      <div className="ef-code-header">
        <span>
          {title} // {language.toUpperCase()}
        </span>
        <Button variant={copied ? 'accent' : 'secondary'} size="sm" onClick={handleCopy}>
          {copied ? 'Copied!' : 'Copy'}
        </Button>
      </div>
      <pre className="ef-code-pre">
        <code>{code}</code>
      </pre>
    </div>
  );
}
