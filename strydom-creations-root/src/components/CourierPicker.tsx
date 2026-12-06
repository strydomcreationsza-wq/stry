"use client";

import { COURIER_OPTIONS, formatRand } from "@/lib/config";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

type Props = {
  value: string;
  onChange: (id: string) => void;
};

export function CourierPicker({ value, onChange }: Props) {
  return (
    <div className="space-y-3">
      {COURIER_OPTIONS.map((option) => {
        const selected = value === option.id;
        return (
          <button
            key={option.id}
            type="button"
            onClick={() => onChange(option.id)}
            className={cn(
              "flex w-full items-start gap-3 rounded-2xl border p-4 text-left transition",
              selected
                ? "border-[#1d3a6e] bg-[#f6f2e2] shadow-sm"
                : "border-[#e6ddc4] bg-white hover:border-[#cfc298]",
            )}
          >
            <span
              className={cn(
                "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border",
                selected ? "border-[#1d3a6e] bg-[#1d3a6e] text-white" : "border-[#cfc298]",
              )}
            >
              {selected && <Check className="h-3 w-3" />}
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-semibold text-[#12233d]">{option.name}</span>
                <span className="text-sm font-semibold text-[#1d3a6e]">
                  + {formatRand(option.price)}
                </span>
              </span>
              <span className="mt-1 block text-sm text-[#51627d]">{option.description}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
