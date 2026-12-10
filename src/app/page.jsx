import Image from "next/image";
import Link from "next/link";
export default function Home() {
  return (
   <div className="my-container py-5 d-flex align-items-center justify-content-between">
    <Link href={'/home-1'} className="d-inline-block py-2 px-3 m-l-c l-b-bor m-d-bg">Home page 1</Link>
    <Link href={'/home-2'} className="d-inline-block py-2 px-3 m-l-c l-b-bor m-d-bg">Home page 2</Link>
    <Link href={'/home-3'} className="d-inline-block py-2 px-3 m-l-c l-b-bor m-d-bg">Home page 3</Link>
   </div>
  );
}
