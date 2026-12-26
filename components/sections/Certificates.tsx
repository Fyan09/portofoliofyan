"use client";

import { useState } from "react";
import Image from "next/image";
import { Award, ExternalLink } from "lucide-react";
import { CERTIFICATES } from "@/lib/data";
import { CertificateItem } from "@/lib/types";
import Modal from "@/components/ui/Modal";

export default function Certificates() {
  const [selected, setSelected] = useState<CertificateItem | null>(null);

  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {CERTIFICATES.map((cert, i) => (
          <button
            key={cert.id}
            onClick={() => setSelected(cert)}
            className="group relative overflow-hidden transition hover:-translate-y-1 hover:border-accent/40 rounded-xl border border-line bg-surface text-left"
          >
            <div className="relative h-40 w-full overflow-hidden">
              <Image
                src={cert.image}
                alt={`${cert.title} certificate`}
                fill
                sizes="(max-width: 640px) 100vw, 33vw"
                className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-void/40 opacity-0 transition group-hover:opacity-100">
                <Award className="text-accent" size={22} />
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-display text-sm font-semibold leading-snug sm:text-base">
                {cert.title}
              </h3>
              <p className="mt-1 text-xs text-muted">
                {cert.issuer} · {cert.date}
              </p>
            </div>
          </button>
        ))}
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} labelledBy="cert-modal-title">
        {selected && (
          <div>
            <div className="relative h-[55vh] w-full overflow-hidden rounded-xl bg-void">
              <Image
                src={selected.image}
                alt={`${selected.title} certificate preview`}
                fill
                sizes="(max-width: 768px) 100vw, 48rem"
                className="object-contain"
              />
            </div>
            <h3 id="cert-modal-title" className="mt-5 font-display text-xl font-semibold sm:text-2xl">
              {selected.title}
            </h3>
            <p className="mt-1 text-sm text-muted">
              {selected.issuer} · Terbit {selected.date}
            </p>
            {selected.credentialUrl && (
              <a
                href={selected.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-ion px-5 py-2.5 text-sm font-medium text-void transition hover:opacity-90"
              >
                <ExternalLink size={16} /> Lihat Sertifikat
              </a>
            )}
          </div>
        )}
      </Modal>
    </>
  );
}
