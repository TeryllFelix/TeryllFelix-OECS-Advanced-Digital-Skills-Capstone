/* Restore saved theme before first paint. */
try { const saved=localStorage.getItem('tf-portfolio-theme'); if(saved==='dark'||saved==='light') document.documentElement.dataset.theme=saved; } catch (_) {}
