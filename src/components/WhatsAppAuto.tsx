"use client";

import { useEffect, useRef, type FormEvent, type ReactNode } from "react";

// Onglet ouvert au clic, rempli une fois l'action enregistrée (sinon le navigateur bloque l'ouverture)
let pending: Window | null = null;

export function WhatsAppForm({
  action,
  enabled,
  className,
  children,
}: {
  action: (formData: FormData) => void | Promise<void>;
  enabled: boolean;
  className?: string;
  children: ReactNode;
}) {
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    if (!enabled) return;
    const button = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    // « Terminé » et « Client absent » ne préviennent pas le client
    if (button?.name === "status" && button.value !== "confirmed" && button.value !== "cancelled") return;
    pending = window.open("", "_blank");
    if (pending) pending.opener = null;
  }
  return (
    <form action={action} onSubmit={onSubmit} className={className}>
      {children}
    </form>
  );
}

/** Après l'action: envoie l'onglet en attente vers WhatsApp, ou le ferme s'il n'y a rien à envoyer. */
export function WhatsAppOpener({ url, stamp }: { url: string | null; stamp: number }) {
  const done = useRef<number | null>(null);
  useEffect(() => {
    if (done.current === stamp) return;
    done.current = stamp;
    const tab = pending;
    pending = null;
    if (!url) {
      tab?.close();
      return;
    }
    // On retire le paramètre: recharger la page ne doit pas rouvrir WhatsApp
    const here = new URL(window.location.href);
    here.searchParams.delete("notify");
    window.history.replaceState(window.history.state, "", here);
    if (tab && !tab.closed) tab.location.href = url;
    else window.location.assign(url);
  }, [url, stamp]);
  return null;
}
