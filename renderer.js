window.addEventListener('DOMContentLoaded', () => {
  let count = 0;
  const countDisplay = document.getElementById('count');
  const incrementBtn = document.getElementById('increment');

  incrementBtn.addEventListener('click', () => {
    count++;
    countDisplay.textContent = count;
  });
});
