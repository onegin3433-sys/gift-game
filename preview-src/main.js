import { createTLottiePlayer } from "tlottie/vanilla";
import "tlottie/vanilla/style.css";

const host = document.getElementById("player");
const status = document.getElementById("status");
host.classList.add("tlottie-player");
host.style.width = "100%";
host.style.height = "100%";

try {
  const { tlottie, destroy } = createTLottiePlayer(host, {
    src: "/redo-animation.json?v=original-vpn-telegram-tgs",
    loop: true,
    autoplay: true,
    forceRender: true,
    reportFrames: true
  });
  window.__vpnTgsFrame = 0;
  tlottie.on("load", () => {
    status.textContent = "ОРИГИНАЛЬНАЯ АНИМАЦИЯ TELEGRAM · VPN";
  });
  tlottie.on("frame", ({ frames }) => {
    window.__vpnTgsFrame = frames?.current ?? window.__vpnTgsFrame;
  });
  tlottie.on("error", ({ error }) => {
    console.error("TGS renderer error:", error);
    status.textContent = "ОШИБКА: " + (error?.message || "неизвестная ошибка");
  });
  window.addEventListener("pagehide", () => destroy(), { once: true });
} catch (error) {
  console.error("TGS player initialization failed:", error);
  status.textContent = "НЕ УДАЛОСЬ ЗАПУСТИТЬ TGS-ПРОИГРЫВАТЕЛЬ";
}
