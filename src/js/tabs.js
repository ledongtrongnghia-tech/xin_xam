/* ===== THANH 6 TAB ===== */
const Tabs={items:[['qa','Quan Âm','Xin xăm'],[2,'Thần Tài','Cầu tài'],[0,'Nguyệt Lão','Cầu duyên'],[1,'Bà Mụ','Cầu con'],[3,'Phật Dược Sư','Cầu sức khỏe'],[4,'Đức Thánh Trần','Cầu công việc']],
 el:document.createElement('div'),
 set(key){[...this.el.children].forEach(b=>b.setAttribute('aria-selected',b.dataset.t===String(key)));const a=this.el.querySelector('[aria-selected=true]');if(a)this.el.scrollLeft=a.offsetLeft-(this.el.clientWidth-a.offsetWidth)/2},
 go(key){const cur=this.el.querySelector('[aria-selected=true]');if(cur&&cur.dataset.t===key)return;
  FX.gen++;FX.busy=false;Shrine.run++;app.classList.remove('bow');
  if(key=='qa'){SM.state='INCENSE';SM.que=null;Sound.bell();UI.render()}else{SM.state='IDLE';Shrine.open(+key)}
  app.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:FX.fast?1:380,easing:'ease-out'})}};
Tabs.el.id='bar';Tabs.el.setAttribute('role','tablist');
Tabs.el.innerHTML=Tabs.items.map(([k,n,s])=>`<button role="tab" data-t="${k}" aria-selected="false"><b>${n}</b><small>${s}</small></button>`).join('');
Tabs.el.onclick=e=>{const b=e.target.closest('button');if(b)Tabs.go(b.dataset.t)};
document.body.append(Tabs.el);
