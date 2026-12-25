import { mount } from "svelte";
import DotastraTitle from "./DotastraTitle.svelte";

mount(DotastraTitle, { target: document.getElementById("app"), props: { title: "DOTASTRA", line: "BARS AND DOTS" } });
