import {describe,it,expect} from 'vitest';
import {schedule,award,rank} from './logic';
import {blankRecord} from './types';
describe('學習規則',()=>{it('答對依序排程，答錯回到一天',()=>{let r=blankRecord();r=schedule(r,true,new Date(2026,0,1));expect(r.due).toBe('2026-01-02');r=schedule(r,true,new Date(2026,0,2));expect(r.due).toBe('2026-01-05');r=schedule(r,false,new Date(2026,0,3));expect(r.due).toBe('2026-01-04')});it('同題同日不重複給 XP',()=>{const a=award(blankRecord(),0,'2026-01-01');expect(award(a.record,a.xp,'2026-01-01').xp).toBe(20)});it('最多七級',()=>expect(rank(9999)).toBe('卓越校長勇者'))});
