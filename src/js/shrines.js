/* ===== 4 GIAN THỜ (độc lập với luồng xin xăm) ===== */
const Shrine={offer:false,sets:[[1,1],[2,2],[0,0],[3,3],[0,1]],i:0,run:0,list:[
 ['Nguyệt Lão','Tình duyên','Cầu tình duyên suôn sẻ','#c2416b','#ffe3ea'],
 ['Bà Mụ','Con cái & bình an','Cầu con khỏe mạnh','#c0607a','#fdeee4'],
 ['Thần Tài','Công danh, tài lộc','Cầu công việc hanh thông','#b3261e','#ffefc2'],
 ['Phật Dược Sư','Sức khỏe, bình an','Cầu sức khỏe cho gia đình','#1f5f9e','#e3f0ff'],
 ['Đức Thánh Trần','Công việc, thăng tiến & bản lĩnh','Cầu công việc hanh thông, vững vàng bản lĩnh','#a86a12','#fff0c8']],
 open(i){const id=++this.run;this.i=i;this.lit=false;this.bowed=false;this.busy=false;const[n,topic,hint,c,bg]=this.list[i];document.body.classList.remove('altar');document.body.classList.add('in','shrine');
  const rose=x=>i?'':`<g transform="translate(${x} 0)"><path d="M0 108V70M0 100l-14-38M0 100l14-36" stroke="#3f7d3a" stroke-width="3"/><g fill="#d6335c"><circle cy="66" r="9"/><circle cx="-15" cy="59" r="8"/><circle cx="15" cy="61" r="8"/></g><path d="M-13 96h26l-6 34H-7Z" fill="#f6d5dd"/></g>`;
  app.innerHTML=`<header><button id="back">‹ Sân chùa</button><p><b>Gian ${n}</b><br>Cầu ${topic.toLowerCase()}</p></header>
  <div class="sub" role="tablist"><button role="tab" data-o="0">Thờ</button><button role="tab" data-o="1">Cúng Lễ</button><button id="swap">Đổi bộ lễ</button></div>
  <div class="stage"><div id="niche" style="--c:${c};--bg:${bg}"><svg class="gfx" viewBox="0 0 280 425" aria-hidden="true"><g class="gspin" style="transform-origin:${[120,130,142,138,140][i]}px ${[118,118,118,118,90][i]}px" fill="none" stroke="${i==3?'#cfe4ff':'#ffe6a0'}"><circle cx="${[120,130,142,138,140][i]}" cy="${[118,118,118,118,90][i]}" r="108" stroke-width="7" stroke-dasharray="2 24" opacity=".55"/><circle cx="${[120,130,142,138,140][i]}" cy="${[118,118,118,118,90][i]}" r="88" stroke-width="3" stroke-dasharray="70 40" opacity=".4"/></g></svg><img src="${GODS[i]}" alt="Tượng ${n}"><svg class="gfx front" viewBox="0 0 280 425" aria-hidden="true"><path class="silk" d="M30 190C-2 240 55 275 18 330S22 385 50 390M250 190C282 240 225 275 262 330S258 385 230 390" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round" opacity=".3"/>${[[20,300],[40,200],[62,90],[50,370],[258,310],[240,190],[262,100],[225,375]].map(([x,y],k)=>`<circle class="mote" cx="${x}" cy="${y}" r="${2+k%3}" fill="#fff1b8" style="animation-delay:-${k*1.1}s"/>`).join('')}</svg></div></div>
  <div id="lebo"><img class="le fruit" src="${LE.f[this.sets[i][0]]}" alt="Dĩa trái cây"><svg id="altar" viewBox="110 16 100 112" aria-label="Bàn thờ và lư hương">${rose(48)}${rose(272)}
  
  <image class="censer" href="${CENSER}" x="112" y="50.2" width="96" height="77.8"/><g id="sticks">${[145,160,175].map(x=>`<path d="M${x} 67V24" stroke="#a8541f" stroke-width="3"/><g class="tip"><circle cx="${x}" cy="24" r="4" fill="#ff3d12"/>${smoke(x,19)}</g>`).join('')}</g>
  </svg><img class="le vase" src="${LE.v[this.sets[i][1]]}" alt="Bình hoa"></div>
  <p id="status" aria-live="polite">Thắp nhang để bắt đầu.</p>
  <div id="drawer" hidden></div>
  <div class="actions"><button id="burn">Thắp nhang</button><button id="vai" disabled>Lạy 3 vái</button><button id="pray" disabled>Cầu nguyện</button></div>`;
  scrollTo(0,0);Tabs.set(i);
  $('#swap').onclick=()=>{const s=this.sets[i]=this.sets[i].map(x=>(x+1)%4);$('#lebo .fruit').src=LE.f[s[0]];$('#lebo .vase').src=LE.v[s[1]]};
  const show=()=>{$('#swap').hidden=!this.offer;$('#lebo').classList.toggle('on',this.offer);app.querySelectorAll('[data-o]').forEach(b=>b.setAttribute('aria-selected',!!+b.dataset.o===this.offer))};
  app.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{this.offer=!!+b.dataset.o;show()});show();
  $('#back').onclick=()=>{this.run++;UI.render()};
  $('#burn').onclick=()=>this.burn(id);$('#vai').onclick=()=>this.vai(id);$('#pray').onclick=()=>this.pray(id)},
 khanh(){Sound.bell();[784,1175].forEach(f=>Sound.tone(f,1.8,.07))},
 say(t){$('#status').textContent=t},
 async burn(id){if(this.busy||this.lit)return;this.busy=true;$('#burn').disabled=true;const st=$('#sticks'),live=()=>id===this.run;
  this.say('Đang rút ba nén nhang…');st.classList.add('draw');await FX.wait(1100);if(!live())return;
  this.say('Châm lửa…');st.classList.add('lit');Sound.clack();await FX.wait(900);if(!live())return;
  st.classList.add('set');await FX.wait(1000);if(!live())return;
  this.lit=true;this.busy=false;$('#vai').disabled=false;this.say('Nhang đã thắp. Xin lạy 3 vái.')},
 async vai(id){if(this.busy||!this.lit)return;this.busy=true;$('#vai').disabled=true;
  for(let k=1;k<=3;k++){this.say(`Lạy ${k}/3`);const nh=$('#niche');nh.classList.add('pulse');app.classList.add('bow');this.khanh();await FX.wait(1300);if(id!==this.run)return;app.classList.remove('bow');nh.classList.remove('pulse');void app.offsetWidth}
  this.busy=false;this.bowed=true;$('#pray').disabled=false;this.say('Đã đủ 3 vái.');this.pray(id)},
 pray(id){if(this.busy||!this.bowed)return;const d=$('#drawer');d.hidden=false;
  d.innerHTML=`<button id="close" aria-label="Đóng">✕</button><label for="wish">Nhập lời cầu nguyện của bạn...</label><textarea id="wish" rows="2" maxlength="300" placeholder="Ví dụ: ${this.list[this.i][2]}"></textarea><button id="send">Gửi lời cầu nguyện</button>`;
  $('#close').onclick=()=>d.hidden=true;$('#send').onclick=()=>this.send(id)},
 async send(id){this.busy=true;$('#pray').disabled=true;const d=$('#drawer'),nh=$('#niche'),from=$('#wish').getBoundingClientRect();d.hidden=true;this.say('Lời nguyện đang bay lên…');
  [523,659,784,1047,1319,1568].forEach((f,k)=>setTimeout(()=>Sound.tone(f,1.4,.08),k*140));
  const to=nh.getBoundingClientRect(),still=FX.fast||matchMedia('(prefers-reduced-motion:reduce)').matches;
  if(!still)for(let k=0;k<45;k++){const s=document.createElement('i');s.className='spark';document.body.append(s);
   const x=from.left+Math.random()*from.width,y=from.top+Math.random()*from.height,tx=to.left+to.width*(.4+Math.random()*.2),ty=to.top+to.height*(.35+Math.random()*.25);
   s.animate([{transform:`translate(${x}px,${y}px)`,opacity:0},{opacity:1,offset:.15},{transform:`translate(${(x+tx)/2+(Math.random()-.5)*140}px,${(y+ty)/2}px) scale(1.4)`,opacity:1,offset:.55},{transform:`translate(${tx}px,${ty}px) scale(.3)`,opacity:0}],{duration:1500+Math.random()*700,delay:Math.random()*500,easing:'ease-in-out',fill:'both'}).onfinish=()=>s.remove()}
  await FX.wait(2500);if(id!==this.run)return;nh.classList.add('bless');this.khanh();this.say('');
  d.hidden=false;d.innerHTML=`<p>Lời cầu nguyện của bạn đã được gửi đến ${this.list[this.i][0]}. Nguyện cầu vạn sự hanh thông, sở cầu như ý.</p><button id="redo">Cầu nguyện lần nữa</button>`;
  $('#redo').onclick=()=>this.open(this.i)}};
