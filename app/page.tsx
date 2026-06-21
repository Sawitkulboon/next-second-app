import NavBarMain from "@/components/NavBarMain";
import Image from "next/image";
import aa from '@/assets/images/aa.png';
import { Itim } from "next/font/google";

const itim = Itim({
  subsets: ["latin"],
  weight: ["400"],
});

export default function Page() {
  return (
    <div>
      <NavBarMain />
      <h1 className="text-3xl font-bold text-center mt-8">
        WELCOME TO SAU Product SALE WEBSITE
      </h1>
      <Image className="mx-auto mt-8"
        src={aa} alt="aa" width={150} height={150} />
      Home Page: หน้าแรก

      <br />

      <span className={`${itim.className}`}>
        มหาวิทยาลัยเอเชียอาคเนย์
      </span>

    </div>
  );
}