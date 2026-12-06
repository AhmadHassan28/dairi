"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export default function AuthActions() {
  const router = useRouter();
  const [signedIn, setSignedIn] = useState(false);
  useEffect(() => { void createSupabaseBrowserClient().auth.getUser().then(({ data }) => setSignedIn(Boolean(data.user))); }, []);
  if (!signedIn) return <Button type="button" onClick={() => router.push("/login")}>Sign in</Button>;
  return <Button type="button" variant="outline" onClick={async () => { await createSupabaseBrowserClient().auth.signOut(); setSignedIn(false); router.refresh(); }}>Sign out</Button>;
}
