/* ===== ÂM THANH (Web Audio) ===== */
const Sound={on:true,ctx:null,
 tone(f,dur,vol,type='sine'){if(!this.on)return;const C=window.AudioContext||window.webkitAudioContext;if(!C)return;
  const c=this.ctx||(this.ctx=new C());c.resume();const o=c.createOscillator(),g=c.createGain(),t=c.currentTime;
  o.type=type;o.frequency.value=f;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g).connect(c.destination);o.start(t);o.stop(t+dur)},
 bell(){[220,443,667].forEach((f,i)=>this.tone(f,3-i*.6,.18/(i+1)))},
 mo(){this.tone(420,.15,.3,'triangle')},
 clack(){this.tone(600+Math.random()*700,.06,.12,'square')}};
