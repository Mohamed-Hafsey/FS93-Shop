import { Card } from "@/components/ui";

export function DatabaseUnavailable({ message = "Database connection unavailable." }: { message?: string }) {
  return (
    <Card>
      <h1 className="text-2xl font-semibold">Database connection unavailable</h1>
      <p className="mt-3 text-sm leading-6 text-steel">{message}</p>
      <p className="mt-3 text-sm leading-6 text-steel">
        Add a working PostgreSQL DATABASE_URL in .env, or start the Docker PostgreSQL service and run Prisma migrations.
      </p>
    </Card>
  );
}
