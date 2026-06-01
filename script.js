(() => {
  const actionBtn = document.getElementById('actionBtn');
  const counterEl = document.getElementById('counter');
  const statusText = document.getElementById('statusText');
  const modeToggle = document.getElementById('modeToggle');
  const modeText = document.getElementById('modeText');

  let clicks = 0;

  function setMode(isFocusMode) {
    modeText.textContent = `Current mode: ${isFocusMode ? 'Focus Mode' : 'Normal'}`;
    document.body.style.filter = isFocusMode ? 'grayscale(15%) saturate(1.2)' : 'none';
  }

  actionBtn.addEventListener('click', () => {
    clicks += 1;
    counterEl.textContent = `Clicks: ${clicks}`;

    const focusMode = modeToggle.checked;
    statusText.textContent = focusMode
      ? `Focus Mode is ON — thanks for clicking (${clicks}).`
      : `Button clicked! You have ${clicks} total click(s).`;
  });

  modeToggle.addEventListener('change', () => {
    setMode(modeToggle.checked);
    statusText.textContent = modeToggle.checked
      ? 'Focus Mode enabled. Try clicking the button!'
      : 'Focus Mode disabled. Press the button to continue.';
  });

  // Initialize UI state
  setMode(false);
})();

