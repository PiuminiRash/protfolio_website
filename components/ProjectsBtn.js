//next image
import Image from "next/image";

//next Link
import Link from "next/link";

//icon
import { HiArrowRight } from "react-icons/hi2";

const ProjectsBtn = () => {
  return <div className='mx-auto xl:mx-0'>
    <Link href={'/work'} 
      className='relative w-[180px] h-[180px] flex justify-center items-center
      bg-circleStar bg-cover bg-center bg-no-repeat group'>
      <Image 
        src={'/rounded-text.png'} 
        width={141} 
        height={148} 
        alt='' 
        className='animate-spin-slow w-full max-w-[130px] max-h-[130px]'/>
      <HiArrowRight className='absolute text-4xl text-white group-hover:translate-x-2
       transition-all duration-300' />
    </Link>
  </div>;
};

export default ProjectsBtn;
