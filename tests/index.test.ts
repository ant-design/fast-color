import { FastColor } from '../src';

describe('index', () => {
  it('keeps both endpoints exact when mixing colors', () => {
    const source = new FastColor('#11223301');
    const target = new FastColor('#445566fe');

    expect(source.mix(target, 0).equals(source)).toBe(true);
    expect(source.mix(target, 100).equals(target)).toBe(true);
    expect(source.mix(target, 0)).not.toBe(source);
    expect(source.mix(target, 100)).not.toBe(target);
    expect(source.tint(0).toHexString()).toBe('#11223301');
    expect(target.shade(0).toHexString()).toBe('#445566fe');
  });

  it('mix should round', () => {
    const source = new FastColor('rgba(255, 255, 255, 0.1128)');
    const target = new FastColor('rgba(0, 0, 0, 0.93)');

    const mixed = source.mix(target, 50);

    expect(mixed.toRgbString()).toBe('rgba(128,128,128,0.52)');
  });
});
