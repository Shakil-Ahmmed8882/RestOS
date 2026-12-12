"use client";

import { Icon } from "@iconify/react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { MultipageModal } from "@/components/rest-os-ui/modal/multipage-modal/MultipageModal";
import { useMultipageModalSelector } from "@/components/rest-os-ui/modal/multipage-modal/provider/MultipageModalContext";
import { usePlaceOrderAndPay } from "@/modules/checkout/hooks/usePlaceOrderAndPay";

type Props = { open: boolean; setOpen: (open: boolean) => void };
type Provider = "sslcommerz" | "bkash";

const PHASE_LABEL: Record<"idle" | "placing" | "opening" | "redirecting", string> = {
  idle: "Continue to payment",
  placing: "Placing your order…",
  opening: "Opening secure payment…",
  redirecting: "Redirecting to SSLCommerz…",
};

const bkashSandbox = (process.env.NEXT_PUBLIC_BKASH_BASE_URL || "").includes("sandbox");
const successWallets = ["01770618575", "01929918378", "01770618576", "01877722345", "01619777282", "01619777283"];
const failureWallets = [
  { number: "01823074818", reason: "Debit Block" },
  { number: "01823074817", reason: "Insufficient Balance" },
];

function CopyButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={() => void copy()}
      className="inline-flex h-10 min-w-[54px] items-center justify-center gap-1.5 rounded-lg border border-zinc-200 bg-transparent px-[11px] text-xs font-semibold text-foreground transition-colors hover:border-primary/25 hover:bg-primary/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary dark:border-white/10 dark:hover:border-primary/25 dark:hover:bg-primary/[0.12]"
    >
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

