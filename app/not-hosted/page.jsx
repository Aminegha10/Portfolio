"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

const NotHosted = () => {
  const router = useRouter();

  return (
    <section className="min-h-screen flex items-center justify-center px-6">
      <div className="container mx-auto max-w-xl text-center">
        <h1 className="h1 mb-4">Not hosted yet</h1>
        <p className="text-muted-foreground text-lg mb-8">
          This project isn&apos;t available online yet. Please check back later.
        </p>
        <Button onClick={() => router.back()}>Back</Button>
      </div>
    </section>
  );
};

export default NotHosted;
