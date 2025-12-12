import MainLeft from "@/components/layouts/MainLeft";
import MainRight from "@/components/layouts/MainRight";

export default function Home() {
  return (
    <main className="2xl:h-screen">
      <div className="py-8 px-10 flex flex-col 2xl:flex-row justify-self-center lg:w-9/10 w-min max-w-[1000px] 2xl:max-w-9/10 h-full overflow-y-auto">
        <MainLeft />
        <MainRight />
      </div>
    </main>
  );
}
