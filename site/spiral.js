'use strict';
function wireSpiral(root){
 const get=id=>root.getElementById(id);
 const disk=get('disk'), result=get('inkResult'), reveal=get('reveal');
 const puzzle=get('exception'), stage=get('inkStage');
 let visible=false,step=0;
 function frame(){
  stage.scrollIntoView({block:'center',behavior:'instant'});
 }
 function draw(){
  const n=Number(get('dotCount').value), offset=Number(get('offset').value);
  const t={'golden':(3-Math.sqrt(5))/2,'55/144':55/144,'89/233':89/233}[get('turn').value];
  const dots=[];
  let distance=Infinity, a=0, b=0;
  for(let i=0;i<n;i++){
   const angle=2*Math.PI*i*t, r=Math.sqrt((i+offset)/n);
   const x=r*Math.cos(angle), y=-r*Math.sin(angle);
   for(let j=0;j<i;j++){
    const d=Math.hypot(x-dots[j].x,y-dots[j].y);
    if(d<distance){distance=d;a=j;b=i}
   }
   dots.push({x,y});
  }
  let image='<circle r="100" fill="none" stroke="#8bc5b8" stroke-width=".5"/>';
  dots.forEach(({x,y},i)=>{
   const hit=visible&&(i===a||i===b);
   image+='<circle cx="'+100*x+'" cy="'+100*y+'" r="'+(hit?2.4:n>233?1.6:2.25)+'" fill="'+(hit?'#ffd07c':'#a6dfce')+'"/>';
  });
  if(visible){
   for(const p of [dots[a],dots[b]]){
    image+='<circle cx="'+100*p.x+'" cy="'+100*p.y+'" r="'+50*distance+'" fill="none" stroke="#ffb65c" stroke-width="1.2"/>';
   }
  }
  disk.innerHTML=image;
  let note=visible?'Drops '+(a+1)+' and '+(b+1)+' meet first. Their centers are '+distance.toFixed(8)+' disk radii apart.':'Where would you look first? Pick a spot in your mind, then reveal the pair.';
  if(step===1)note='180 dots. Drops 1 and 4 meet first near the middle. Now try 512.';
  if(step===2)note='512 dots. Drops 457 and 512 meet first near the rim. At 180 dots it was 1 and 4 near the middle.';
  puzzle.textContent=step===1?'Now show 512 dots':step===2?'Start again at 180 dots':'Try the 512-dot puzzle';
  disk.setAttribute('aria-label',n+' dots. '+note);
  result.textContent=note;
  reveal.textContent=visible?'Hide closest pair':'Reveal closest pair';
  reveal.setAttribute('aria-pressed',String(visible));
 }
 for(const id of ['turn','offset','dotCount'])get(id).onchange=()=>{step=0;draw()};
 reveal.onclick=()=>{step=0;visible=!visible;draw();frame()};
 get('exception').onclick=()=>{
  step=step===1?2:1;
  get('turn').value='55/144';get('offset').value='1';
  get('dotCount').value=step===1?'180':'512';
  visible=true;draw();frame();
 };
 draw();get('inkTool').hidden=false;
}
if(document.getElementById('inkTool'))wireSpiral(document);
