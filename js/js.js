document.addEventListener('DOMContentLoaded', function () {
  const track = document.querySelector('.carousel-track');
  const slides = Array.from(track.children);
  const prev = document.querySelector('.carousel-btn.prev');
  const next = document.querySelector('.carousel-btn.next');
  const viewport = document.querySelector('.carousel-viewport');
  let index = 0;

  function getSlideWidth() {
    const slide = slides[0];
    const style = window.getComputedStyle(slide);
    const width = slide.getBoundingClientRect().width;
    const marginRight = parseFloat(style.marginRight) || 0;
    return width + marginRight;
  }

  function update() {
    const slideW = getSlideWidth();
    track.style.transform = `translateX(-${index * slideW}px)`;
    prev.disabled = index <= 0;
    next.disabled = index >= slides.length - 3;
  }

  prev.addEventListener('click', function () {
    if (index > 0) index -= 1;
    update();
  });

  next.addEventListener('click', function () {
    if (index < slides.length - 3) index += 1;
    update();
  });

  window.addEventListener('resize', update);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') prev.click();
    if (e.key === 'ArrowRight') next.click();
  });

  update();
});
