import { mount } from "svelte";
import App from "./App.svelte";
import "./stil.css";
import "./pult.css";

const app = mount(App, {
  target: document.getElementById("app")!,
});

export default app;
