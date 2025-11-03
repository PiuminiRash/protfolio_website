//next image
import Image from "next/image";

//next link
import Link from "next/link";

//components
import Socials from "../components/Socials";

const Header = () => {
  return (
    <header className='absolute z-20 w-full flex items-center px-10 xl:px-0 xl:h-[60px]'>
      <div className='container mx-auto'>
        <div className='flex flex-col lg:flex-row justify-between items-center gapy-y-4
         py-4'>
          {/* logo */}
          <Link href={'/'}>
            <Image 
              src={'/logo.png'} 
              width={70} 
              height={70}
              alt=''
              priority={true}
            />
          </Link>
          <Socials />
        </div>
      </div>
    </header>
  )
};

export default Header;
