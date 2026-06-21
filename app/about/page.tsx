import NavBarMain from "@/components/NavBarMain";
import Image from "next/image";

export default function Page() {
    return (
        <div>
            <NavBarMain />
            <Image className="mx-auto mt-8"
                src="https://images.pexels.com/photos/38163314/pexels-photo-38163314.jpeg"
                alt="cc" width={150} height={150} />
            About
        </div>
    );
}