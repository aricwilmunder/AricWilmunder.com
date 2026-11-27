// Approximate POKEY output: four independent oscillators, not cycle-accurate.
export class AudioOutput {
 enable(){try{if(!this.ctx){const C=globalThis.AudioContext||globalThis.webkitAudioContext;if(!C)return;this.ctx=new C();this.voices=Array.from({length:4},()=>{const osc=this.ctx.createOscillator(),gain=this.ctx.createGain();osc.type='square';gain.gain.value=0;osc.connect(gain);gain.connect(this.ctx.destination);osc.start();return {osc,gain}})}this.ctx.resume().catch(()=>{});}catch(e){console.warn('Audio unavailable',e)}}
 update(m){if(!this.ctx)return;const t=this.ctx.currentTime;this.voices.forEach(({osc,gain},c)=>{osc.frequency.setTargetAtTime(63920/(2*(m[0xd200+c*2]+1)),t,.005);gain.gain.setTargetAtTime((m[0xd201+c*2]&15)/15*.035,t,.005)})}
 silence(){if(this.ctx)for(const {gain} of this.voices)gain.gain.setTargetAtTime(0,this.ctx.currentTime,.005)}
}
