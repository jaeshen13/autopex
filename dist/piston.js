// Orthographic cutaway. Dimensions are scene units, with Y along the bore.
function pistonRenderer(canvas, texture) {
  const c=canvas.getContext('2d');
  const {PI, sin, cos, sqrt}=Math;
  const tau=2*PI;
  const clamp=x=>Math.min(1,Math.max(0,x));
  const ease=x=>{const v=clamp(x);return v*v*(3-2*v)};
  const chrome=['#090e16','#566270','#f7fafc','#939eac','#354252','#141a22','#414c57','#e6ecf1','#9da6ae','#414955','#090d13'];
  const dark=['#06080b','#222b35','#626b73','#20252b','#07090d','#171e26','#67707b','#151b22','#06070b'];
  const gold=['#572100','#ffa01b','#fff2ab','#d37102','#853400','#ffe381','#ffa510','#6f2100'];
  function ramp(x,y,w,h,colors) {
    const g=c.createLinearGradient(x,y,x+w,y+h);
    colors.forEach((color,i)=>g.addColorStop(i/(colors.length-1),color));
    return g;
  }
  function disc(x,y,r,h,fill) {
    c.fillStyle=fill;c.beginPath();c.ellipse(x,y,r,h,0,0,tau);c.fill();
  }
  const grain=c.createPattern(texture,'repeat');
  return function render(t) {
    const zoom=ease((t-1.6)/1.45);
    // Slider-crank solution, slowing near top dead centre for the close-up.
    const k=clamp(t/2.35), theta=PI*3.6*(k-k**6/6)+PI/2;
    const crankX=94*cos(theta), crankY=880+94*sin(theta);
    const pin=crankY-sqrt(423**2-crankX**2);
    const head=pin-237;
    const pitch=.29-.13*ease(t/2)-.14*zoom;
    const proj=sqrt(1-pitch*pitch);
    const y=v=>410+(v-410)*proj;
    const markX=239, markY=y(head+57)+pitch*48;
    const scale=1.12+14*zoom**3;
    c.setTransform(1,0,0,1,0,0);
    c.fillStyle='#06090d';c.fillRect(0,0,960,820);
    c.save();
    c.translate(480,410);c.rotate(zoom*PI/2);c.scale(scale,scale);
    const focus=1-1.12*(1-zoom)/scale;
    c.translate(-focus*markX,-410-(markY-410)*focus);
    // Project both circular edges of a turned band onto the viewing plane.
    function band(top,base,r,finish) {
      c.beginPath();
      c.ellipse(0,y(top),r,r*pitch,0,PI,0,true);
      c.ellipse(0,y(base),r,r*pitch,0,0,PI);
      c.closePath();c.fillStyle=finish;c.fill();
    }
    const bore=ramp(-475,0,950,0,['#04070b','#263646','#0b0f16','#283139','#0c1118','#394756','#06090d']);
    c.fillStyle=bore;c.fillRect(-780,-400,1560,1700);
    // Rear liner, machined cut edges and the oil wetting the bore.
    c.fillStyle=ramp(-248,0,496,0,dark);c.fillRect(-248,-400,496,1700);
    for (const side of [-1,1]) {
      c.save();c.scale(side,1);
      c.fillStyle=ramp(246,0,170,0,['#090c11','#536170','#252e3a','#121821','#0b0f16','#28323e','#090b0f']);
      c.fillRect(246,-400,174,1700);
      c.fillStyle=ramp(246,0,29,0,chrome);c.fillRect(246,-400,29,1700);
      c.fillStyle=ramp(237,0,10,0,gold);c.fillRect(237,-400,10,1700);
      c.fillStyle='#ff950829';c.fillRect(234,-400,23,1700);
      for(let i=0;i<29;i++){
        const v=(i*91+head*.25)%883;
        disc(242+sin(i*79)*2,v,1.3,3+2*cos(i),'#fff4c896');
      }
      c.restore();
    }
    // Connecting rod pivots about the wrist pin.
    c.save();c.translate(0,y(pin));c.rotate(-Math.atan2(crankX,(crankY-pin)*proj));
    const length=Math.hypot(crankX,(crankY-pin)*proj);
    c.fillStyle=ramp(-50,0,100,0,chrome);
    c.beginPath();c.moveTo(-46,0);c.lineTo(46,0);c.lineTo(38,160);c.lineTo(58,length);c.lineTo(-58,length);c.lineTo(-38,160);c.closePath();c.fill();
    c.fillStyle=ramp(-28,0,56,0,dark);c.fillRect(-26,45,52,length-82);
    for (const [r,color] of [[94,chrome],[81,dark],[58,chrome],[46,dark]]) disc(0,length,r,r,ramp(-r,0,r*2,0,color));
    c.restore();
    const offset=14*sin(t*.86);
    const alloy=ramp(-243+offset,0,484,0,chrome);
    const shadow=ramp(-243,0,486,0,dark);
    const oil=ramp(-244,0,488,0,gold);
    band(head+130,head+348,229,shadow);
    band(head+130,head+340,231,alloy);
    band(head+339,head+344,231,shadow);
    band(head,head+155,236,alloy);
    band(head+3,head+7,236,shadow);
    for(const [start,size] of [[45,23],[83,19],[118,29]]) {
      const h=head+start;
      band(h-3,h+size+3,238,'#080b0f');
      band(h,h+size,242,shadow);
      band(h,h+2,242,'#f0f4fd');
      band(h+4,h+size-5,243,alloy);
      band(h+size-4,h+size-1,243,oil);
      if(start===118) {
        band(h+8,h+20,242,'#101319');
        for(let j=-16;j<=16;j++){
          const a=j*.09;
          disc(241*sin(a),y(h+14)+241*cos(a)*pitch,5*cos(a),4,shadow);
        }
      }
    }
    // Turned finish across the skirt and lands.
    c.beginPath();
    c.ellipse(0,y(head+6),229,229*pitch,0,PI,0,true);
    c.ellipse(0,y(head+340),229,229*pitch,0,0,PI);
    c.closePath();
    c.save();c.clip();
    c.globalCompositeOperation="overlay";c.globalAlpha=.32;
    c.translate(-480,y(head));c.fillStyle=grain;c.fillRect(0,0,960,480);c.restore();
    // Recessed wrist pin and its bevel, projected on the front of the skirt.
    const yaw=-.36+.48*ease(t/2);
    const px=229*sin(yaw),py=y(pin)+229*cos(yaw)*pitch;
    for(const [r,colors] of [[62,dark],[59,chrome],[52,dark],[42,chrome],[36,dark],[29,['#000','#131920','#080a0e']]]) {
      disc(px,py,r*cos(yaw),r*proj,ramp(px-r,py-r,2*r,2*r,colors));
    }
    const crown=y(head);
    disc(0,crown,236,236*pitch,alloy);
    const sheen=c.createConicGradient(.45,0,crown);
    [...chrome,...chrome].forEach((v,i)=>sheen.addColorStop(i/21,v));
    disc(0,crown,231,231*pitch,sheen);
    for(let r=227;r>164;r-=3) {
      c.beginPath();c.ellipse(0,crown,r,r*pitch,0,0,tau);c.strokeStyle='#070e193d';c.lineWidth=.8;c.stroke();
    }
    disc(0,crown,159,159*pitch,shadow);
    disc(0,crown+4,148,145*pitch,ramp(-140,crown,280,0,dark));
    // Bowl floor and a shallow polished rim.
    disc(0,crown+7,128,112*pitch,alloy);
    disc(0,crown+7,124,106*pitch,ramp(-120,crown,240,0,dark));
    c.restore();
    const vignette=c.createRadialGradient(480,380,220,480,380,620);
    vignette.addColorStop(0,'#0000');vignette.addColorStop(1,'#03060beb');
    c.fillStyle=vignette;c.fillRect(0,0,960,820);
    if(t>.45 && zoom<.93) {
      const x=markX*(1-focus),dy=(markY-410)*(1-focus);
      c.save();
      c.translate(480+scale*(x*cos(zoom*PI/2)-dy*sin(zoom*PI/2)),410+scale*(dy*cos(zoom*PI/2)+x*sin(zoom*PI/2)));
      c.globalAlpha=ease((t-.45)/.25)*(1-ease((zoom-.42)/.45));
      c.strokeStyle='#ffe3a9';c.lineWidth=3;
      c.beginPath();c.arc(0,0,36+zoom*60,0,tau);c.stroke();
      disc(0,0,7,7,'#ffb735');
      if (zoom<.3) {
        c.globalAlpha*=1-ease(zoom/.3);
        c.beginPath();c.moveTo(-36,0);c.lineTo(-95,-58);c.lineTo(-307,-58);c.stroke();
        c.fillStyle='#080b10de'; c.fillRect(-307,-109,212,50);
        c.fillStyle='white'; c.font='bold 30px Saira, sans-serif';c.fillText('Piston ring',-285,-74);
      }
      c.restore();
    }
  };
}
