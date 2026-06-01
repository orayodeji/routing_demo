export default async function Doc({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;

  if (slug?.length === 2) {
    return (
      <div>
        <h1 className=" text-white">Documentation Detail</h1>
        <p>
          This is the detail page for Documentation {slug[0]} and {slug[1]}.
        </p>
        {/* Render your documentation details here */}
      </div>
    );
  }
  if (slug?.length === 1) {
    return (
      <div>
        <h1 className=" text-white">Documentation Detail</h1>
        <p>This is the detail page for Documentation {slug[0]}.</p>
        {/* Render your documentation details here */}
      </div>
    );
  }
  return (
    <div>
      <h1 className=" text-white">Documentation</h1>

      <p>This is the documentation page.</p>
      {/* Render your documentation content here */}
    </div>
  );
}
