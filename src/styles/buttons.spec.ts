describe('Disabled button style', () => {
  let host: HTMLElement;

  const background = (html: string): string => {
    host.innerHTML = html;
    return getComputedStyle(host.firstElementChild).backgroundColor;
  };

  beforeEach(() => host = document.body.appendChild(document.createElement('div')));
  afterEach(() => host.remove());

  it('greys out the buttons of the site', () => {
    expect(background('<button class="app-button--" disabled></button>')).not.toBe(background('<button class="app-button--"></button>'));
  });

  // Past days in the booking calendar are disabled buttons that belong to Angular Material
  it('leaves other buttons alone', () => {
    expect(background('<button disabled></button>')).not.toBe(background('<button class="app-button--" disabled></button>'));
  });
});

// Angular Material builds the date picker from plain buttons, so a site rule on `button:hover` repaints it.
// A script cannot hover, so this reads the style rules. scripts/browser-walk.js hovers the built site.
describe('Button hover style', () => {
  let host: HTMLElement;

  const rules = (list: CSSRuleList): CSSStyleRule[] => Array.from(list).reduce((found, rule: any) =>
    found.concat(rule.selectorText ? [rule] : rule.cssRules ? rules(rule.cssRules) : []), [] as CSSStyleRule[]);

  // The site's rules that would apply to the element while the pointer is on it
  const hoverRules = (html: string, pick: string): string[] => {
    host.innerHTML = html;
    const element = host.querySelector(pick);
    return Array.from(document.styleSheets)
      .reduce((found, sheet) => found.concat(rules(sheet.cssRules)), [] as CSSStyleRule[])
      .map(rule => rule.selectorText)
      .filter(selector => selector.includes(':hover') && element.matches(selector.replace(/:hover/g, ':not(.never)')));
  };

  beforeEach(() => host = document.body.appendChild(document.createElement('div')));
  afterEach(() => host.remove());

  it('leaves plain buttons, such as those of the date picker, alone', () => {
    expect(hoverRules('<button></button>', 'button')).toEqual([]);
  });

  it('still highlights the buttons of the site and of its dialogs', () => {
    expect(hoverRules('<button class="app-button--"></button>', 'button')).not.toEqual([]);
    expect(hoverRules('<div class="mat-mdc-dialog-container"><button class="close"></button></div>', 'button')).not.toEqual([]);
  });
});
