//icon
import lucide, { House , SquareUserRound ,FolderOpenDot ,Send} from 'lucide-react';


// nav data
export const navData = [
  { name: 'home', path: '/', icon: House },
  { name: 'about', path: '/about', icon: SquareUserRound },
  { name: 'work' , path: '/work' , icon:FolderOpenDot},
  { name: 'contact', path: '/contact', icon: Send },
];

//next link
import Link from 'next/link';

//next router
import { useRouter } from 'next/router';

const Nav = () => {
  const router = useRouter();
  const pathname = router.pathname;

  return (
    <nav className="flex flex-col items-center right-2px xl:justify-center gap-y-4 fixed h-max
      bottom-0 mt-auto xl-right-[2%] z-50 top-0 w-full xl:w-16 xl:max-w-md xl:h-screen">
      {/* inner */}
      <div className="flex w-full xl:flex-col items-center justify-between
        xl:justify-center gap-y-10 px-4 md:px-40 xl:px-0 h-[80px] xl:h-max py-8 
        backdrop-blur-sm text-3xl xl:rounded-full">
        {navData.map((link, index) => {
          const Icon = link.icon;
          return (
            <Link 
              className={`${link.path===Icon && 'accent text-yellow'
                } relative flex items-center group hover:text-accent text-yellow-500 transition-all 
                  duration-300`} 
              href={link.path} 
              key={index}
            >

              <Icon className="text-white hover:text-yellow-500 md:text-white md:hover:text-yellow-500" />
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default Nav;