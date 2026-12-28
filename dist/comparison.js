// Magnified cylinder wall. Both views share the same texture, stroke and oil flow.
(() => {
  const demo = document.querySelector('.wear-demo');
  const [standard, boost] = [...demo.querySelectorAll('.surface-view canvas')].map(c => c.getContext('2d'));
  const controls = demo.querySelector('.demo-controls');
  const button = controls.querySelector('button');
  const slider = controls.querySelector('input');
  const clock = controls.querySelector('output');
  const caption = demo.querySelector('.demo-text');
  const markers = demo.querySelectorAll(".metal-view span");
  const captions = [
    caption.textContent,
    'Same worn metal. Same gold oil film. Watch the right side.',
    'On the right, REVITALIZANT® helps form a protective layer, shown in blue.',
    'The blue layer smooths small worn areas, helping protect the metal from further wear.'
  ];
  const {sin, cos, PI} = Math;
  let seed = 73;
  function random() {
    seed = seed * 16807 % 2147483647;
    return seed / 2147483647;
  }
  function gradient(ctx, x, y, w, h, stops) {
    const g = ctx.createLinearGradient(x,y,x+w,y+h);
    stops.forEach(([at,color]) => g.addColorStop(at,color));
    return g;
  }
  // Cache the brushed steel and machined grooves rather than redrawing every scratch.
  function steel(ring) {
    const plate = document.createElement('canvas');
    plate.width = 1440;
    plate.height = 300;
    const c = plate.getContext('2d');
    c.fillStyle = gradient(c,0,0,1440,0,[
      [0,'#14181f'],[.17,'#455366'],[.32,'#ecf2f8'],[.39,'#78828d'],[.51,'#161c26'],
      [.57,'#323b48'],[.72,'#c1cbd5'],[.8,'#4b5967'],[.96,'#171b22'],[1,'#545966']
    ]);
    c.fillRect(0,0,1440,300);
    for (let i=0;i<14000;i++) {
      c.fillStyle = random()>.5 ? '#ffffff21' : '#02071230';
      c.fillRect(random()*1440,random()*300,random()*120,random()*1.6);
    }
    if (ring) {
      c.fillStyle=gradient(c,0,0,0,108,[[0,'#000b'],[.14,'#0000'],[.24,'#0003'],[.27,'#06090f'],[.39,'#15171b'],[.41,'#f4f8ff'],[.46,'#0000'],[.76,'#0005'],[1,'#fff6']]);
      c.fillRect(0,0,1440,108);
      for(let i=0;i<1440;i+=120) {
        c.fillStyle='#11151c77'; c.fillRect(i,0,2,25);
        c.fillStyle='#fff5'; c.fillRect(i+2,0,1,25);
      }
    } else {
      for(let i=0;i<1500;i++) {
        const x=random()*1440,y=random()*300;
        c.strokeStyle=random()>.5?'#06090d3d':'#ffffff20';
        c.beginPath(); c.moveTo(x,y); c.lineTo(x+35,y+(i%2?14:-14)); c.stroke();
      }
      c.fillStyle=gradient(c,0,150,0,150,[[0,'#59606b44'],[.5,'#070d16a6'],[1,'#080a0efc']]);
      c.fillRect(0,150,1440,150);
    }
    return plate;
  }
  const ring = steel(true), wall = steel(false);
  const piston=demo.querySelector('.piston-scene');
  const closeup=demo.querySelector('.surface-view');
  const drawPiston=pistonRenderer(piston,wall);
  const title=demo.querySelector('#demo-title');
  const step=demo.querySelector('.demo-heading span');
  const profile = Array.from({length:481},(_,i) =>
    186 + 11*sin(i*.086) + 8*cos(i*.167) + 5*sin(i*.49) + 3*cos(i*1.23) + 5*random());
  function surface(points) {
    const p=new Path2D();
    p.moveTo(-10,310);
    points.forEach((y,i)=>p.lineTo(i*2,y));
    p.lineTo(970,310);
    return p;
  }
  const metal = surface(profile);
  // Project a strip of worn steel into the cutaway. Adjacent ridges catch
  // different reflections according to the slope of each facet.
  const relief=document.createElement('canvas');
  relief.width=960;relief.height=300;
  const rc=relief.getContext('2d');
  const edge=profile.map((v,i)=>v+23+6*sin(i*.23)+3*cos(i*.4));
  for(let i=0;i<profile.length-1;i++){
    const x=i*2, left=profile[i], right=profile[i+1];
    const slope=Math.atan((right-left)/2);
    const light=.5+.5*cos(2*slope+.5);
    rc.fillStyle='hsl(212 13% '+(22+light*57)+'%)';
    rc.beginPath();rc.moveTo(x,left);rc.lineTo(x+2.5,right);
    rc.lineTo(x-13,edge[i+1]);rc.lineTo(x-16,edge[i]);rc.fill();
  }
  rc.globalCompositeOperation='source-atop';
  rc.globalAlpha=.36;rc.drawImage(wall,-240,0);
  rc.globalAlpha=1;rc.fillStyle=gradient(rc,0,146,0,85,[[0,'#fff4'],[.7,'#050d1744'],[1,'#02050adc']]);
  rc.fillRect(0,130,960,130);
  const motes = Array.from({length:165},()=>[random()*960,random(),random()*2+.6]);
  const oil = gradient(standard,0,90,0,125,[[0,'#321502'],[.17,'#ffae23'],[.32,'#b55704'],[.5,'#602100'],[.73,'#ff9c0a'],[1,'#fff6b3']]);
  const coating = gradient(boost,0,140,0,67,[[0,'#e4ffff'],[.36,'#82deff'],[.63,'#2077ab'],[1,'#0c2b56']]);
  function draw(c,t,treated) {
    // Magnify the same contact patch in both panels.
    c.setTransform(1.65,0,0,2.9,270-480*1.65,330-150*2.9);
    const phase = t*PI/2, shift=168*sin(phase);
    const progress=treated ? Math.min(1,Math.max(0,(t-.55)/3.1)) : 0;
    const build=progress*progress*(3-2*progress);
    c.fillStyle=oil; c.fillRect(0,0,960,300);
    c.save();
    c.globalCompositeOperation='screen';
    const glow=gradient(c,shift,0,960,0,[[0,'#100500'],[.28,'#ffb725bc'],[.43,'#572000'],[.62,'#190100'],[.84,'#fc981366'],[1,'#140400']]);
    c.fillStyle=glow;c.fillRect(0,0,960,300);
    for (const [x,h,r] of motes) {
      const px=(x+960+shift*(1-h))%960;
      const py=105+h*85+sin(px*.025+phase)*3;
      const active=treated && t>.1 && t<3.65 && r>2;
      c.fillStyle=active?'#bceeff':'#ffd77885';
      c.beginPath();c.ellipse(px,py,r*(1+Math.abs(cos(phase))*1.6),r,0,0,PI*2);c.fill();
    }
    c.restore();
    const top=build ? surface(profile.map((y,i)=>{
      // Let the coating build locally, with a small residual surface texture.
      const growth=build+build*(1-build)*(.75*sin(i*.046)+.5*cos(i*.19));
      return y+(147+3*sin(i*.08)-y)*Math.min(1,Math.max(0,growth));
    })) : metal;
    if (build) {
      c.fillStyle=coating;c.fill(top);
      c.lineWidth=3;c.strokeStyle='#d6fbff';c.stroke(top);
    }
    c.save();c.clip(metal);c.drawImage(wall,-240,0);c.drawImage(relief,0,0);c.restore();
    c.lineWidth=3;c.strokeStyle='#111622';c.stroke(metal);
    c.lineWidth=2;c.strokeStyle=build?'#b2c9da':'#fff2b9';c.stroke(metal);
    // The slightly crowned face reciprocates along the cylinder wall.
    const y=131;
    const face=new Path2D();
    face.moveTo(-32,-32);face.lineTo(-32,76);face.quadraticCurveTo(480,2*y-76,992,76);face.lineTo(992,-32);
    c.save();c.clip(face);c.drawImage(ring,shift-240,0);
    for(const [width,color] of [[34,'#050810c9'],[22,'#ffca72'],[18,'#492106'],[8,'#ffd469']]) {
      c.lineWidth=width;c.strokeStyle=color;c.stroke(face);
    }
    c.restore();
  }
  const duration=Number(slider.max);
  const hold=2, dissolve=.65;
  let time=0,frame,last,visible=false;
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  let playing=!motion.matches;
  if (!playing) time=duration;
  function render() {
    const returning=time>duration+hold;
    const u=returning ? (time-duration-hold)/dissolve : Math.min(1,Math.max(0,(time-2.95)/.4));
    const blend=u*u*(3-2*u);
    const fade=returning ? 1-blend : blend;
    const position=Math.min(time,duration);
    piston.style.opacity=1-fade;
    piston.hidden=fade===1;
    closeup.hidden=fade===0;
    closeup.style.opacity=returning ? 1 : fade;
    if(fade<1) drawPiston(returning ? 0 : time);
    if(fade>0 && !returning) {
      draw(standard,position-3.2,false);
      draw(boost,position-3.2,true);
      markers.forEach((marker,i)=>{
        marker.style.opacity=Math.max(0,Math.min(1,(position-(i?5.7:3.5))/.4));
      });
    }
    const scene=time<1.6 || (returning && blend>.5) ? 0 : time<3.2 ? 1 : 2;
    const label=['Inside the cylinder','At the piston ring','Compare the surfaces'][scene];
    if(title.textContent!==label){
      title.textContent=label;
      step.textContent='0'+(scene+1)+' / 03';
    }
    const text=captions[scene!==2?0:time<4.65?1:time<7.4?2:3];
    if(caption.textContent!==text) caption.textContent=text;
    clock.textContent='0:'+String(Math.floor(position)).padStart(2,'0')+' / 0:'+duration;
    slider.value=position;
  }
  function tick(now) {
    if(now-last>=32) {
      const previous=time;
      time+=(now-last)/1000;
      last=now;
      if(previous<duration && time>=duration) {
        time=duration;
        if(motion.matches) playing=false;
      }
      if(time>=duration+hold+dissolve) time=0;
      // Leave the final frame untouched for two seconds.
      if(previous<duration || time>duration+hold || time===0) render();
    }
    if(playing) frame=requestAnimationFrame(tick);
    else sync();
  }
  function sync() {
    cancelAnimationFrame(frame);
    button.classList.toggle('playing',playing);
    button.classList.toggle('replay',!playing && time===duration);
    button.setAttribute('aria-label',playing?'Pause comparison':time===duration?'Replay comparison':'Play comparison');
    if(playing && visible && !document.hidden) {
      last=performance.now();
      frame=requestAnimationFrame(tick);
    }
  }
  button.onclick=()=>{
    if(!playing && time===duration) time=0;
    playing=!playing;render();sync();
  };
  slider.oninput=()=>{playing=false;time=slider.valueAsNumber;render();sync()};
  motion.addEventListener('change',()=>{if(motion.matches){playing=false;time=duration;render();sync()}});
  document.addEventListener('visibilitychange',sync);
  new IntersectionObserver(([entry])=>{
    visible=entry.intersectionRatio>=.5;
    sync();
  },{threshold:[0,.5]}).observe(demo.querySelector('.demo-view'));
  controls.hidden=false;
  render();sync();
})();
