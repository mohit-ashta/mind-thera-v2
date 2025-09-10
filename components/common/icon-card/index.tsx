import Image from "next/image";

interface CardProps {
  id: number;
  title: string;
  description: string;
  image: string;
}

export const IconCard = ({ id, title, description, image }: CardProps) => {
  return (
    <div className="relative bg-[#e1ffd4] rounded-2xl p-6 transition hover:shadow-xl min-h-[323px] flex items-center cursor-pointer">
      <div className="absolute -top-8 left-6">
        <Image
          src={image}
          alt={title}
          width={93}
          height={93}
          className="rounded-full shadow-black/20 shadow-xl "
          data-aos="zoom-out"
          data-aos-duration="1000"
        />
      </div>

      <span className="absolute top-4 right-6 font-allison font-semibold text-2xl text-[#5a9e7c]">
        {id < 10 ? `0${id}` : id}
      </span>

      <div className="mt-6">
        <h3 className="font-bold text-lg text-[#202020]">{title}</h3>
        <p className="text-[#7b8893] mt-2 text-sm leading-7">{description}</p>
        <button className="mt-4 px-4 py-2 bg-[#0000000D] hover:bg-[#5a9e7c] hover:text-white text-[#202020] rounded-full transition-all duration-300 font-medium hover:shadow-[2px_2px_20px_0px_rgba(29,29,31,0.5)]">
          Read More
        </button>
      </div>
    </div>
  );
};
