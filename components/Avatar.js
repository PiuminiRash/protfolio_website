import Image from "next/image";

const Avatar = () => {
  return (
    <div className='hidden xl:flex xl:max-w-none justify-end'>
      <Image 
        src={''} 
        width={100}
        height={100}
        alt=''
        className='translate-z-0'
      />
    </div>
  );
};

export default Avatar;
