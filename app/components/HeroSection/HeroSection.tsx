import style from "./index.module.scss"
import Image from "next/image";
import Button from "../ui/Button/Button";
import Link from "next/link";
import heroBg from "../../../public/images/home/heroRightBg.png";
import hero from "../../../public/images/home/heroRight.png";
import heroLeftBgk from "../../../public/images/home/heroLeftBg.png";
import { FiArrowRight } from "react-icons/fi";

const HeroSection = () => {
    return (
        <section className={style.heroSection}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="relative rounded-4xl overflow-hidden">
                <div className="absolute inset-0 bg-cover bg-no-repeat bg-bottom" style={{ backgroundImage: `url(${heroLeftBgk.src})` }}>
                </div>
                <div className="relative text-white p-5 md:p-8 md:pr-24">
                <h1 className="text-3xl sm:text-5xl xl:text-7xl font-medium pt-4 pb-8 md:pb-16 leading-tight sm:leading-tight font-sans">
                    Explore the Beauty of the Journey
                </h1>
                <p className="text-base sm:text-lg font-medium mb-3">
                    Leave the stress behind. Our local experts will share insider tips, budget-friendly hotel options, and advice to make your trip unforgettable. From hidden gems to must-see experiences, we’ve got you covered.
                </p>
                <p className="text-base sm:text-lg font-medium mb-8">
                    Get your questions answered with a free chat with our AI agent. Testing 
                </p>
                <Link href="#">
                    <Button type="button" variant="heroBtn">
                    Get Started
                    <span className="bg-[#1A385A] text-white dark:bg-white dark:text-[#1A385A] rounded-full p-2 ml-2 -rotate-30">
                        <FiArrowRight size={20} />
                    </span>
                    </Button>
                </Link>
                </div>
            </div>
            <div className="w-full relative h-[300px] sm:h-[450px] md:h-[550px] xl:h-[680px]">
                <Image
                src={heroBg}
                alt="Hero Background"
                className="w-full object-cover rounded-4xl h-full"
                height={600}
                width={720}
                />
                <Image
                src={hero}
                alt="Hero Image"
                className="xl:w-3/4 w-3/4 md:w-11/12 absolute top-[-10%] z-1 h-[120%] object-contain"
                />
            </div>
        </div>
        </section>
    );
};

export default HeroSection;
