"use client";

import { Mail, MessageCircle } from "lucide-react";
import { SHOP_CONFIG } from "@/data/catalog";
import { Treeline } from "./Treeline";
import styles from "./Footer.module.css";

export function Footer({ quote }: { quote?: string }) {
  return (
    <footer id="footer-section" className={styles.footer}>
      <h2>Fresh from the morning pier.</h2>
      <p>
        Wild day-boat catch landed at dawn in {SHOP_CONFIG.portLocation} and
        packed on crushed ice to order.
      </p>
      <nav aria-label="Contact">
        <a
          href={`https://wa.me/${SHOP_CONFIG.whatsappNumber}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <MessageCircle size={18} strokeWidth={1.75} />
          Order on WhatsApp
        </a>
        <a
          href={`mailto:${SHOP_CONFIG.email}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Email"
          title="Email"
        >
          <Mail size={18} strokeWidth={1.75} />
        </a>
      </nav>
      <Treeline />
      {quote && <blockquote>{quote}</blockquote>}
      <p style={{ marginTop: '2rem', fontSize: '0.75rem', opacity: 0.72, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
        <a
          href="https://sowebuild.in"
          target="_blank"
          rel="noopener noreferrer"
          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'inherit', textDecoration: 'none' }}
        >
          <img src="/brand/sowebuild-symbol.svg" alt="SoWeBuild" width={14} height={14} />
          <span>Crafted by sowebuild.in</span>
        </a>
      </p>
    </footer>
  );
}
