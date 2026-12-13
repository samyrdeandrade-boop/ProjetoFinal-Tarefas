export function mockDialog(): void {

    const prototype = Object.getPrototypeOf(
        document.createElement('dialog')
    );

    if (typeof prototype.showModal !== 'function') {

        Object.defineProperty(prototype, 'showModal', {
            configurable: true,
            writable: true,
            value: function (this: HTMLDialogElement): void {
                this.setAttribute('open', '');
            }
        });

    }

    if (typeof prototype.close !== 'function') {

        Object.defineProperty(prototype, 'close', {
            configurable: true,
            writable: true,
            value: function (this: HTMLDialogElement): void {
                this.removeAttribute('open');
            }
        });

    }
}