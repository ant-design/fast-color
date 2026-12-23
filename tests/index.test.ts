import { FastColor } from '../src';

describe('index', () => {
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
