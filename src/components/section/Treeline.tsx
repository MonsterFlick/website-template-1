"use client";
import { useEffect, useRef, useState } from "react";
import styles from "./Footer.module.css";
import { sound } from "../../lib/sound";
import { lake } from "./lake";
import { SHOP_CONFIG } from "@/data/catalog";

const clock = new Intl.DateTimeFormat("en-US", {
  timeZone: SHOP_CONFIG.timeZone,
  hour: "numeric",
  minute: "2-digit",
});

export function Treeline() {
  const [time, setTime] = useState("");
  const scene = useRef<HTMLCanvasElement>(null);
  const engine = useRef<ReturnType<typeof lake> | null>(null);

  useEffect(() => {
    let timer: number;
    function tick() {
      setTime(clock.format(new Date()));
      timer = window.setTimeout(tick, 60000 - (Date.now() % 60000));
    }
    tick();
    engine.current = lake(scene.current!);
    return () => {
      clearTimeout(timer);
      engine.current?.dispose();
    };
  }, []);

  return (
    <>
      <div className={styles.time}>
        <span>
          {SHOP_CONFIG.portLocation} · <time>{time}</time> {SHOP_CONFIG.timeZoneLabel}
        </span>
      </div>
      <div className={styles.landscape}>
        <canvas
          ref={scene}
          className={styles.scene}
          aria-hidden="true"
          onPointerMove={(e) =>
            engine.current?.interact(
              e.nativeEvent.offsetX,
              e.nativeEvent.offsetY,
              false,
            )
          }
          onPointerLeave={() => engine.current?.leave()}
          onClick={(e) => {
            sound.splash();
            engine.current?.interact(
              e.nativeEvent.offsetX,
              e.nativeEvent.offsetY,
              true,
            );
          }}
        />
        <button
          type="button"
          className={styles.angler}
          aria-label="Cast fishing line"
          onClick={() => {
            sound.cast();
            engine.current?.cast();
          }}
        />
      </div>
    </>
  );
}
