"use client";

import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import { Button } from "@/components/ui/button";
import { useMultipageModalSelector } from "@/components/rest-os-ui/modal/multipage-modal/provider/MultipageModalContext";

interface SuccessModalProps {
  email: string;
  onClose?: () => void;
}

export function SuccessAuthModal({ email, onClose }: SuccessModalProps) {
  const { goBack } = useMultipageModalSelector();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="w-full space-y-6 rounded-3xl bg-card p-6 ring-1 ring-zinc-200/60 dark:ring-white/[0.04] sm:p-8"
    >
      <div className="flex justify-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="relative"
        >
          <div className="absolute inset-0 rounded-full bg-emerald-500/10 blur-xl" />
          <div className="relative rounded-full bg-emerald-500/10 p-4">
            <Icon icon="solar:check-circle-linear" className="h-12 w-12 text-emerald-600 dark:text-emerald-400" />
          </div>
        </motion.div>
      </div>

      <div className="space-y-2 text-center">
        <h1 className="text-2xl font-bold tracking-tight text-foreground">Check your email</h1>
        <p className=" text-muted-foreground">
          We&apos;ve sent a password reset link to <span className="font-medium text-foreground">{email}</span>
        </p>
      </div>

      <div className="space-y-3 rounded-2xl bg-muted/60 p-4 text-sm">
        <p className="font-medium text-foreground">💡 Pro tip:</p>
        <p className="text-muted-foreground">
          If you don&apos;t see the email, please check your <b className="font-semibold text-foreground">spam</b> or <b className="font-semibold text-foreground">junk</b> folder. <br/> Sometimes reset emails end up there!
        </p>
      </div>

        <p className=" text-muted-foreground text-center">
          The link will expire in 10 minutes for security reasons.
        </p>
      <div className="space-y-3">
        <Button
          onClick={() => window.open("https://mail.google.com", "_blank")}
          className="w-full rounded-full text-white focus-visible:ring-2 focus-visible:ring-primary/50"
          size="lg"
        >
          <Icon icon="solar:mailbox-linear" className="mr-2 h-5 w-5" />
          Check your email
        </Button>
      </div>
    </motion.div>
  );
}
