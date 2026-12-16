import MainLeft from "@/components/layouts/MainLeft";
import MainRight from "@/components/layouts/MainRight";

export default function Home() {
  return (
    <main className="2xl:h-screen">
      <div className="p-lg w-screen max-w-container-sm flex flex-col gap-md 2xl:flex-row justify-self-center lg:w-9/10 lg:max-w-container-lg 2xl:max-w-container-2xl h-full overflow-y-auto">
        <MainLeft />
        <MainRight />
      </div>
    </main>
  );
}
