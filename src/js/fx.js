/* ===== HIỆU ỨNG ===== */
const FX={fast:false,busy:false,gen:0,wait(ms){return new Promise(r=>setTimeout(r,this.fast?60:ms))}};
