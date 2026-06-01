import { notFound } from "next/navigation";
export default async function ProductReviewDetail({
  params,
}: {
  params: Promise<{ productID: string; reviewID: string }>;
}) {
  const { productID, reviewID } = await params;
  console.log(parseInt(reviewID));

  if (isNaN(parseInt(reviewID))) {
    notFound();
  }

  if (parseInt(reviewID) > 5) {
    notFound();
  }

  return (
    <div>
      <h1 className=" text-white">Review Detail</h1>
      <p>
        This is the detail page for Review {reviewID} of Product {productID}.
      </p>
      {/* Render your review details here */}
    </div>
  );
}
