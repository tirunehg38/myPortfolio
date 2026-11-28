import Container from "../components/ui/Container";
import Button from "../components/ui/Button";

export default function NotFound() {
  return (
    <section className="py-24">
      <Container>
        <div className="max-w-lg">
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-blue-600">
            404
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
            Page not found
          </h1>
          <p className="mt-3 text-base text-slate-600">
            The page you requested does not exist or has been moved.
          </p>
          <div className="mt-6">
            <Button href="/">Return Home</Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
