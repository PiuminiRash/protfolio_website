//links
import Link from "next/link";

//icons
import lucide, { Github , Facebook ,Linkedin , Instagram} from 'lucide-react';

const Socials = () => {
  return (
    <div className='flex items-center gap-x-5 text-lg'>
      <Link href={'/'} className="text-white hover:text-yellow-500 transition-all duration-300">
        <Github />
      </Link>
      <Link href={'/'} className="text-white hover:text-yellow-500 transition-all duration-300">
        <Facebook />
      </Link>
      <Link href={'/'} className="text-white hover:text-yellow-500 transition-all duration-300">
        <Linkedin />
      </Link>
      <Link href={'/'} className="text-white hover:text-yellow-500 transition-all duration-300">
        <Instagram />
      </Link>
    </div>
  )
};

export default Socials;
