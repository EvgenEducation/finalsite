(function () {
  var carouselEl = document.getElementById('eventsCarousel');
  if (!carouselEl) return;

  var prevBtn = document.querySelector('.slider-nav__btn--prev');
  var nextBtn = document.querySelector('.slider-nav__btn--next');
  var counter = document.querySelector('.slider-nav__count b');
  var totalEl = document.querySelector('.slider-nav__count span');
  var total = carouselEl.querySelectorAll('.carousel-item').length;

  totalEl.textContent = 'з ' + total;

  function updateNav(index) {
    var atStart = index === 0;
    var atEnd = index === total - 1;
    counter.textContent = index + 1;
    prevBtn.disabled = atStart;
    prevBtn.classList.toggle('is-disabled', atStart);
    nextBtn.disabled = atEnd;
    nextBtn.classList.toggle('is-disabled', atEnd);
  }

  carouselEl.addEventListener('slid.bs.carousel', function (e) { updateNav(e.to); });
  updateNav(0);
})();