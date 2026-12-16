"use client";
import { startTransition, useActionState, useEffect } from "react";
import Image from "next/image";
import { ShieldCheck } from "lucide-react";
import { login, verify } from "../actions/auth.actions";
import { ActionForm } from "@/components/ui/action-form";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";

export function Login() {
  const [state, submit, pending] = useActionState(login, { message: "" });
  useEffect(() => {
    if (state.message)
      toast.add({
        title: state.message,
        type: state.ok ? "success" : "error",
      });
  }, [state]);
  return (
    <div className="auth">
      <aside className="auth-brand">
        <Image
          src="/wedding-portrait.jpeg"
          alt=""
          width={3886}
          height={5440}
          sizes="(max-width: 720px) 100vw, 52vw"
          preload
        />
        <div>
          <p className="wordmark">Ashley &amp; Ifuneya</p>
          <h1>Wedding administration</h1>
        </div>
      </aside>
      <main className="auth-main">
        <span className="eyebrow">Staff access only</span>
        {state.challengeId ? (
          <>
            <h2>Check your email.</h2>
            <p className="intro">
              Enter the six-digit code. It expires in ten minutes.
            </p>
            <ActionForm action={verify} label="Verify and sign in">
              <input
                type="hidden"
                name="challengeId"
                value={state.challengeId}
              />
              <label>
                Six-digit code
                <Input
                  name="code"
                  inputMode="numeric"
                  pattern="[0-9]{6}"
                  maxLength={6}
                  autoComplete="one-time-code"
                  required
                />
              </label>
              <p>
                To request another code, return to sign-in after one minute.
              </p>
            </ActionForm>
            <button
              className="text-button"
              type="button"
              onClick={() => window.location.reload()}
            >
              Return to sign-in
            </button>
          </>
        ) : (
          <>
            <h2>Welcome back.</h2>
            <p className="intro">
              Sign in to look after the guest list and run the draw.
            </p>
            <form
              action={submit}
              onSubmit={(event) => {
                // Dispatch directly to avoid React resetting the form on error.
                event.preventDefault();
                if (pending) return;

                const data = new FormData(event.currentTarget);
                startTransition(() => submit(data));
              }}
              className="stack"
            >
              <label>
                Email address
                <Input
                  name="email"
                  type="email"
                  required
                  autoComplete="username"
                />
              </label>
              <label>
                Password
                <Input
                  name="password"
                  type="password"
                  required
                  autoComplete="current-password"
                />
              </label>
              <button type="submit" data-slot="button" disabled={pending}>
                {pending ? "Sending code…" : "Continue securely"}
              </button>
              <p role="status">{state.message}</p>
            </form>
          </>
        )}
        <p className="auth-note">
          <ShieldCheck
            size={15}
            style={{ verticalAlign: "middle", marginRight: 6 }}
          />
          Access is for authorised event staff. Sign-in is confirmed with a
          one-time code.
        </p>
      </main>
    </div>
  );
}
