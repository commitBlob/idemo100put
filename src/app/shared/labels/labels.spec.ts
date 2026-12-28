import { getLabel, labels } from './labels.data';

describe('Labels', () => {
  it('have a text in both languages', () => {
    Object.keys(labels).forEach(key => {
      expect(labels[key].eng).withContext(`${key} has no English text`).toBeTruthy();
      expect(labels[key].cro).withContext(`${key} has no Croatian text`).toBeTruthy();
    });
  });

  it('are returned in the requested language', () => {
    expect(getLabel('nav.home', 'eng')).toBe('Home');
    expect(getLabel('nav.home', 'cro')).toBe('Početna');
  });
});
