'use strict';
function wireHeadwaters(root){
 const byId=id=>root.getElementById(id);
 const box=byId('riverTool');
 if(!box || box.dataset.active) return;
 box.dataset.active='yes';
 const letters=Array.from('ABCDEFGHIJKLM');
 const big=[[['A','B'],['C','D']],[['E','F'],['G','H']]];
 const maps=[[[big,['I','J']],[['K','L'],'M']],[[big,'M'],[['I','J'],['K','L']]]];
 const buttons=[];
 function draw(tree,missing,svg,reveal){
   let column=0;
   const paths=[],nodes=[];
   function visit(t,d){
     const y=240-44*d;
     if(typeof t==='string'){
       const x=15+30*column++;
       const erased=t===missing;
       const mark=reveal.includes(t);
       nodes.push('<circle cx="'+x+'" cy="'+y+'" r="14" fill="'+(mark?'#ffc875':erased?'#14404b':'#fff8df')+'" stroke="'+(erased?'#ffc875':'none')+'"/>');
       nodes.push(label(x,y,t,erased?'#ffc875':'#102e35'));
       if(erased) nodes.push('<path d="M'+(x-13)+' '+(y+13)+'l26 -26" stroke="#ffc875" stroke-width="3"/>');
       return {x,y,n:erased?0:1,hit:erased};
     }
     const a=visit(t[0],d+1), b=visit(t[1],d+1);
     const x=(a.x+b.x)/2,hit=a.hit||b.hit;
     const n=Math.max(a.n,b.n)+Number(a.n===b.n);
     for(const z of [a,b]){
       const paint=z.hit?'#ffc875':'#8ddad0';
       paths.push('<path d="M'+z.x+' '+z.y+' Q'+z.x+' '+(y-18)+' '+x+' '+y+'" fill="none" stroke="'+paint+'" stroke-width="'+(z.hit?5:3)+'" '+(z.n?'':'stroke-dasharray="4 5"')+'/>');
     }
     if(a.n && b.n){
       nodes.push('<circle cx="'+x+'" cy="'+y+'" r="'+(d===0?18:14)+'" fill="'+(hit?'#ffc875':'#8ddad0')+'"/>');
       nodes.push(label(x,y,n,'#102e35'));
     }
     return {x,y,n,hit};
   }
   function label(x,y,t,fill){return '<text text-anchor="middle" x="'+x+'" y="'+(y+6)+'" fill="'+fill+'">'+t+'</text>';}
   const result=visit(tree,0);
   if(svg)svg.innerHTML=paths.join('')+nodes.join('');
   return result.n;
 }
 function update(missing='',all=false){
   buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===missing)));
   const hits=maps.map(t=>all?letters.filter(k=>draw(t,k,null,[])<4):[]);
   const scores=maps.map((t,i)=>draw(t,missing,byId(i?'riverTwo':'riverOne'),hits[i]));
   const message=all?'First map: '+hits[0].length+' critical sources ('+hits[0].join(', ')+'), marked in gold. Second map: '+hits[1].length+'. Each test began with both maps intact.':
     missing?'Without '+missing+', the first map finishes at '+scores[0]+' and the second at '+scores[1]+'. Gold follows the route from the missing stream.':
     'Both maps finish at 4. Choose a letter above to remove that stream from both maps.';
   byId('riverScore').textContent=message;
 }
 for(const k of letters){
   const b=box.ownerDocument.createElement('button');
   b.type='button';b.textContent=k;b.setAttribute('aria-label','Remove stream '+k);
   b.addEventListener('click',()=>update(k));
   buttons.push(b);box.querySelector('.sources').appendChild(b);
 }
 byId('riverReset').addEventListener('click',()=>update());
 byId('riverAll').addEventListener('click',()=>update('',true));
 update();
 box.hidden=false;
}
if(typeof document!=='undefined' && document.getElementById('riverTool'))wireHeadwaters(document);
