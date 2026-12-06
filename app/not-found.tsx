import Link from "next/link";
import { Container } from "@/components/Blocks";

export default function NotFound() {
  return (
    <Container className="py-32">
      <p className="eyebrow text-accent">404 · Variance detected</p>
      <h1 className="display-lg mt-6 max-w-[16ch]">This page doesn’t reconcile.</h1>
      <p className="mt-6 max-w-[50ch] text-lg text-muted">The page you were looking for has moved or no longer exists.</p>
      <Link href="/" className="mt-10 inline-flex min-h-12 items-center rounded-full bg-ink px-6 font-medium text-paper">
        Back to home
      </Link>
    </Container>
  );
}
