/* ===== STATE MACHINE ===== */
const SM={state:'IDLE',topic:'Bình an',que:null,
 next:{IDLE:['INCENSE'],INCENSE:['BOW_1'],BOW_1:['BOW_2'],BOW_2:['BOW_3'],BOW_3:['WISH'],WISH:['SHAKE'],SHAKE:['RESULT'],RESULT:['WISH','IDLE']},
 go(s){if(!this.next[this.state].includes(s))return;this.state=s;UI.render()}};
