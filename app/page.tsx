import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <h1>Tokyo Spots</h1>
      <Image src="/images/tokyo.jpg" alt="Tokyo" width={1000} height={1000} />
    </div>
  );
}
