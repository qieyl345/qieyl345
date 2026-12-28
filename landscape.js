/* Original pixel art for the README and the portfolio. Each layer is deterministic
   so redrawing a new frame never moves a building or changes a flower's colour. */
((root) => {
  "use strict";
  const {sin, cos, min, max, round, floor, sqrt, PI} = Math;
  const clamp = a => min(1, max(0, a));
  const smooth = a => (a = clamp(a), a*a*(3-2*a));
  function random(seed) {
    return () => (seed = seed * 16807 % 2147483647) / 2147483647;
  }
  function tools(g) {
    function box(x,y,w,h,color) {
      g.fillStyle=color;
      g.fillRect(round(x),round(y),round(w),round(h));
    }
    function oval(x,y,w,h,color) {
      w=round(w); h=round(h);
      for (let i=-h;i<=h;i++) {
        const span = h ? round(w*sqrt(max(0,1-i*i/(h*h)))) : w;
        box(x-span,y+i,span*2+1,1,color);
      }
    }
    function light(x,y,r,tint) {
      const grad = g.createRadialGradient(x,y,0,x,y,r);
      grad.addColorStop(0,tint);grad.addColorStop(1,tint.slice(0,7)+"00");
      box(x-r,y-r,2*r,2*r,grad);
    }
    return {box,oval,light};
  }
  function layout(g,mode) {
    const w=g.canvas.width,h=g.canvas.height;
    const garden=mode==="garden"||mode==="bloom", city=mode==="city", narrow=w/h<1.8;
    const x=round(w*(garden?(mode==="bloom"&&!narrow?.745:.51):narrow?.695:.835)), y=round(h*(garden?.887:.915));
    const s=min(h/(garden?137:155),w/(garden?157:narrow?205:241));
    const track=round(h*.85);
    return {w,h,x,y,s,track,garden,city,narrow};
  }
  function backdrop(g,mode) {
    const {w,h,s,track,garden,city,narrow}=layout(g,mode), {box,oval,light}=tools(g), rnd=random(765);
    const sky=g.createLinearGradient(0,0,0,h*.81);
    ["#0d1132","#242357","#503786","#a65299","#fa7b89","#ffb874"].forEach((c,i)=>sky.addColorStop([0,.23,.47,.68,.86,1][i],c));
    box(0,0,w,h,sky);
    for(let i=0;i<w*.58;i++){
      const x=rnd()*w,y=rnd()*h*.5;
      box(x,y,1,1,["#f0d7ed9b","#c4c4ff60","#fdddf546"][i%3]);
      if(i%22===0){box(x-1,y,3,1,"#ffe6ef99");box(x,y-1,1,3,"#ffe6ef99")}
    }
    const sx=round(w*(garden?(mode==="bloom"&&!narrow?.53:.215):narrow?(city?.6:.32):city?.758:.611)), sy=round(h*(garden?.47:.49));
    const r=round(h*.124);
    light(sx,sy,r*4.6,"#ff96667d"); light(sx,sy,r*2.1,"#ffaa686e");
    for(let dy=-r;dy<=r;dy++){
      const dx=round(sqrt(r*r-dy*dy));
      if(dy>r*.12&&dy%3===0)continue;
      box(sx-dx,sy+dy,dx*2+1,1,dy<0?"#ffe8ae":dy<r*.6?"#ffd390":"#ffb981");
    }
    for(let i=0;i<23;i++){
      const x=rnd()*w,y=h*(.18+rnd()*.44),l=8+rnd()*28;
      box(x,y,l,1,"#ffbddc56");box(x+l*.16,y-2,l*.52,2,"#f69ac942");
      box(x+l*.27,y-3,l*.25,2,"#ffbcce38");box(x-3,y+2,l*.3,1,"#ffb9b552");
    }
    function hills(points,ink,lit,n) {
      let i=0;
      for(let x=0;x<w;x++){
        const a=x/w;
        while(i<points.length-2 && a>points[i+1][0]) i++;
        const [u,v]=points[i], [p,q]=points[i+1], f=(a-u)/(p-u);
        const y=h*(v+(q-v)*f)+1.4*sin(x*.45+n)+.85*sin(x*.93+n)+rnd()*2;
        box(x,y,1,h,ink);
        if((q<v)===(x>sx)&&rnd()>.15)box(x,y,1,1+rnd()*10,lit);
        if(rnd()>.7)box(x,y+2,1,rnd()*18,"#231c5524");
      }
    }
    hills([[0,.49],[.13,.4],[.16,.45],[.18,.56],[.28,.53],[.34,.6],[.41,.49],[.44,.47],[.48,.55],[.5,.51],[.52,.51],[.56,.61],[.62,.64],[.675,.56],[.69,.41],[.735,.38],[.76,.43],[.778,.55],[.85,.62],[.94,.46],[1,.5]],"#794483","#f596a758",3);
    hills([[0,.56],[.08,.61],[.13,.42],[.18,.4],[.205,.52],[.225,.57],[.275,.65],[.32,.68],[.375,.6],[.406,.38],[.434,.35],[.469,.38],[.486,.54],[.506,.53],[.522,.645],[.56,.67],[.59,.601],[.61,.588],[.63,.63],[.673,.7],[.74,.627],[.775,.52],[.83,.47],[.86,.52],[.87,.575],[.91,.56],[.945,.35],[.975,.315],[1,.34]],"#423675","#ab61a144",6);
    hills([[0,.64],[.11,.58],[.23,.7],[.32,.715],[.42,.53],[.445,.57],[.475,.695],[.55,.747],[.588,.685],[.68,.735],[.78,.6],[.855,.68],[.935,.593],[1,.56]],"#27295a","#77539a4a",7);
    if(!garden) {
      for(let layer=0;layer<2;layer++){
        let x=-2;
        while(x<w){
          const width=5+round(rnd()*13),height=round((.04+rnd()*.157)*h)+(layer?-1:6);
          const y=track-height,ink=layer?"#181e42":"#332b60";
          box(x,y,width,height+1,ink);box(x+2,y-2,width*.56,3,ink);
          if(rnd()>.45)box(x+width-2,y-6,1,6,ink);
          box(x,y,1,height,"#874d8059");
          for(let a=2;a<width-1;a+=3)for(let j=2;j<height-2;j+=4){
            if(rnd()>.51)box(x+a,y+j,layer?2:1,2,rnd()>.39?"#ffbf80":"#79c6e0");
          }
          x+=width+1;
        }
      }
      // A clock tower rising above the shop houses.
      const cx=round(w*(narrow?.17:city?.645:.533)), cy=track-round(h*.306);
      box(cx-20,cy+21,41,26,"#342850");box(cx-21,cy+19,43,2,"#1d1937");
      for(let j=-18;j<=18;j+=4)box(cx+j,cy+24,2,7,"#ffc58e");
      box(cx-6,cy,13,42,"#302043");box(cx-5,cy+1,8,37,"#bb6889");
      box(cx-4,cy+1,2,33,"#d98494");box(cx-7,cy+10,15,2,"#281b40");
      box(cx-7,cy-1,15,3,"#211632");
      for(let j=0;j<7;j++)box(cx-j,cy-8+j,2*j+1,1,"#272043");
      box(cx,cy-13,1,6,"#211632");box(cx,cy-13,1,1,"#ffd890");
      oval(cx,cy+6,3,3,"#ffe799");box(cx,cy+4,1,3,"#35284f");box(cx,cy+6,3,1,"#35284f");
      box(cx-3,cy+14,2,6,"#ffc97d");box(cx+1,cy+14,2,6,"#ffc97d");
      light(cx,cy+6,10,"#ffcf7344");
      box(0,track,w,h,"#10152f");box(0,track,w,1,"#cd8291");box(0,track+2,w,1,"#473358");
      for(let x=0;x<w;x+=33)box(x,track+4,26,14,"#242044");
      for(let x=0;x<w;x++){
        const b=track+9+sin(x/30)*2+sin(x/12)+rnd()*3;
        box(x,b,1,h,"#11132c");if(rnd()>.4)box(x,b,1,1,"#413461");
      }
    } else {
      box(0,track-7,w,h,"#493861");
      for(let i=0;i<130;i++)box(rnd()*w,track-7+rnd()*8,1+rnd()*7,1,"#e18ea963");
    }
  }
  function train(g,mode,loc) {
    const {w,track,garden}=layout(g,mode), {box}=tools(g);
    if(garden)return;
    const y=track-11,tx=round(loc);
    for(let k=0;k<3;k++){
      const x=tx+43*k;
      if(x<-43||x>w+2)continue;
      box(x,y+3,42,7,"#9893af");box(x+1,y+1,40,8,"#cfbed0");box(x+4,y,34,1,"#aaa1c1");
      box(x,y+8,42,2,"#dd5360");box(x+1,y+3,40,4,"#342d53");
      for(let j=3;j<39;j+=4)box(x+j,y+3,3,3,j===15||j===27?"#727493":"#ffe69c");
      box(x+2,y+10,38,1,"#0d1025");box(x+11,y+2,2,7,"#827d9a");box(x+31,y+2,2,7,"#827d9a");
      if(k===2){box(x+38,y+2,4,4,"#151d39");box(x+41,y+7,2,1,"#fff4ad");for(let l=1;l<16;l++)box(x+42+l,y+7,1,l*.21+1,"#ffdc8236")}
    }
  }
  function earth(g,mode) {
    const {w,h,x,y,s,track,garden,city}=layout(g,mode), {box}=tools(g),rnd=random(56721);
    if(!garden)for(let a=round(w*.95);a>-93;a-=93){
      const b=track-25;
      box(a,b,2,32,"#11162e");box(a-4,b+2,10,1,"#191932");
      for(let i=0;i<93;i++)box(a-i,b+3+sin(PI*i/93)*4,1,1,"#1c1d3a");
    }
    for(let u=0;u<w;u++){
      const distance=(u-x)/s;
      const z=city?h*.945:y-5*s+min(14*s,distance*distance*.004*s);
      const v=z+sin(u*.12)*1.1+rnd()*2;
      box(u,v,1,h,"#0a1123");box(u,v,1,2,"#23585a");
      if(rnd()>.37)box(u,v-rnd()*3,1,3,rnd()>.4?"#32766e":"#185153");
      if(rnd()>.72)box(u,v+1+rnd()*3,2,1,"#194140");
      if(!city && rnd()>.77){
        box(u,v-3,1,4,"#32896c");box(u,v-4,2,2,rnd()>.32?"#fa85a6":"#ffd17f");
      }
    }
  }
  // Branch points are offsets from the roots. Each branch grows from its parent.
  const limbs=[
    [0,0,-6,-16,10,0,.15],[-6,-16,-3,-34,8,.11,.31],[-3,-34,5,-50,7,.24,.46],
    [5,-50,3,-66,5,.4,.57],[3,-66,-7,-78,4,.5,.65],[-7,-78,-5,-93,2,.6,.74],
    [-6,-16,-18,-4,3,.21,.39],[-3,-34,-19,-46,5,.29,.46],[-19,-46,-38,-51,4,.4,.52],
    [-38,-51,-52,-62,2,.5,.65],[-38,-51,-53,-48,2,.52,.67],[-53,-48,-64,-54,1,.61,.7],
    [-19,-46,-24,-62,3,.43,.59],[-24,-62,-36,-71,2,.55,.67],[-24,-62,-19,-75,2,.53,.66],
    [5,-50,21,-55,5,.42,.56],[21,-55,35,-69,4,.5,.64],[35,-69,49,-73,2,.61,.72],
    [21,-55,34,-49,3,.48,.64],[34,-49,50,-53,2,.6,.71],[50,-53,56,-61,1,.63,.75],
    [3,-66,17,-81,4,.51,.67],[17,-81,30,-87,2,.61,.7],[17,-81,16,-93,2,.64,.76],
    [-7,-78,-18,-85,2,.61,.72],[-3,-34,14,-37,3,.33,.54],[14,-37,25,-44,2,.5,.63],
    [-5,-12,7,-21,2,.16,.33],[7,-21,15,-23,1,.28,.45]
  ];
  const clusters=[
    [-52,-51,14,8],[-61,-56,11,7],[-49,-64,14,9],[-34,-59,11,9],[-35,-74,17,10],
    [-18,-72,10,8],[-24,-85,16,9],[-7,-91,18,13],[10,-95,17,11],[24,-86,16,10],
    [0,-78,16,8],[22,-74,16,10],[41,-75,15,9],[52,-66,13,9],[36,-60,14,8],
    [53,-54,15,9],[39,-48,10,8],[23,-44,10,7],[-17,-54,10,7],[15,-24,6,4]
  ];
  function tree(g,mode,growth) {
    const {x,y,s,city}=layout(g,mode), {box,oval}=tools(g);
    if(city)return;
    const X=u=>x+u*s,Y=v=>y+v*s;
    const p=.09+.91*clamp(growth), thick=.36+.64*smooth(p/.7);
    for(const [u,v,endX,endY,r,start,finish] of limbs) {
      const f=smooth((p-start)/(finish-start)),len=max(1,Math.hypot(endX-u,endY-v)*s*1.6);
      if(!f)continue;
      for(let i=0;i<=len*f;i++){
        const t=i/len,px=X(u+t*(endX-u)),py=Y(v+t*(endY-v));
        const d=max(1,round(r*s*thick*(1-.43*t)));
        box(px-d*.5,py-d*.5,d,d,"#26172e");
        if(d>=3)box(px-d*.5,py-d*.5,max(1,d*.34),d,"#71344b");
        if(d>=5)box(px-d*.5,py-d*.5,1,d,"#b65355");
      }
    }
    for(const dir of [-1,1])for(let j=0;j<16*thick;j++){
      box(X(j*dir-3),Y(-9+j*.41),max(2,7-j*.3)*s,5*s,"#271a32");
    }
    // New foliage moves outwards as more of the crown emerges.
    if(p<.83){
      for(const [i,limb] of limbs.entries()){
        const [a,b,c,d,,,end]=limb,start=limb[5];
        if(p<start||p>end+.16)continue;
        const t=smooth((p-start)/(end-start)),u=X(a+(c-a)*t),v=Y(b+(d-b)*t);
        oval(u-3*s,v-s,4*s,2*s,"#51bf93");oval(u+3*s,v-3*s,3*s,2*s,"#96eaab");
        if(i%2===0)box(u,v-5*s,2,2,"#a5efae");
      }
    }
    clusters.forEach(([u,v,r,ry],j)=>{
      const seed=random(9941+j*379);
      const start=.485+(-v-24)*.0022+(j%4)*.017;
      const a=smooth((p-start)/.19),bloom=smooth((p-start-.14)/.18);
      if(a<.02)return;
      const colors=["#78275b","#b33770","#df5186","#fa79a1","#ffa7b7","#ffdbbd"];
      const greens=["#143f4d","#226357","#2d8c73","#4bad87","#78ceb0","#bcf2b1"];
      const spots=[];
      for(let i=0;i<27;i++){
        const angle=seed()*2*PI, size=sqrt(seed()),dx=cos(angle)*size, dy=sin(angle)*size;
        spots.push([X(u+dx*r*a),Y(v+dy*ry*a),max(1,(3+seed()*4)*s*a),dy,seed()]);
      }
      spots.sort((m,n)=>n[1]-m[1]);
      for(const [px,py,rad,dy,o] of spots){
        const pal=o<bloom?colors:greens;
        const shade=dy>.32?0:dy<-.36?2:1;
        oval(px,py,rad,rad*.76,pal[shade]);oval(px-1,py-rad*.31,rad*.84,rad*.53,pal[shade+1]);
        for(let i=0;i<6;i++){
          const xx=px+(seed()-.5)*rad*1.7,yy=py+(seed()-.88)*rad;
          box(xx,yy,max(1,s*1.8),max(1,s),pal[min(5,shade+1+floor(seed()*3))]);
        }
      }
    });
    const rnd=random(4981);
    for(let i=0;i<40;i++){
      const [u,v,r,ry]=clusters[i%clusters.length];
      const px=X(u+(rnd()-.5)*r*1.44),py=Y(v+(rnd()-.54)*ry*1.46);
      if(p<.837+rnd()*.16)continue;
      const color=["#ffd6cc","#ff9cba","#ffb7be","#ff84a1"][i%4];
      box(px-1,py-2,3,5,color);box(px-2,py-1,5,3,color);
      box(px,py,1,1,"#e74672");box(px-1,py-1,1,1,"#fff4be");
    }
    if(p>.88)for(let i=0;i<35;i++){
      const xx=X((i%2?1:-1)*(9+48*rnd()));
      box(xx,Y(-3+7*rnd()),2,1,i%3?"#ef6890":"#ffb690");
    }
  }
  function particles(g,mode,t,amount,burst) {
    const {w,h,x,y,s,city}=layout(g,mode), {box}=tools(g),rnd=random(128);
    for(let i=0;i<24;i++){
      const sx=rnd()*w,sy=rnd()*h*.46,opacity=sin(t*1.8+i*3);
      if(opacity>.3){
        g.globalAlpha=opacity;box(sx,sy,1,1,"#fffbd9");
        if(i%4===2){box(sx-1,sy,3,1,"#fff6d8");box(sx,sy-1,1,3,"#fff6d8")}
      }
    }
    g.globalAlpha=1;
    if(city||amount<.72)return;
    for(let i=0;i<40;i++){
      const a=(t*(.085+rnd()*.103)+rnd())%1, offset=(rnd()-.5)*118;
      const px=x+(offset-44*a+10*sin(a*9+i))*s,py=y+(-72+rnd()*28+88*a)*s;
      g.globalAlpha=clamp(min(a,1-a)*7)*clamp((amount-.72)*5);
      box(px,py,1+round(s*(1+sin(t*3+i))*.55),1+(i%3===0?1:0),i%2?"#ffdbb9":"#ff97b0");
    }
    if(burst>=0&&burst<2){
      for(let i=0;i<60;i++){
        const dx=100*(rnd()-.5),dy=-76+rnd()*35;
        g.globalAlpha=1-burst*.5;
        box(x+s*(dx+dx*burst*.6+6*sin(burst*6+i)),y+s*(dy+burst*burst*17-rnd()*burst*23),2,2,i%2?"#ffe7aa":"#ff87b0");
      }
    }
    g.globalAlpha=1;
  }
  root.Ipoh={layout,backdrop,train,tree,earth,particles};
})(typeof window!=="undefined"?window:globalThis);
