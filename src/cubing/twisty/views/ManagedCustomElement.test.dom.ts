import { expect } from "../../../test/chai-workarounds/index.ts";
import { ManagedCustomElement } from "./ManagedCustomElement.ts";

class TestElement extends ManagedCustomElement {
  addSheet(cssSource: CSSStyleSheet) {
    this.addCSS(cssSource);
  }
  removeSheet(cssSource: CSSStyleSheet) {
    this.removeCSS(cssSource);
  }
}
customElements.define("test-managed-custom-element", TestElement);

it("removeCSS removes only the given sheet", () => {
  const elem = new TestElement();
  const [a, b, c] = [
    new CSSStyleSheet(),
    new CSSStyleSheet(),
    new CSSStyleSheet(),
  ];
  for (const sheet of [a, b, c]) {
    elem.addSheet(sheet);
  }
  elem.removeSheet(b);
  const sheets = elem.shadow.adoptedStyleSheets;
  expect(sheets.length).to.equal(2);
  expect(sheets[0]).to.equal(a);
  expect(sheets[1]).to.equal(c);
  // Removing a sheet that is not present is a no-op.
  elem.removeSheet(b);
  expect(elem.shadow.adoptedStyleSheets.length).to.equal(2);
});
