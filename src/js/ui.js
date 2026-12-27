/* ===== GIAO DIỆN ===== */
const $=s=>document.querySelector(s),app=$('#app'),pad=n=>String(n).padStart(2,'0');
const btn=(id,t)=>`<button id="${id}">${t}</button>`;
const UI={render(){const s=SM.state;let h='';
 if(s=='IDLE')h=`<h1>Xin Xăm Quan Âm</h1><p>Gác lại muộn phiền trước khi bước qua cửa chùa.</p>${Art.temple()}`;
 else if(s=='INCENSE')h=Art.hall(false)+`<p>Thắp ba nén nhang, giữ lòng thanh tịnh.</p>${btn('light','Đốt nhang')}`;
 else if(s.startsWith('BOW'))h=`<div id="scene">${Art.hall(true)}</div><h2>Lạy ${s[4]}/3</h2>${btn('bow','Lạy')}`;
 else if(s=='WISH')h=Art.hall(true)+`<h2>Thành tâm khấn nguyện</h2><div class="topics">${Object.keys(QUE[0].luanGiai).map(t=>`<button class="topic" aria-pressed="${t==SM.topic}">${t}</button>`).join('')}</div><input maxlength="120" aria-label="Lời khấn" placeholder="Lời khấn (có thể để trống và nghĩ thầm)">${btn('start','Bắt đầu xin xăm')}`;
 else if(s=='SHAKE')h=`<h2>Lắc ống xăm</h2><div id="scene">${Art.tube()}</div><p id="msg">Bấm nút hoặc lắc điện thoại.</p>${btn('shake','Lắc xăm')}`;
 else{const q=SM.que;h=`<div class="card"><h2>Quẻ số ${pad(q.so)}<br>${q.capDo}</h2><p style="text-align:center"><b>${q.ten}</b><br><i>${q.tho.join('<br>')}</i></p>${[['Tổng quan quẻ',q.tongQuan],[SM.topic,q.luanGiai[SM.topic]]].filter(([n,v])=>v.nhanDinh).map(([n,v])=>`<h3>${n}</h3><p>${v.nhanDinh}</p>${v.loiDan?`<p><b>${v.nhan}:</b> ${v.loiDan}</p>`:''}${v.tot?`${v.tot?`<p><b>Điểm tốt &amp; cách giữ.</b> ${v.tot}</p>`:''}`:''}${v.xau?`${v.xau?`<p><b>Điểm xấu &amp; cách khắc phục.</b> ${v.xau}</p>`:''}`:''}`).join('')}</div>${btn('again','Xin lại quẻ khác')}${btn('home','Quay về sân chùa')}`}
 document.body.classList.toggle('in',s!='IDLE');document.body.classList.remove('shrine');document.body.classList.toggle('altar',s.startsWith('BOW')||s=='INCENSE'||s=='WISH');app.innerHTML=h;scrollTo(0,0);
 const on=(id,f)=>{const e=$('#'+id);if(e)e.onclick=f};
 on('door',()=>enter());Tabs.set(s=='IDLE'?'':'qa');
 if($('#door'))$('#door').onkeydown=e=>{if(e.key=='Enter'||e.key==' ')enter()};
 on('light',()=>{Sound.bell();SM.go('BOW_1')});on('bow',bow);
 on('start',()=>{const D=window.DeviceMotionEvent;if(D&&D.requestPermission)D.requestPermission().catch(()=>{});SM.que=null;SM.go('SHAKE')});
 on('shake',shake);on('again',()=>SM.go('WISH'));on('home',()=>SM.go('IDLE'));
 document.querySelectorAll('.topic').forEach(b=>b.onclick=()=>{SM.topic=b.textContent;document.querySelectorAll('.topic').forEach(x=>x.setAttribute('aria-pressed',x==b))})}};
function enter(){Tabs.go('qa')}
async function bow(){if(FX.busy)return;FX.busy=true;const g=FX.gen;$('#bow').disabled=true;$('#scene').classList.add('bow');Sound.mo();Sound.bell();await FX.wait(950);if(g!==FX.gen)return;FX.busy=false;const n=+SM.state[4];SM.go(n<3?'BOW_'+(n+1):'WISH')}
function pick(){const a=new Uint32Array(1);crypto.getRandomValues(a);return QUE[a[0]%QUE.length]}
async function shake(){if(FX.busy||SM.state!='SHAKE')return;FX.busy=true;const g=FX.gen;$('#shake').disabled=true;$('#msg').textContent='Đang lắc…';
 const sc=$('#scene');sc.className='shake';const t=setInterval(()=>Sound.clack(),110);await FX.wait(2500);clearInterval(t);if(g!==FX.gen)return;
 SM.que=pick();sc.innerHTML=Art.tube();sc.className='drop';Sound.mo();$('#msg').textContent='Thẻ số '+pad(SM.que.so)+' đã rơi ra.';await FX.wait(1600);if(g!==FX.gen)return;FX.busy=false;SM.go('RESULT')}
addEventListener('devicemotion',e=>{const a=e.accelerationIncludingGravity;if(a&&Math.hypot(a.x,a.y,a.z)>22)shake()});
$('#snd').onclick=e=>{Sound.on=!Sound.on;e.target.textContent='Âm thanh: '+(Sound.on?'bật':'tắt');if(Sound.ctx)Sound.on?Sound.ctx.resume():Sound.ctx.suspend()};
$('#fast').onclick=e=>{FX.fast=!FX.fast;e.target.setAttribute('aria-pressed',FX.fast)};
