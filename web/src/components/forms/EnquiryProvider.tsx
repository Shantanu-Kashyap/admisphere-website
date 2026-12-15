"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { Modal } from "@/components/ui/Modal";
import { UniversityLogo } from "@/components/universities/UniversityLogo";
import mark from "@public/brand/admisphere-mark.png";
import { EnquiryForm } from "./EnquiryForm";

type Target = { university?: { name: string; shortName: string; city: string; state: string; logo?: string }; course?: string };

const EnquiryContext = createContext<(target?: Target) => void>(() => {});

export const useEnquiry = () => useContext(EnquiryContext);

// One site-wide enquiry modal; any "Enquire Now" button opens it with its college pre-filled.
export function EnquiryProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [state, setState] = useState<{ target: Target; path: string; key: number } | null>(null);

  const open = useCallback((t: Target = {}) => setState((s) => ({ target: t, path: pathname, key: (s?.key ?? 0) + 1 })), [pathname]);
  const close = useCallback(() => setState((s) => (s ? { ...s, path: "" } : s)), []);

  // Navigating away closes the modal.
  const target = state && state.path === pathname ? state.target : null;
  const uni = target?.university;

  return (
    <EnquiryContext.Provider value={open}>
      {children}
      <Modal
        open={!!target}
        onClose={close}
        label={uni ? `Enquire about ${uni.name}` : "Get free guidance"}
        header={
          <div className="flex items-center gap-4">
            {uni ? (
              <UniversityLogo name={uni.shortName} logo={uni.logo} className="size-14 shrink-0 text-lg" logoClassName="h-14 w-24 shrink-0" />
            ) : (
              <div className="grid size-14 shrink-0 place-items-center rounded-2xl bg-white p-1.5">
                <Image src={mark} alt="" className="h-auto w-full" />
              </div>
            )}
            <div>
              <h2 className="text-xl leading-tight font-extrabold sm:text-2xl">{uni ? `Enquire about ${uni.name}` : "Get Free Career Guidance"}</h2>
              <p className="mt-1 text-sm text-navy-100/80">
                {uni ? `${uni.city}, ${uni.state} · Fill the form and our counsellor will call you` : "Tell us a little about you — a counsellor will call you back"}
              </p>
            </div>
          </div>
        }
      >
        {target && <EnquiryForm key={state?.key} university={uni?.name} course={target.course} onDone={close} />}
      </Modal>
    </EnquiryContext.Provider>
  );
}
