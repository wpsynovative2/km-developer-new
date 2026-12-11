import Link from "next/link";
import { Roofline } from "@/components/decor";
import { Container, Eyebrow, buttonClass } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="py-28 lg:py-36">
      <Container className="flex flex-col items-center text-center">
        <Roofline className="w-64 text-olive" />
        <Eyebrow className="mt-8">Page not found</Eyebrow>
        <h1 className="mt-3 max-w-xl text-4xl sm:text-5xl">This address isn&apos;t on our map</h1>
        <p className="mt-5 max-w-md text-muted">
          The page may have moved, or the link may be mistyped. Our homes and projects are all a click away.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link href="/" className={buttonClass("primary")}>
            Go to the home page
          </Link>
          <Link href="/#projects" className={buttonClass("outline")}>
            See our projects
          </Link>
        </div>
      </Container>
    </section>
  );
}
