
(() => {
  const album = document.querySelector('.archive');
  const early = album.querySelector('#early'), late = album.querySelector('#late');
  function update(){
    const x = Number(early.value), y = Number(late.value);
    const gaps = [x+1,22-x,y-16,38-y];
    const worst = Math.max(...gaps);
    album.querySelectorAll('.gap').forEach((el,i) => {
      el.querySelector('.wait').textContent = gaps[i];
      const extra = Math.max(0,gaps[i]-12);
      el.querySelector('.fill').style.width = (5*gaps[i])+'%';
      el.querySelector('.excess').style.width = (5*extra)+'%';
      el.querySelector('.over').textContent = extra ? extra+' year'+(extra===1?'':'s')+' over' : '';
    });
    album.querySelector('#worst').textContent = worst;
    album.querySelector('#goal').textContent = worst<=12 ? 'Every wait fits within 12 years.' : 'Over the 12-year limit.';
  }
  album.addEventListener('input',update);
  album.addEventListener('change',update);
  album.addEventListener('reset',e => {e.preventDefault(); early.value='9'; late.value='28'; update();});
  album.addEventListener('submit',e => e.preventDefault());
  album.querySelectorAll('select,button').forEach(el => el.disabled=false);
  album.querySelector('#album-note').hidden=true;
  update();
})();
