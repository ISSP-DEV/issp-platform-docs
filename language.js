const languageLinks = document.querySelectorAll(".language-options a");
function carrySection() {
  const fragment = window.location.hash;
  const valid = fragment && document.getElementById(fragment.slice(1));
  for (const link of languageLinks) {
    const target = new URL(link.href);
    target.hash = valid ? fragment : "";
    link.href = target.href;
  }
}
carrySection();
window.addEventListener("hashchange", carrySection);
