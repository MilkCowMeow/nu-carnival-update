(() => {
  const grid=document.querySelector("#panels");
  if (!grid) return;
  const buttons=document.querySelectorAll(".wu-tabs button");
  for (const b of buttons) b.addEventListener("click",()=>{
    const mode=b.dataset.view;
    for(const other of buttons)other.setAttribute("aria-pressed",String(b===other));
    for (const panel of grid.querySelectorAll(".wu-photo")) {
      const img=panel.querySelector("img"), name=panel.dataset.name;
      img.src=panel.dataset[mode];
      img.alt=name+"（"+b.textContent+"）";
      panel.querySelector("em").textContent=b.textContent;
      panel.setAttribute("aria-label","放大查看"+img.alt);
    }
  });
})();
