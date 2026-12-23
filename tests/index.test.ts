import { FastColor } from '../src';

describe('index', () => {
  it.each(['hsl', 'hsv', 'hsb'])(
    'falls back to zero for an overflowing %s hue',
    (format) => {
      for (const hue of ['1e309', '-1e309']) {
        const value = new FastColor(`${format}(${hue} 100% 50%)`);
        const expected = new FastColor(`${format}(0 100% 50%)`);
        expect(value.getHue()).toBe(0);
        expect(value.toRgb()).toEqual(expected.toRgb());
        expect(value.toHslString()).toBe(expected.toHslString());
      }
    },
  );

  it('keeps exponential notation within the same channel', () => {
    const source = new FastColor({ h: 1e-7, s: 1, l: 0.5, a: 0.25 });
    expect(new FastColor(source.toHslString()).toRgb()).toEqual(source.toRgb());
    expect(new FastColor('rgb(-1e1 2E+1 30 / 5e-1)').toRgb()).toEqual({
      r: 0,
      g: 20,
      b: 30,
      a: 0.5,
    });
  });

  it.each([
    ['hsl(-120, 100%, 50%)', '#0000ff'],
    ['hsl(-60deg 100% 50%)', '#ff00ff'],
    ['hsl(0 120% 150%)', '#ffffff'],
    ['hsv(-120, 150%, 100%)', '#0000ff'],
    ['hsb(240 100% -10%)', '#000000'],
    ['rgb(-20, 10, 10)', '#000a0a'],
    ['rgb(500, 0, 0)', '#ff0000'],
    ['rgb(-10% 150% +50%)', '#00ff80'],
  ])('parses signed and out-of-range channels in %s', (input, hex) => {
    expect(new FastColor(input).toHexString()).toBe(hex);
  });

  it.each([
    ['rgba(0, 51, 255, -0.1)', 0],
    ['rgba(0, 51, 255, 2)', 1],
    ['hsl(120 50% 50% / -25%)', 0],
    ['hsv(0 100% 100% / 150%)', 1],
  ] as const)('clamps the alpha channel in %s', (input, alpha) => {
    expect(new FastColor(input).a).toBe(alpha);
  });

  it('mix should round', () => {
    const source = new FastColor('rgba(255, 255, 255, 0.1128)');
    const target = new FastColor('rgba(0, 0, 0, 0.93)');

    const mixed = source.mix(target, 50);

    expect(mixed.toRgbString()).toBe('rgba(128,128,128,0.52)');
  });
});
