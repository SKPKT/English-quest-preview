(() => {
  'use strict';
  const select = document.getElementById('previewProfile');
  const game = window.EnglishQuestBridge;
  select.value = game.snapshot().studentId || 'DEMO-01';
  select.addEventListener('change', () => {
    game.loginStudent(select.value);
    window.location.reload();
  });
})();
