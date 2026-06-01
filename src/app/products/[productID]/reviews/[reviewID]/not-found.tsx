"use client";
import { usePathname } from "next/navigation";

export default function NotFound() {
  const pathname = usePathname();

  const productID = pathname.split("/")[2];
  const reviewID = pathname.split("/")[4];

  console.log(productID, reviewID);

  return (
    <div>
      <h1 className=" text-white">404 - Not Found</h1>
      <p>
        Review Not found for Product {productID}, Review {reviewID}
      </p>
      <p>Pathname: {pathname}</p>
    </div>
  );
}