function MethodChoicePage({
  provider,
  setProvider,
  items,
  subtotal,
  itemCount,
  isLoading,
  phase,
  runWithProvider,
}: {
  provider: Provider;
  setProvider: (provider: Provider) => void;
  items: ReturnType<typeof usePlaceOrderAndPay>["items"];
  subtotal: number;
  itemCount: number;
  isLoading: boolean;
  phase: "idle" | "placing" | "opening" | "redirecting";
  runWithProvider: ReturnType<typeof usePlaceOrderAndPay>["runWithProvider"];
}) {
  const { goTo } = useMultipageModalSelector();
  const continueToPayment = () => {
    if (provider === "bkash" && bkashSandbox) {
      goTo("bkash-wallets");
      return;
    }
    void runWithProvider(provider);
  };

  return (
    <section aria-label="Choose payment method" className="overflow-hidden rounded-[20px] bg-white text-zinc-950 dark:bg-[#17171a] dark:text-[#f5f5f6]">
      <header className="px-6 pb-4 pt-6 sm:px-[34px] sm:pb-[18px] sm:pt-[30px]">
        <p className="text-[11px] font-semibold uppercase tracking-[.13em] text-zinc-500 dark:text-[#a3a3aa]">Payment method</p>
        <h2 className="mb-[7px] mt-1.5 text-[27px] font-semibold leading-tight tracking-[-.035em]">Choose how to pay</h2>
        <p className="m-0 text-sm leading-relaxed text-zinc-500 dark:text-[#a3a3aa]">You’ll return to RestOS after the secure payment step.</p>
      </header>

      <div className="grid gap-6 px-6 pb-6 sm:grid-cols-[1.1fr_.9fr] sm:gap-[42px] sm:px-[34px] sm:pb-[30px]">
        <section aria-label="Payment providers" className="grid content-start gap-3">
          <button
            type="button"
            aria-pressed={provider === "sslcommerz"}
            onClick={() => setProvider("sslcommerz")}
            className={`grid min-h-[78px] grid-cols-[110px_1fr] items-center gap-4 rounded-xl border px-[15px] py-[13px] text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${provider === "sslcommerz" ? "border-primary bg-primary/[0.07]" : "border-zinc-300 bg-transparent hover:bg-primary/[0.04] dark:border-[#303035] dark:hover:bg-primary/[0.08]"}`}
          >
            <img src="/images/payment-logos/sslcommerz.png" alt="SSLCommerz" className="h-[45px] w-[100px] object-contain" />
            <span><strong className="block text-sm">SSLCommerz</strong><small className="mt-0.5 block text-[11px] text-zinc-500 dark:text-[#a3a3aa]">Pick Mobile Banking for bKash, Nagad or Rocket</small></span>
          </button>
          <button
            type="button"
            aria-pressed={provider === "bkash"}
            onClick={() => setProvider("bkash")}
            className={`grid min-h-[78px] grid-cols-[110px_1fr] items-center gap-4 rounded-xl border px-[15px] py-[13px] text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${provider === "bkash" ? "border-primary bg-primary/[0.07]" : "border-zinc-300 bg-transparent hover:bg-primary/[0.04] dark:border-[#303035] dark:hover:bg-primary/[0.08]"}`}
          >
            <span className="flex h-[45px] w-[86px] items-center justify-center">
              <img src="/images/payment-logos/bkash.svg" alt="bKash" className="h-full w-full object-contain dark:hidden" />
              <img src="/images/payment-logos/bkash-white.svg" alt="bKash" className="hidden h-full w-full object-contain dark:block" />
            </span>
            <span><strong className="block text-sm">bKash</strong><small className="mt-0.5 block text-[11px] text-zinc-500 dark:text-[#a3a3aa]">Pay on the bKash secure page</small></span>
          </button>
          <div className="mt-2 border-t border-zinc-300 pt-4 dark:border-[#303035]">
            <p className="text-[11px] font-semibold uppercase tracking-[.13em] text-zinc-500 dark:text-[#a3a3aa]">{provider === "sslcommerz" ? "On SSLCommerz" : "On bKash"}</p>
            <p className="m-0 mt-1 text-sm leading-relaxed text-zinc-500 dark:text-[#a3a3aa]">{provider === "sslcommerz" ? "Choose Mobile Banking, then select your wallet on the gateway." : "Pay on the bKash secure page."}</p>
          </div>
        </section>

        <aside className="sm:border-l sm:border-zinc-300 sm:pl-7 dark:sm:border-[#303035]">
          <p className="text-[11px] font-semibold uppercase tracking-[.13em] text-zinc-500 dark:text-[#a3a3aa]">Your order</p>
          {items.length ? items.map((item) => (
            <div key={item.id} className="flex items-center justify-between gap-4 border-b border-zinc-300 py-[13px] dark:border-[#303035]">
              <span className="min-w-0"><strong className="block truncate text-sm">{item.name}</strong><small className="text-xs text-zinc-500 dark:text-[#a3a3aa]">Qty {item.quantity}</small></span>
              <span className="shrink-0 tabular-nums">৳{(item.price * item.quantity).toFixed(2)}</span>
            </div>
          )) : <p className="py-4 text-sm text-zinc-500 dark:text-[#a3a3aa]">Your cart is empty.</p>}
          <div className="flex items-center justify-between gap-4 border-b border-zinc-300 py-[13px] dark:border-[#303035]"><span className="text-sm text-zinc-500 dark:text-[#a3a3aa]">Items</span><span className="text-sm">{itemCount}</span></div>
          <div className="flex items-center justify-between gap-4 py-[13px]"><strong className="text-sm">Pay today</strong><strong className="text-lg tabular-nums">৳{subtotal.toFixed(2)}</strong></div>
          <div className="mt-2 flex items-center gap-2 text-xs text-zinc-500 dark:text-[#a3a3aa]">
            <Icon icon="solar:shield-check-bold-duotone" className="h-4 w-4 shrink-0 text-primary" />Secure payment with SSLCommerz
          </div>
          <div className="mt-5 flex items-center gap-3" aria-label="Payment methods">
            <img src="/images/payment-logos/sslcommerz.png" alt="SSLCommerz" className="h-[42px] w-[92px] object-contain" />
            <img src="/images/payment-logos/bkash.svg" alt="bKash" className="h-[42px] w-[82px] object-contain dark:hidden" />
            <img src="/images/payment-logos/bkash-white.svg" alt="bKash" className="hidden h-[42px] w-[82px] object-contain dark:block" />
          </div>
        </aside>
      </div>

      <footer className="flex flex-col-reverse items-stretch justify-between gap-3 border-t border-zinc-300 px-6 py-[18px] dark:border-[#303035] sm:flex-row sm:items-center sm:px-[34px] sm:pb-[22px]">
        <span className="text-xs text-zinc-500 dark:text-[#a3a3aa]">Secured by {provider === "bkash" ? "bKash" : "SSLCommerz"}</span>
        <Button onClick={continueToPayment} disabled={isLoading || items.length === 0} className="h-12 rounded-[11px] bg-[#d61e71] px-5 text-sm font-semibold text-white hover:bg-[#bd185f] focus-visible:ring-2 focus-visible:ring-primary/60">
          {isLoading ? <><Icon icon="solar:refresh-bold" className="mr-2 h-4 w-4 animate-spin" />{PHASE_LABEL[phase]}</> : <>Continue to {provider === "bkash" ? "bKash" : "SSLCommerz"}<Icon icon="solar:arrow-right-linear" className="ml-2 h-4 w-4" /></>}
        </Button>
      </footer>
    </section>
  );
}

