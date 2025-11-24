(function() {
  const copyBtn = document.getElementById('copyBtn');
  const downloadBtn = document.getElementById('downloadBtn');
  const translation = document.getElementById('translation');
  const year = document.getElementById('year');

  if (year) year.textContent = String(new Date().getFullYear());

  function extractTextFromElement(el) {
    // Extract readable text content while preserving bullet structure
    const parts = [];
    el.querySelectorAll('h1, h2, h3, p, li').forEach((node) => {
      if (node.tagName === 'LI') {
        parts.push('? ' + node.textContent.trim());
      } else {
        parts.push(node.textContent.trim());
      }
    });
    return parts.join('\n');
  }

  async function copyToClipboard(text) {
    try {
      await navigator.clipboard.writeText(text);
      notify('Texte copi? dans le presse-papiers');
    } catch (err) {
      // Fallback
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      try { document.execCommand('copy'); notify('Texte copi?'); } catch (_) {}
      document.body.removeChild(ta);
    }
  }

  function notify(message) {
    const toast = document.createElement('div');
    toast.textContent = message;
    toast.setAttribute('role', 'status');
    toast.style.position = 'fixed';
    toast.style.right = '16px';
    toast.style.bottom = '16px';
    toast.style.background = '#111827';
    toast.style.color = '#fff';
    toast.style.padding = '10px 12px';
    toast.style.borderRadius = '10px';
    toast.style.boxShadow = '0 4px 16px rgba(0,0,0,0.18)';
    toast.style.zIndex = '999';
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 1800);
  }

  function downloadText(filename, text) {
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      const text = extractTextFromElement(translation);
      copyToClipboard(text);
    });
  }

  if (downloadBtn) {
    downloadBtn.addEventListener('click', () => {
      const text = extractTextFromElement(translation);
      const dateStr = new Date().toISOString().slice(0,10);
      downloadText(`traduction-patience-${dateStr}.txt`, text);
    });
  }
})();
