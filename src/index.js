const CYCLE=90;
function toMinutes(hhmm){
  const m=String(hhmm).match(/^(\d{1,2}):(\d{2})$/);
  if(!m||Number(m[1])>23||Number(m[2])>59) throw new RangeError('expected HH:MM');
  return Number(m[1])*60+Number(m[2]);
}
const fmt=min=>{const v=((min%1440)+1440)%1440;return String(Math.floor(v/60)).padStart(2,'0')+':'+String(v%60).padStart(2,'0');};
// Wake-up times if you go to bed at `bedtime` (latency = minutes to fall asleep)
export function wakeTimes(bedtime,{latency=14,cycles=[4,5,6]}={}){
  const start=toMinutes(bedtime)+latency;
  return cycles.map(c=>({cycles:c,sleepMinutes:c*CYCLE,wake:fmt(start+c*CYCLE),recommended:c>=5}));
}
// Bedtimes if you must wake at `wake`
export function bedTimes(wake,{latency=14,cycles=[4,5,6]}={}){
  const end=toMinutes(wake);
  return cycles.map(c=>({cycles:c,sleepMinutes:c*CYCLE,bed:fmt(end-c*CYCLE-latency),recommended:c>=5}));
}
export function sleepDuration(bed,wake){
  let diff=toMinutes(wake)-toMinutes(bed);
  if(diff<=0) diff+=1440;
  return {minutes:diff,hours:Math.round(diff/6)/10,fullCycles:Math.floor(diff/CYCLE)};
}
