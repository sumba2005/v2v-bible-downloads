// Renders the download cards from config.js. No framework, no build step.

function formatSize(bytes) {
  const gb = bytes / 1e9;
  return gb >= 1 ? gb.toFixed(2) + " GB" : (bytes / 1e6).toFixed(0) + " MB";
}

function cardHTML(item) {
  const url = `${R2_BASE_URL}/${encodeURIComponent(item.file)}`;
  const configured = !R2_BASE_URL.includes("REPLACE-WITH-YOUR");
  return `
    <article class="card">
      <h2 lang="${item.lang}">${item.title}</h2>
      <p class="sub" lang="${item.lang}">${item.subtitle}</p>
      <div class="meta">
        <span class="pill">${formatSize(item.sizeBytes)}</span>
        <span class="pill">.zip</span>
      </div>
      <a class="btn ${configured ? "" : "disabled"}"
         href="${configured ? url : "#"}"
         ${configured ? `download="${item.file}"` : 'aria-disabled="true"'}>
        ${configured ? "⬇ Download" : "Not configured yet"}
      </a>
      <code class="fname">${item.file}</code>
    </article>`;
}

document.getElementById("cards").innerHTML = DOWNLOADS.map(cardHTML).join("");
