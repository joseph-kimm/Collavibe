import { describe, it, expect } from 'vitest';
import { scrollCamera } from '../public/tree-layout.js';
describe('tree wheel scrolling',()=>{
 const layout={width:1400,height:1800},viewport={width:900,height:600};
 it('reveals content below the viewport at the current zoom',()=>expect(scrollCamera({x:24,y:24,scale:1},layout,viewport,0,400)).toEqual({x:24,y:-376,scale:1}));
 it('stops at the bottom so subsequent wheel events can scroll the page',()=>{const bottom=scrollCamera({x:24,y:24,scale:1},layout,viewport,0,5000);expect(bottom.y).toBe(-1224);expect(scrollCamera(bottom,layout,viewport,0,100)).toEqual(bottom);});
 it('lets a fully fitted diagram pass ordinary scrolling to the page',()=>{const c={x:100,y:30,scale:.25};expect(scrollCamera(c,layout,viewport,0,100)).toEqual(c);});
 it('supports horizontal motion and reversing to the top',()=>{const c=scrollCamera({x:24,y:-600,scale:1},layout,viewport,150,-900);expect(c).toEqual({x:-126,y:24,scale:1});});
});
