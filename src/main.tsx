import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import "./index.css";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(useGSAP, ScrollTrigger);
gsap.registerEffect({
  name: "aaa",
  effect: (targets: gsap.TweenTarget, config: { duration?: number }) => {
    console.log("targets", targets);
    console.log("config", config);
    return gsap.to(targets, {
      duration: config.duration,
      opacity: 0,
      yoyo: true,
      repeat: -1,
    });
  },
  defaults: { duration: 1 }, //مقادیر پیش‌فرض برای تنظیمات
  extendTimeline: true, // اختیاری: اجازه می‌ده افکت روی تایم‌لاین‌ها فراخوانی بشه
});
gsap.defaults({
  ease: "none",
  duration: 1,
});

createRoot(document.getElementById("root")!).render(<App />);
