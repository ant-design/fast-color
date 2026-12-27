import { FastColor } from '../src';

describe('index', () => {
  it('keeps opacity exact at both endpoints when mixing colors', () => {
    const source = new FastColor('#11223301');
    const target = new FastColor('#445566fe');

    expect(source.mix(target, 0).equals(source)).toBe(true);
    expect(source.mix(target, 100).equals(target)).toBe(true);
    expect(source.mix(target, 0)).not.toBe(source);
    expect(source.mix(target, 100)).not.toBe(target);
    expect(source.tint(0).toHexString()).toBe('#11223301');
    expect(target.shade(0).toHexString()).toBe('#445566fe');
  });

  it('keeps the existing RGB rounding at both endpoints', () => {
    const rgb = new FastColor({ r: 1.5, g: 2, b: 3, a: 0.1234 });
    const black = new FastColor('#000');

    for (const mixed of [rgb.mix(black, 0), black.mix(rgb, 100)]) {
      expect(mixed.toHexString()).toBe('#0202031f');
      expect(mixed.a).toBe(0.1234);
    }
  });

  it('derives endpoint hue from the current RGB channels', () => {
    const red = new FastColor('#f00');
    red.toHsl();
    const yellow = red.setG(255);

    expect(yellow.mix(red, 0).getHue()).toBe(60);
    expect(red.mix(yellow, 100).getHue()).toBe(60);
  });

  it('mix should round', () => {
    const source = new FastColor('rgba(255, 255, 255, 0.1128)');
    const target = new FastColor('rgba(0, 0, 0, 0.93)');

    const mixed = source.mix(target, 50);

    expect(mixed.toRgbString()).toBe('rgba(128,128,128,0.52)');
  });
});
