import { PhoneFrame } from "@/components/shared/phone-frame";
import { T } from "@/components/shared/t";

export default function Home() {
  return (
    <PhoneFrame>
      <main className="flex flex-1 flex-col items-center justify-center px-4 text-center">
        <h1 className="text-2xl font-semibold tracking-tight">
          <T k="home.placeholder" />
        </h1>
      </main>
    </PhoneFrame>
  );
}
