export default async function ProductDetail({
  params,
}: {
  params: Promise<{ productID: string }>;
}) {
  const { productID } = await params;
  return (
    <div>
      <h1 className=" text-white">Product Detail</h1>
      <p>This is the detail page for Prduct {productID}.</p>
      {/* Render your product details here */}
    </div>
  );
}
