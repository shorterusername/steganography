/**
 * lsb-shared.js — utilities shared by lsb_encoder.html and lsb_viewer.html
 */

/**
 * Wire up drag-and-drop + file-input for a drop zone.
 *
 * @param {HTMLElement} dropEl   - the .dropzone container
 * @param {HTMLInputElement} fileInput - the hidden <input type="file">
 * @param {HTMLImageElement} imgEl    - <img> to preview the loaded file
 * @param {HTMLElement} wrapEl        - .img-wrap to reveal after load
 * @param {HTMLElement} metaEl        - element to show filename / dimensions
 * @param {function} onLoad           - callback(imgEl) once image is ready
 */
function setupDrop(dropEl, fileInput, imgEl, wrapEl, metaEl, onLoad) {
  dropEl.addEventListener('dragover', e => { e.preventDefault(); dropEl.classList.add('drag-over'); });
  dropEl.addEventListener('dragleave', () => dropEl.classList.remove('drag-over'));
  dropEl.addEventListener('drop', e => {
    e.preventDefault();
    dropEl.classList.remove('drag-over');
    const file = e.dataTransfer.files[0];
    if (file) loadImg(file);
  });
  fileInput.addEventListener('change', () => {
    if (fileInput.files[0]) loadImg(fileInput.files[0]);
  });

  function loadImg(file) {
    const url = URL.createObjectURL(file);
    imgEl.src = url;
    imgEl.onload = () => {
      metaEl.textContent = `${file.name} · ${imgEl.naturalWidth}×${imgEl.naturalHeight}px · ${(file.size / 1024).toFixed(1)} KB`;
      dropEl.style.display = 'none';
      wrapEl.classList.add('visible');
      onLoad(imgEl, file);
    };
  }
}

/**
 * Set the status bar text and CSS modifier class.
 *
 * @param {HTMLElement} statusEl - the .status element
 * @param {string} msg           - text to display
 * @param {string} cls           - '' | 'running' | 'done' | 'error'
 */
function setStatus(statusEl, msg, cls) {
  statusEl.textContent = msg;
  statusEl.className = 'status ' + cls;
}

/**
 * Trigger a PNG download from a <canvas>.
 *
 * @param {HTMLCanvasElement} canvas
 * @param {string} filename
 */
function saveCanvas(canvas, filename) {
  const link = document.createElement('a');
  link.download = filename;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

/**
 * Read pixel data from an HTMLImageElement into an offscreen canvas.
 * Returns { data: ImageData, w, h }.
 *
 * @param {HTMLImageElement} img
 * @returns {{ data: ImageData, w: number, h: number }}
 */
function getPixels(img) {
  const c = document.createElement('canvas');
  c.width = img.naturalWidth;
  c.height = img.naturalHeight;
  const ctx = c.getContext('2d');
  ctx.drawImage(img, 0, 0);
  return { data: ctx.getImageData(0, 0, c.width, c.height), w: c.width, h: c.height };
}
