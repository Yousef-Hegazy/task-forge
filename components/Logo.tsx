import Image from "next/image";

const Logo = () => {
  return (
    <div className="flex items-center gap-2">
      <Image src="logo.svg" alt="logo" width={40} height={40} />
      <h1 className="from-accent bg-linear-to-r to-purple-500 bg-clip-text text-3xl leading-10 font-bold text-transparent italic text-shadow-sm">
        TaskForge
      </h1>
    </div>
  );
};

export default Logo;
