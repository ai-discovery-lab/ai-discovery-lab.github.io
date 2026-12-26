'use strict';
(()=>{
  const box=document.querySelector('.swaplab');
  const pair=box.querySelector('select'), swap=box.querySelector('[aria-pressed]');
  const trees=Array.from(box.querySelectorAll('[data-answer]'));
  let flipped=false;
  function draw(show=false){
    const index=pair.selectedIndex*2+Number(flipped);
    trees.forEach((tree,i)=>{tree.hidden=i!==index;});
    swap.setAttribute('aria-pressed',String(flipped));
    box.classList.toggle('reveal',show);
    const sides=flipped?'x with S, T with G':'x with T, S with G';
    box.querySelector('[role=status]').textContent='Pair '+pair.value+'. '+sides+'. Rank 5. '+
      (show?trees[index].dataset.answer:'Predict the count, then choose “Show critical leaves”.');
  }
  pair.addEventListener('change',()=>{flipped=false;draw();});
  swap.addEventListener('click',()=>{flipped=!flipped;draw();});
  box.querySelector('[data-test]').addEventListener('click',()=>draw(true));
  box.querySelector('[data-reset]').addEventListener('click',()=>{pair.selectedIndex=0;flipped=false;draw();});
  pair.selectedIndex=0;
  draw();
  box.hidden=false;
})();