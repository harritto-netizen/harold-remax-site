(function () {
  var box = document.querySelector('.share');
  if (!box) return;
  var url = box.getAttribute('data-url');
  var title = box.getAttribute('data-title');
  var status = box.querySelector('.share-status');
  var timer;

  function flash(message) {
    status.textContent = message;
    clearTimeout(timer);
    timer = setTimeout(function () { status.textContent = ''; }, 3500);
  }

  function copy(message) {
    if (!navigator.clipboard) return flash('Copy the link from your address bar to share it.');
    navigator.clipboard.writeText(url).then(
      function () { flash(message); },
      function () { flash('Could not copy automatically. Copy the link from your address bar.'); }
    );
  }

  box.querySelector('[data-share="instagram"]').addEventListener('click', function () {
    var fallback = function () { copy('Link copied. Paste it into your Instagram story, bio or message.'); };
    if (!navigator.share) return fallback();
    navigator.share({ title: title, url: url }).catch(function (err) {
      if (!err || err.name !== 'AbortError') fallback();
    });
  });

  box.querySelector('[data-share="copy"]').addEventListener('click', function () {
    copy('Link copied to your clipboard.');
  });
})();
