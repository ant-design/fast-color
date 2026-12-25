import { FastColor } from '../src';

describe('index', () => {
  it('mix should round', () => {
    const source = new FastColor('rgba(255, 255, 255, 0.1128)');
    const target = new FastColor('rgba(0, 0, 0, 0.93)');

    const mixed = source.mix(target, 50);

    expect(mixed.toRgbString()).toBe('rgba(128,128,128,0.52)');
  });

  it('rounds fractional channels to bytes only when serializing hex', () => {
    const color = new FastColor('rgba(0.49, 15.5, 254.8, 0.5)');
    expect(color.toHexString()).toBe('#0010ff80');
    expect(color.toRgb()).toEqual({ r: 0.49, g: 15.5, b: 254.8, a: 0.5 });
  });

  it.each([
    ['rgb(255.5,0,0)', '#ff0000'],
    ['rgb(0,255.5,0)', '#00ff00'],
    ['rgb(0,0,255.5)', '#0000ff'],
    ['rgba(255.5,15.5,101%,0.5)', '#ff10ff80'],
  ])('keeps each channel in %s within one byte', (input, expected) => {
    expect(new FastColor(input).toHexString()).toBe(expected);
  });

  it('keeps two hex digits per channel after fractional updates', () => {
    const color = new FastColor({ r: 127.5, g: 0, b: 2.2 }).setG(1.5);
    expect(color.toHexString()).toBe('#800202');
  });
});
