---
title: Frameworks
section: how-to
order: 5
description: Dotastra in React, Vue, Svelte and Angular.
---

There is no component to use. Load the stylesheet once and name the font in your styles. Install the package first.

```sh
npm install @johnmorrisdotca/dotastra
```

## React

```jsx
import "@johnmorrisdotca/dotastra";
import { createRoot } from "react-dom/client";

function Title({ children, line }) {
  return (
    <>
      <h1 style={{ fontFamily: "Dotastra Nova, sans-serif", fontWeight: 700 }}>{children}</h1>
      <p style={{ fontFamily: "Dotastra Roma, sans-serif", fontWeight: 400 }}>{line}</p>
    </>
  );
}

createRoot(document.getElementById("app")).render(<Title line="BARS AND DOTS">DOTASTRA</Title>);
```

## Vue

```vue
<script setup>
import "@johnmorrisdotca/dotastra";

defineProps({ title: String, line: String });
</script>

<template>
  <h1>{{ title }}</h1>
  <p>{{ line }}</p>
</template>

<style scoped>
h1,
p {
  font-family: "Dotastra Nova", sans-serif;
  font-weight: 700;
  font-synthesis: none;
}

p {
  font-family: "Dotastra Roma", sans-serif;
  font-weight: 400;
}
</style>
```

```js no-check
import { createApp } from "vue";
import DotastraTitle from "./DotastraTitle.vue";

createApp(DotastraTitle, { title: "DOTASTRA", line: "BARS AND DOTS" }).mount("#app");
```

## Svelte

```svelte
<script>
  import "@johnmorrisdotca/dotastra";

  let { title, line } = $props();
</script>

<h1>{title}</h1>
<p>{line}</p>

<style>
  h1,
  p {
    font-family: "Dotastra Nova", sans-serif;
    font-weight: 700;
    font-synthesis: none;
  }

  p {
    font-family: "Dotastra Roma", sans-serif;
    font-weight: 400;
  }
</style>
```

```js no-check
import { mount } from "svelte";
import DotastraTitle from "./DotastraTitle.svelte";

mount(DotastraTitle, { target: document.getElementById("app"), props: { title: "DOTASTRA", line: "BARS AND DOTS" } });
```

## Angular

Add the stylesheet to your global styles:

```css
@import "@johnmorrisdotca/dotastra/index.css";
```

Then name the font in a component:

```ts no-check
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
```

The tests build this Angular example with esbuild and Angular's compiler in the browser, not with the Angular CLI.
