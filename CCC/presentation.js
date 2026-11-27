import {arrivalEvent} from './arrival.js';
import {inputPhase} from './director.js';
// Gate simulation at the original gameplay input boundary, not during menus.
export class Presentation {
 constructor(){this.reset()}
 reset(){this.phase='executing';this.boundary=false;this.queue=[];this.active=null;this.left=0;this.settle=0;this.seen=new Set();}
 observe(vm,events,enabled){if(!enabled){this.reset();return;}for(const e of events){if(!this.seen.has(e)){this.seen.add(e);if(e.type!=='monster.move')this.queue.push(e);}}for(const e of this.seen)if(!events.includes(e))this.seen.delete(e);if(!inputPhase(vm)){this.boundary=false;this.phase='executing';return;}if(!this.boundary){this.boundary=true;this.phase='presenting';this.next();}}
 next(){this.active=this.queue.shift()||null;if(this.active){this.phase='presenting';this.left=arrivalEvent(this.active)?3.4:this.active.type==='section.enter'?1.6:1.25;}else{this.phase='returning';this.settle=0;}}
 tick(dt,ready){if(this.phase==='presenting'){this.left-=dt;if(this.left<=0)this.next();}else if(this.phase==='returning'){this.settle+=dt;if((ready&&this.settle>=.3)||this.settle>=3)this.phase='awaiting';}}
 skip(){if(this.phase==='presenting'||this.phase==='returning'){this.queue=[];this.active=null;this.phase='returning';this.settle=0;}}
 get blocked(){return this.phase==='presenting'||this.phase==='returning'}
 get tactical(){return this.phase==='returning'||this.phase==='awaiting'}
}
