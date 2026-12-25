import "@angular/compiler";
import { Component } from "@angular/core";
import { bootstrapApplication } from "@angular/platform-browser";

@Component({
  selector: "app-title",
  template: `<h1>DOTASTRA</h1><p>BARS AND DOTS</p>`,
  styles: `
    h1 { font: 700 3rem "Dotastra Nova", sans-serif; }
    p { font: 400 1.5rem "Dotastra Roma", sans-serif; }
  `,
})
class TitleComponent {}

bootstrapApplication(TitleComponent);
