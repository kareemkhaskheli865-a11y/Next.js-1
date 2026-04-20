import Image  from "next/image";
import Link from "next/link";

export default function Home () {
  return (
    <>
    <div className="text-green-900 bg-amber-300">
      Hello this is my first Nesxtjs project
    </div>
    <Link href={"/Home"}>
    <button className="bg-amber-400 rounded-3xl">Navigate to Home</button>
    </Link>
    <Link href={"/About"}>
    <button className="bg-blue-600 rounded-3xl">Navigate to About </button>
  </Link>
  

  
    </>
  );
}