import Link from "next/link";

export default function Page() {
  return (
    <div className=" bg-yellow-400">
      <h1 className="">Welcome</h1>

      <Link href="/about" className="text-blue-500 hover:underline">
        Go to About Page
      </Link>
      <br />
      <Link href="/profile" className="text-blue-500 hover:underline">
        Go to Profile Page
      </Link>
    </div>
  );
}
