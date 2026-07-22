"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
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
          <motion.button
            key={cert.id}
            onClick={() => setSelected(cert)}
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            whileHover={{ y: -4 }}
            className="group relative overflow-hidden rounded-xl border border-line bg-surface text-left"
          >
            <div className="relative h-40 w-full overflow-hidden">
              <Image
                src={cert.image}
                alt={`${cert.title} certificate`}
                fill
                sizes="(max-width: 640px) 100vw, 33vw"
                className="object-cover blur-[2px] transition duration-500 group-hover:blur-0 group-hover:scale-105"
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
          </motion.button>
        ))}
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} labelledBy="cert-modal-title">
        {selected && (
          <div>
            <div className="relative h-56 w-full overflow-hidden rounded-xl sm:h-72">
              <Image
                src={selected.image}
                alt={`${selected.title} certificate preview`}
                fill
                sizes="(max-width: 768px) 100vw, 48rem"
                className="object-cover"
              />
            </div>
            <h3 id="cert-modal-title" className="mt-5 font-display text-xl font-semibold sm:text-2xl">
              {selected.title}
            </h3>
            <p className="mt-1 text-sm text-muted">
              {selected.issuer} · Issued {selected.date}
            </p>
            {selected.credentialUrl && (
              <a
                href={selected.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-ion px-5 py-2.5 text-sm font-medium text-void transition hover:opacity-90"
              >
                <ExternalLink size={16} /> Verify Credential
              </a>
            )}
          </div>
        )}
      </Modal>
    </>
  );
}
