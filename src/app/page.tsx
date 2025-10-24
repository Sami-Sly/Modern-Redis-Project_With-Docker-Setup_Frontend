import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="space-y-4">
<h1 className="text-2xl font-bold">Restaurants App (Redis)</h1>
<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
<Link href="/restaurants" className="p-4 border rounded">Restaurants</Link>
<Link href="/cuisines" className="p-4 border rounded">Cuisines</Link>
<Link href="/search" className="p-4 border rounded">Search</Link>
</div>
</div>
  );
}
