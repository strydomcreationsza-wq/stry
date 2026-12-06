"use client";

import { useState } from "react";
import { Copy, Check, Landmark } from "lucide-react";
import { BANK } from "@/lib/config";

type Row = { label: string; value: string; mono?: boolean };

export function BankDetails({ reference }: { reference?: string }) {
  const rows: Row[] = [
    { label: "Bank", value: BANK.bankName },
    { label: "Account name", value: BANK.accountName },
    { label: "Account number", value: BANK.accountNumber, mono: true },
    { label: "Branch", value: BANK.branch },
    { label: "Branch code (EFT)", value: BANK.branchCode, mono: true },
    { label: "Account type", value: BANK.accountType },
    { label: "SWIFT", value: BANK.swift, mono: true },
    ...(reference
      ? [{ label: "Payment reference", value: reference, mono: true }]
      : []),
  ];

  return (
    <div className="rounded-2xl border border-[#e6ddc4] bg-white">
      <div className="flex items-center gap-2 border-b border-[#eee6d2] px-4 py-3 sm:px-5">
        <Landmark className="h-4 w-4 text-[#1d3a6e]" />
        <p className="font-semibold text-[#12233d]">Standard Bank — EFT details</p>
      </div>
      <dl className="divide-y divide-[#f1ebd8]">
        {rows.map((row) => (
          <BankRow key={row.label} row={row} />
        ))}
      </dl>
      {reference && (
        <p className="border-t border-[#eee6d2] bg-[#fdfcf7] px-4 py-3 text-xs text-[#51627d] sm:px-5">
          Please use your order number as the payment reference so we can match your payment quickly.
        </p>
      )}
    </div>
  );
}

function BankRow({ row }: { row: Row }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(row.value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // ignore
    }
  }

  return (
    <div className="flex items-center justify-between gap-3 px-4 py-3 sm:px-5">
      <div className="min-w-0">
        <dt className="text-xs uppercase tracking-[0.1em] text-[#b07c24]">{row.label}</dt>
        <dd
          className={`mt-0.5 truncate text-sm text-[#12233d] ${row.mono ? "font-mono tracking-wide" : ""}`}
        >
          {row.value}
        </dd>
      </div>
      <button
        type="button"
        onClick={copy}
        className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#e6ddc4] px-3 py-1.5 text-xs font-medium text-[#1d3a6e] transition hover:bg-[#f6f2e2]"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-[#128C4A]" /> Copied
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" /> Copy
          </>
        )}
      </button>
    </div>
  );
}
