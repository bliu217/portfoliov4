import MainLeft from "@/components/layouts/MainLeft";
import MainRight from "@/components/layouts/MainRight";

export default function Home() {
  return (
    <main className="2xl:h-screen">
      <div className="py-8 px-10 w-screen max-w-[450px] flex flex-col gap-6 2xl:flex-row justify-self-center lg:w-9/10 lg:max-w-[1000px] 2xl:max-w-[1500px] h-full overflow-y-auto">
        <MainLeft />
        <MainRight />
      </div>
    </main>
  );
}
