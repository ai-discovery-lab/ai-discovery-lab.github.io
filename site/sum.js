'use strict';
const node=id=>document.getElementById(id);
const cells=Array.from(document.querySelectorAll('.shares span'));
let split=false;
function show(n){
  const k=Math.max(0,Math.min(6,Number(n)));
  node('step').value=k;
  node('step').setAttribute('aria-valuetext',k?('Group '+cells[k-1].firstChild.textContent+', value '+cells[k-1].lastChild.textContent+', step '+k+' of 6'):'Start, no groups counted');
  let sum=0;
  cells.forEach((cell,i)=>{
    cell.classList.toggle('counted',i<k);
    if(i<k)sum+=Number(cell.lastChild.textContent);
  });
  node('progress').textContent=k+' of 6';
  node('balance').textContent=split?(57-sum)+' left to allocate':sum+' counted';
  node('add').setAttribute('aria-pressed',String(!split));
  node('split').setAttribute('aria-pressed',String(split));
  node('back').disabled=k===0;
  node('next').disabled=k===6;
}
node('step').oninput=e=>show(e.target.value);
node('add').onclick=()=>{split=false;show(node('step').value)};
node('split').onclick=()=>{split=true;show(node('step').value)};
node('back').onclick=()=>show(Number(node('step').value)-1);
node('next').onclick=()=>show(Number(node('step').value)+1);
show(0);
node('controls').hidden=false;
