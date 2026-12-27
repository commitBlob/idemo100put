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
