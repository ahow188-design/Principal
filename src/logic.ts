import type {RecordData} from './types';
export const intervals=[1,3,7,14,30];
export function localDay(d=new Date()){return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`}
export function schedule(r:RecordData,correct:boolean,now=new Date()):RecordData { const index=correct?Math.min(r.interval+1,intervals.length):1; const due=new Date(now.getFullYear(),now.getMonth(),now.getDate()+intervals[index-1]); return {...r,interval:index,due:localDay(due)} }
export function award(r:RecordData, xp:number, today=localDay()){ return r.lastAward===today?{record:r,xp}:{record:{...r,lastAward:today},xp:xp+20} }
export const ranks=['見習勇者','教育探索者','校務實踐者','課程領航者','共好領導者','願景築夢者','卓越校長勇者'];
export function rank(xp:number){return ranks[Math.min(Math.floor(xp/100),6)]}
