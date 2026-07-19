
if (!document.getElementById('tool-status-overlay')) {
    let overlay = document.createElement('div');
    overlay.id = 'tool-status-overlay';
    overlay.style.cssText = 'position:fixed; top:20px; right:20px; z-index:2147483647; background:#9b59b6; color:white; padding:8px 16px; border-radius:20px; font-weight:bold; font-family:Arial, sans-serif; display:flex; align-items:center; box-shadow: 0 4px 6px rgba(0,0,0,0.3); font-size:14px; transition: 0.3s;';
    overlay.innerHTML = `
        <div id="tool-status-dot" style="width:10px; height:10px; background:white; border-radius:50%; margin-right:10px; animation: blink 1s infinite;"></div>
        <div style="background: rgba(255,255,255,0.2); padding: 2px 8px; border-radius: 12px; margin-right: 8px;">ROBLOX TOOL</div>
        <div id="tool-status-text">ĐANG KHỞI ĐỘNG...</div>
        <style>@keyframes blink { 0% {opacity:1;} 50% {opacity:0.4;} 100% {opacity:1;} }</style>
    `;
    document.body.appendChild(overlay);
}
