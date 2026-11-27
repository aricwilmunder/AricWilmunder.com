// Convert a standard 40-track, 18-sector, 128-byte ATX disk to ATR.
export function atxToAtr(bytes) {
 const v=new DataView(bytes.buffer,bytes.byteOffset,bytes.byteLength);
 const u16=p=>v.getUint16(p,true),u32=p=>v.getUint32(p,true);
 if(bytes.length<48 || String.fromCharCode(...bytes.subarray(0,4))!=='AT8X') throw Error('Not an ATX image');
 const out=new Uint8Array(16+720*128), seen=new Set();
 out.set([0x96,0x02,0x80,0x16,0x80,0]);
 for(let p=u32(28);p<u32(32);){
  const size=u32(p), track=bytes[p+8], count=u16(p+10), header=u32(p+20);
  if(size<32||p+size>bytes.length||track>=40||count!==18) throw Error('Unsupported ATX track');
  const list=p+header;
  if(list+8+count*8>p+size||bytes[list+4]!==1) throw Error('Invalid sector list');
  for(let i=0;i<count;i++){
   const q=list+8+i*8,n=bytes[q],status=bytes[q+1],offset=u32(q+4), id=track*18+n-1;
   if(n<1||n>18||status!==0||seen.has(id)||offset+128>size) throw Error('Nonstandard or damaged sector');
   seen.add(id);out.set(bytes.subarray(p+offset,p+offset+128),16+id*128);
  } p+=size;
 }
 if(seen.size!==720)throw Error('Incomplete disk');return out;
}
export function validateAtr(b){if(b.length<16||b[0]!==0x96||b[1]!==2)throw Error('Invalid ATR');const v=new DataView(b.buffer,b.byteOffset,b.byteLength);if((v.getUint16(2,true)+65536*b[6])*16!==b.length-16)throw Error('ATR size mismatch');return b;}
