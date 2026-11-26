(function () {
  var form = document.getElementById('lead-form');
  var result = document.getElementById('result');
  if (!form) return;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    result.hidden = false;
    result.textContent = 'В образце заявка не отправляется. На настоящем сайте она придёт вам в Telegram.';
    result.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  });
})();
