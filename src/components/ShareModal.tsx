"use client";

import { useEffect, useState } from "react";
import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  QrCode,
  Share2,
  X,
} from "lucide-react";
import { QRCodeSVG } from "qrcode.react";

type ShareModalProps = {
  open: boolean;
  onClose: () => void;
  pollId: string;
  question: string;
};

export default function ShareModal({
  open,
  onClose,
  pollId,
  question,
}: ShareModalProps) {
  const [origin, setOrigin] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  if (!open) return null;

  const url = `${origin}/poll/${pollId}`;
  const encodedUrl = encodeURIComponent(url);
  const encodedText = encodeURIComponent(`Vote in this live poll: ${question}`);

  async function handleCopy() {
    await navigator.clipboard.writeText(url);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <Share2 className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-base font-bold text-slate-900">Share Poll</h3>
              <p className="line-clamp-1 text-xs text-slate-500">{question}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            aria-label="Close share dialog"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scannable QR Code */}
        <div className="mt-5 flex flex-col items-center rounded-xl border border-slate-200 bg-slate-50 p-5">
          <div className="rounded-xl bg-white p-3 shadow-sm ring-1 ring-slate-200">
            <QRCodeSVG value={url} size={148} />
          </div>
          <p className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
            <QrCode className="h-3.5 w-3.5 text-slate-400" />
            Participants can scan to open &amp; vote
          </p>
        </div>

        {/* Direct Link */}
        <div className="mt-4 flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-1.5">
          <input
            readOnly
            value={url}
            onFocus={(e) => e.currentTarget.select()}
            className="min-w-0 flex-1 bg-transparent px-2 font-mono text-xs text-slate-800 outline-none"
          />
          <button
            type="button"
            onClick={handleCopy}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-white transition ${
              copied ? "bg-emerald-600" : "bg-slate-900 hover:bg-slate-800"
            }`}
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copy
              </>
            )}
          </button>
        </div>

        {/* Social & Open */}
        <div className="mt-4 grid grid-cols-3 gap-2">
          <a
            href={`https://wa.me/?text=${encodedText}%20${encodedUrl}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-slate-200 py-2 text-center text-xs font-semibold text-slate-700 hover:bg-emerald-50 hover:text-emerald-700"
          >
            WhatsApp
          </a>
          <a
            href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-slate-200 py-2 text-center text-xs font-semibold text-slate-700 hover:bg-sky-50 hover:text-sky-700"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:?subject=${encodedText}&body=${encodedUrl}`}
            className="inline-flex items-center justify-center gap-1 rounded-lg border border-slate-200 py-2 text-xs font-semibold text-slate-700 hover:bg-indigo-50 hover:text-indigo-700"
          >
            <Mail className="h-3.5 w-3.5" />
            Email
          </a>
        </div>

        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-xl bg-indigo-600 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          <ExternalLink className="h-4 w-4" />
          Open Voting Page
        </a>
      </div>
    </div>
  );
}