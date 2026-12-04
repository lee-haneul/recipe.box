customElements.define(
  "category-button",
  class extends HTMLElement {
    //Instantiate our new component
    constructor() {
      //tells element to inherit parent class properties
      super();
      //tell us if the code is running
      console.log("running", this);
    }
  },
);
