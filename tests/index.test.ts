import { FastColor } from '../src';

describe('index', () => {
  it('mix should round', () => {
    const source = new FastColor('rgba(255, 255, 255, 0.1128)');
    const target = new FastColor('rgba(0, 0, 0, 0.93)');

    const mixed = source.mix(target, 50);

    expect(mixed.toRgbString()).toBe('rgba(128,128,128,0.52)');
  });

  it('setR/setG/setB should invalidate cached HSL/HSV values', () => {
    const fromHsl = new FastColor('hsl(0, 100%, 50%)');
    const yellow = fromHsl.setG(255);

    expect(yellow.toRgbString()).toBe('rgb(255,255,0)');
    expect(yellow.getHue()).toBe(60);
    expect(yellow.toHsl()).toEqual({ h: 60, s: 1, l: 0.5, a: 1 });
    expect(yellow.toHslString()).toBe('hsl(60,100%,50%)');
    expect(yellow.toHsv()).toEqual({ h: 60, s: 1, v: 1, a: 1 });
    expect(fromHsl.toHslString()).toBe('hsl(0,100%,50%)');

    const red = new FastColor('#ff0000');
    // Populate all HSL/HSV caches
    red.toHsl();
    red.toHsv();

    const black = red.setR(0);
    expect(black.toRgbString()).toBe('rgb(0,0,0)');
    expect(black.toHsl()).toEqual({ h: 0, s: 0, l: 0, a: 1 });
    expect(black.toHsv()).toEqual({ h: 0, s: 0, v: 0, a: 1 });

    const magenta = red.setB(255);
    expect(magenta.toRgbString()).toBe('rgb(255,0,255)');
    expect(magenta.getHue()).toBe(300);
    expect(magenta.toHslString()).toBe('hsl(300,100%,50%)');
  });

  it('setA should preserve cached HSL/HSV values', () => {
    const gray = new FastColor('hsl(120, 0%, 50%)');
    const translucent = gray.setA(0.5);

    expect(translucent.a).toBe(0.5);
    expect(translucent.getHue()).toBe(120);
    expect(translucent.toHsl()).toEqual({ h: 120, s: 0, l: 0.5, a: 0.5 });
  });
});
