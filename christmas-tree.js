// 改这里即可做一棵自己的圣诞树。
const settings = {
  greeting: 'MERRY CHRISTMAS 2026',
  ribbon: '#ff414f',
  spinSeconds: 9,
  snowCount: 370,
  seed: 1224
};

const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
const TAU = Math.PI * 2;
let state = settings.seed >>> 0;
function random() {
  state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
  return state / 4294967296;
}
function smooth(x) {
  const t = Math.max(0, Math.min(1, x));
  return t * t * (3 - 2 * t);
}
const pine = [];
function needle(radius, angle, y, glyph, color, size) {
  pine.push({x: radius*Math.cos(angle), z: radius*Math.sin(angle),
    y, glyph, color, size});
}
function growBranches() {
  for (let tier = 0; tier < 7; tier++) {
    const arms = 8 + 2*tier;
    const reach = 26 + tier*28;
    for (let arm = 0; arm < arms; arm++) {
      const heading = TAU*(arm/arms + tier*.084);
      for (let j = 1; j <= 11; j++) {
        const t = j/11, r = reach*(.12+.88*t);
        const y = 188-tier*48-37*t+5*t**4;
        needle(r, heading, y, '^', '#45c768', 9);
        for (const side of [-1,1]) {
          const bend = heading+side*(.09+.19*(1-t));
          const green = random()>.4 ? '#60da7d' : '#269458';
          needle(r+5, bend, y-5, side<0?'/':'\\', green, 10);
        }
      }
    }
  }
}
function hangLights() {
  for (let i=0; i<320; i++) {
    const t=i/319;
    needle(13+t*189, t*TAU*5, 173-312*t,
      i%6===0?'o':'.', '#ffd271', i%6===0?10:7);
  }
  for (let i=0;i<55;i++) {
    const t=(i+1)/56;
    needle(22+184*t, i*2.39996, 166-306*t, '@', '#ff5555', 13);
  }
}
growBranches();
hangLights();
const snow = Array.from({length:settings.snowCount}, () => ({
  x:random()*720,y:random()*784,depth:random(),phase:random()*TAU
}));
function snowfall(seconds, near) {
  for (const f of snow) {
    if ((f.depth>.84)!==near) continue;
    const x=(f.x+9*Math.sin(seconds*.8+f.phase)+720)%720;
    const y=(f.y+seconds*(14+f.depth*53))%784;
    ctx.fillStyle=near?'#a6b5c1':f.depth>.45?'#66798a':'#354254';
    ctx.fillRect(x,y,near?2:1.3,near?2:1.3);
  }
}
function drawBow(x,y,angle,growth) {
  ctx.save();
  ctx.translate(x,y);
  const scale=.55+.45*growth;
  ctx.scale(scale*Math.hypot(Math.cos(angle),.35*Math.sin(angle)),scale);
  ctx.fillStyle=settings.ribbon;
  ctx.font='bold 10px monospace';
  for (const side of [-1,1]) {
    for (let i=0;i<57;i++) {
      const a=i*TAU/57;
      ctx.fillText(':',side*(4+28*(1-Math.cos(a))),
        -8-11*(1-Math.cos(a))-15*Math.sin(a));
    }
    for (let j=0;j<25;j++) {
      const u=j/24;
      ctx.fillText('~',side*(4+40*u),-6+22*u+4*Math.sin(u*TAU));
    }
  }
  ctx.font='bold 20px monospace';ctx.fillText('Ⅱ',0,-7);
  ctx.restore();
}
function drawTree(seconds) {
  const growth=smooth((seconds-.25)/5.5);
  const scale=.08+growth*1.29;
  const angle=seconds*TAU/settings.spinSeconds;
  const c=Math.cos(angle),s=Math.sin(angle);
  const dots=[];
  for (const p of pine) {
    const z=p.z*c-p.x*s, x=p.x*c+p.z*s;
    const perspective=920/(920-z*.78);
    const ornament=p.color==='#ffd271'||p.glyph==='@';
    if (ornament && seconds<5.1+(p.y+155)/340*2.15) continue;
    dots.push({z,x:360+x*scale*perspective,
      y:676-scale*((p.y+154)*perspective-z*.18),
      size:Math.max(3,Math.round(p.size*scale*perspective)),
      alpha:.64+z/780,p});
  }
  dots.sort((a,b)=>a.z-b.z);
  for (const d of dots) {
    ctx.globalAlpha=d.alpha;
    ctx.font='bold '+d.size+'px monospace';ctx.fillStyle=d.p.color;
    ctx.fillText(d.p.glyph,d.x,d.y);
  }
  ctx.globalAlpha=1;
  drawBow(360,676-scale*344,angle,growth);
}
function drawScene(seconds) {
  ctx.fillStyle='#060b13';ctx.fillRect(0,0,720,784);
  ctx.textAlign='center';ctx.textBaseline='middle';
  snowfall(seconds,false);
  ctx.font='14px monospace';ctx.fillStyle='#935d40';
  for (let i=0;i<5;i++)ctx.fillText('|:|:|',360,680+6*i);
  drawTree(seconds);
  if (seconds>10) {
    [165,255,460,552].forEach((x,i)=>{
      if (seconds<10+i*.32)return;
      ctx.fillStyle=['#dd7777','#709fc7','#cf706d','#dfbc7d'][i];
      ctx.font='bold 13px monospace';
      ['\\o/','+---+','| | |','+---+'].forEach((line,j)=>ctx.fillText(line,x,675+j*8));
    });
  }
  snowfall(seconds,true);
  ctx.fillStyle='#f3d9a6';ctx.font='17px monospace';
  const chars=Array.from(settings.greeting);
  const count=Math.max(0,Math.floor((seconds-12.4)*7));
  ctx.fillText(chars.slice(0,count).join(' '),360,748,680);
}
const code=document.querySelector('pre');
code.textContent=[growBranches,hangLights,snowfall,drawBow,drawTree]
  .map(fn=>fn.toString()).join('\n\n').split('\n')
  .map((line,i)=>String(i+1).padStart(3)+'   '+line).join('\n');
let start=performance.now();
document.querySelector('#replay').onclick=()=>{start=performance.now();};
function animate(now) {
  const seconds=((now-start)/1000)%17;
  drawScene(seconds);
  const viewport=code.parentElement;
  viewport.scrollTop=smooth(seconds/17)*(code.offsetHeight-viewport.clientHeight);
  requestAnimationFrame(animate);
}
requestAnimationFrame(animate);
