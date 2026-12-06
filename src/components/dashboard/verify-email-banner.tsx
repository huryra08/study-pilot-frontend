"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "@/components/ui/toast";
import { getErrorMessage } from "@/lib/apiClient";
import { useGetMe, useResendVerification, useVerifyAccount } from "@/hooks";
import { MailWarning } from "lucide-react";
import { useState } from "react";

export default function VerifyEmailBanner() {
  const { data } = useGetMe();
  const user = data?.data;
  const [open, setOpen] = useState(false);
  const [otp, setOtp] = useState("");
  const verify = useVerifyAccount();
  const resend = useResendVerification();

  if (!user || user.emailVerified) return null;

  const submit = () =>
    verify.mutate(
      { otp },
      {
        onSuccess: () => {
          toast.add({ title: "Email verified", type: "success" });
          setOpen(false);
          setOtp("");
        },
        onError: (e) => toast.add({ title: "Verification failed", description: getErrorMessage(e), type: "error" }),
      },
    );

  return (
    <>
      <div className="flex flex-wrap items-center gap-3 border-b bg-amber-500/10 px-4 py-2 text-sm">
        <MailWarning className="size-4 text-amber-600" />
        <span className="flex-1">Verify your email ({user.email}) to secure your account.</span>
        <Button size="sm" variant="outline" onClick={() => setOpen(true)}>
          Enter code
        </Button>
        <Button
          size="sm"
          variant="ghost"
          disabled={resend.isPending}
          onClick={() =>
            resend.mutate(undefined, {
              onSuccess: () => toast.add({ title: "Code sent", description: "Check your inbox.", type: "success" }),
              onError: (e) => toast.add({ title: "Could not send code", description: getErrorMessage(e), type: "error" }),
            })
          }
        >
          {resend.isPending && <Spinner />} Resend
        </Button>
      </div>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Verify your email</DialogTitle>
            <DialogDescription>Enter the 6-digit code we emailed you. It expires in 10 minutes.</DialogDescription>
          </DialogHeader>
          <div className="flex justify-center py-2">
            <InputOTP maxLength={6} value={otp} onChange={setOtp} autoFocus>
              <InputOTPGroup>
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <InputOTPSlot key={i} index={i} />
                ))}
              </InputOTPGroup>
            </InputOTP>
          </div>
          <Button onClick={submit} disabled={otp.length !== 6 || verify.isPending}>
            {verify.isPending && <Spinner />} Verify
          </Button>
        </DialogContent>
      </Dialog>
    </>
  );
}
