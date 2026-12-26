import { FastColor } from '../src';

describe('index', () => {
  it.each([
    ['RGB(12 34 56)', 'rgb(12 34 56)'],
    ['rGbA(100%, 0%, 0%, 0.5)', 'rgba(100%, 0%, 0%, 0.5)'],
    ['HsL(120deg 100% 50%)', 'hsl(120deg 100% 50%)'],
    [' HSLA(240 100% 50% / 25%) ', 'hsla(240 100% 50% / 25%)'],
    ['HSV(120 50% 50%)', 'hsv(120 50% 50%)'],
    ['HsB(120 50% 50%)', 'hsb(120 50% 50%)'],
    ['AliceBlue', 'aliceblue'],
    ['#AbC', '#abc'],
  ])('parse %s like %s', (input, expected) => {
    expect(new FastColor(input).toRgb()).toEqual(
      new FastColor(expected).toRgb(),
    );
  });

  it('recognizes the transparent keyword regardless of case', () => {
    const transparent = new FastColor(' Transparent ');
    expect(transparent.toRgb()).toEqual({ r: 0, g: 0, b: 0, a: 0 });
    expect(transparent.onBackground('#123456').toHexString()).toBe('#123456');
  });

  it('mix should round', () => {
    const source = new FastColor('rgba(255, 255, 255, 0.1128)');
    const target = new FastColor('rgba(0, 0, 0, 0.93)');

    const mixed = source.mix(target, 50);

    expect(mixed.toRgbString()).toBe('rgba(128,128,128,0.52)');
  });
});
