export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { id } = await params;
  const qs = await searchParams; // use qs.foo, etc.
  return <div>Invoice: {id}</div>;
}
