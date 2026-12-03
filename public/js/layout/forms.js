// Forms marked data-prevent-submit never reload the page (the original markup used onsubmit="return false").
document.addEventListener("submit", function (e) {
  if (e.target && e.target.hasAttribute && e.target.hasAttribute("data-prevent-submit")) e.preventDefault();
}, true);
