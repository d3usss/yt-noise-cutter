class TestSwitch extends HTMLElement {
  checked = false;

  connectedCallback() {
    this.setAttribute("role", "switch");

    const label = this.parentElement?.querySelector(`label[for="${this.id}"]`);
    if (label?.textContent) {
      this.setAttribute("aria-label", label.textContent.trim());
    }

    this.addEventListener("click", () => {
      this.checked = !this.checked;
      this.setAttribute("aria-checked", String(this.checked));
      this.dispatchEvent(new Event("change", { bubbles: true }));
    });
  }
}

customElements.define("wa-switch", TestSwitch);