function BkashWalletsPage({
  items,
  subtotal,
  isLoading,
  phase,
  runWithProvider,
}: {
  items: ReturnType<typeof usePlaceOrderAndPay>["items"];
  subtotal: number;
  isLoading: boolean;
  phase: "idle" | "placing" | "opening" | "redirecting";
  runWithProvider: ReturnType<typeof usePlaceOrderAndPay>["runWithProvider"];
}) {
  return (
    <section aria-label="bKash test wallets" className="max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-[20px] bg-white px-5 pb-4 pt-5 font-sans text-zinc-950 dark:bg-[#17171a] dark:text-[#f5f5f6] sm:px-[34px] sm:pb-[22px] sm:pt-7">
      <header className="flex items-center justify-between gap-5 border-b border-zinc-300 pb-[18px] dark:border-[#303035]">
        <div className="flex items-center gap-[15px]">
          <span className="flex h-12 w-[108px] items-center justify-center">
            <img src="/images/payment-logos/bkash.svg" alt="bKash" className="h-full w-full object-contain dark:hidden" />
            <img src="/images/payment-logos/bkash-white.svg" alt="bKash" className="hidden h-full w-full object-contain dark:block" />
          </span>
          <div><p className="text-[11px] font-semibold uppercase tracking-[.13em] text-zinc-500 dark:text-[#a3a3aa]">Sandbox mode</p><h2 className="mt-[3px] text-[21px] font-semibold leading-tight tracking-[-.03em] sm:text-2xl">Test wallets</h2></div>
        </div>
        <span className="hidden text-sm text-zinc-500 dark:text-[#a3a3aa] sm:block">Use these details on the bKash sandbox</span>
      </header>

      <section aria-label="Recommended success wallet" className="my-[18px] grid gap-2 rounded-[13px] bg-primary/[0.05] p-[13px] dark:bg-primary/[0.09] sm:mb-5 sm:grid-cols-[1.35fr_1fr_1fr] sm:gap-[14px] sm:p-[15px_17px]">
        {[{ label: "Recommended success wallet", value: "01619777283" }, { label: "PIN", value: "12121" }, { label: "OTP", value: "123456" }].map((credential) => (
          <div key={credential.label}>
            <p className="text-[11px] font-semibold uppercase tracking-[.13em] text-zinc-500 dark:text-[#a3a3aa]">{credential.label}</p>
            <div className="mt-1 flex min-h-[46px] items-center justify-between gap-2 rounded-[10px] border border-zinc-200 bg-white px-3 dark:border-white/10 dark:bg-[#17171a]">
              <strong className="text-base tabular-nums">{credential.value}</strong><CopyButton value={credential.value} />
            </div>
          </div>
        ))}
      </section>

      <div className="grid gap-[17px] sm:grid-cols-[1.5fr_.85fr] sm:gap-[34px]">
        <section aria-label="Success test wallets">
          <div className="mb-0.5 flex items-baseline justify-between border-b border-zinc-900 pb-[9px] dark:border-[#303035]"><strong className="text-sm">Success</strong><span className="text-[11px] text-zinc-500 dark:text-[#a3a3aa]">6 wallets</span></div>
          <div>{successWallets.map((wallet, index) => <div key={wallet} className={`flex min-h-[42px] items-center justify-between gap-3 px-px py-[5px] text-sm ${index < successWallets.length - 1 ? "border-b border-zinc-300 dark:border-[#29292d]" : ""}`}><span className="tabular-nums tracking-[.025em]">{wallet}</span><CopyButton value={wallet} /></div>)}</div>
        </section>
        <section aria-label="Failure test wallets">
          <div className="mb-0.5 flex items-baseline justify-between border-b border-zinc-900 pb-[9px] dark:border-[#303035]"><strong className="text-sm">Failure</strong><span className="text-[11px] text-zinc-500 dark:text-[#a3a3aa]">2 wallets</span></div>
          <div>{failureWallets.map(({ number, reason }, index) => <div key={number} className={`flex min-h-[42px] items-center justify-between gap-3 px-px py-[5px] text-sm ${index < failureWallets.length - 1 ? "border-b border-zinc-300 dark:border-[#29292d]" : ""}`}><span className="min-w-0"><span className="tabular-nums tracking-[.025em]">{number}</span> <span className="text-[11px] text-zinc-500 dark:text-[#a3a3aa]">{reason}</span></span><CopyButton value={number} /></div>)}</div>
        </section>
      </div>

      <footer className="mt-[17px] flex flex-col-reverse items-stretch justify-between gap-3 border-t border-zinc-300 pt-[15px] dark:border-[#303035] sm:flex-row sm:items-center">
        <span className="text-[11px] text-zinc-500 dark:text-[#a3a3aa]">Sandbox credentials only.</span>
        <Button onClick={() => void runWithProvider("bkash")} disabled={isLoading || items.length === 0} className="h-12 rounded-[11px] bg-[#d61e71] px-5 text-sm font-semibold text-white hover:bg-[#bd185f] focus-visible:ring-2 focus-visible:ring-primary/60" aria-live="polite">
          {isLoading ? <><Icon icon="solar:refresh-bold" className="mr-2 h-4 w-4 animate-spin" />{PHASE_LABEL[phase]}</> : <>Continue to bKash<Icon icon="solar:arrow-right-linear" className="ml-2 h-4 w-4" /></>}
        </Button>
      </footer>
    </section>
  );
}

export function PaymentDemoModal({ open, setOpen }: Props) {
  const [provider, setProvider] = useState<Provider>("sslcommerz");
  const checkout = usePlaceOrderAndPay();
  const { items, isLoading, runWithProvider, phase } = checkout;
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  useEffect(() => {
    if (!open) setProvider("sslcommerz");
  }, [open]);

  return (
    <MultipageModal
      open={open}
      onOpenChange={setOpen}
      initialPageId="payment-method"
      className="!rounded-[20px] !bg-transparent !p-0 !shadow-none"
    >
      <MultipageModal.Page id="payment-method" maxWidth="max-w-[850px]">
        <MethodChoicePage
          provider={provider}
          setProvider={setProvider}
          items={items}
          subtotal={subtotal}
          itemCount={itemCount}
          isLoading={isLoading}
          phase={phase}
          runWithProvider={runWithProvider}
        />
      </MultipageModal.Page>
      <MultipageModal.Page id="bkash-wallets" maxWidth="max-w-[1020px]" backTitle="Payment method">
        <BkashWalletsPage items={items} subtotal={subtotal} isLoading={isLoading} phase={phase} runWithProvider={runWithProvider} />
      </MultipageModal.Page>
    </MultipageModal>
  );
}
