import {describe,it,expect} from 'vitest';
import {runeStatus} from '../src/magic-help';

describe('rune countdown presentation',()=>{
  it('distinguishes unstarted from activation on tick zero',()=>{
    expect(runeStatus(160,undefined,100)).toEqual({phase:'sleeping',seconds:16});
    expect(runeStatus(160,0,100)).toEqual({phase:'active',seconds:6});
  });
  it('shows the last active tick and expiry without negative time',()=>{
    expect(runeStatus(160,20,179)).toEqual({phase:'active',seconds:1});
    expect(runeStatus(160,20,180)).toEqual({phase:'spent',seconds:0});
    expect(runeStatus(160,20,500)).toEqual({phase:'spent',seconds:0});
  });
});
