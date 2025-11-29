import Image from "next/image";

const ProductShow = () => {
  return (
    <div className=" w-full grid grid-cols-2 lg:grid-cols-4">
      <ProductBlock imageUrl="/assets/images/home_image.jpg" />
      <ProductBlock imageUrl="/assets/images/image-2.jpg" />
      <ProductBlock imageUrl="/assets/images/image-2.jpg" />
      <ProductBlock imageUrl="/assets/images/home_image.jpg" />
    </div>
  );
};

export default ProductShow;

interface IProductBlock {
  imageUrl: string;
}

const ProductBlock: React.FC<IProductBlock> = ({ imageUrl }) => {
  return (
    <div className=" w-full relative">
      <Image
        src={imageUrl}
        alt="main"
        width={1000}
        height={1300}
        className=" w-full object-contain"
      />
      <div className=" w-[100%] absolute bottom-0 left-0 px-[25px] mb-[27px] ">
        <h4>New Arrivals</h4>
        <div className=" w-full flex items-center justify-between">
          <p className=" text-gray-400 hover:border-b hover:border-b-[var(--beige-color)] cursor-pointer">
            <span className=" hidden lg:inline-block">Shop</span> {"Women's"}
          </p>
          <p className=" text-gray-400 hover:border-b hover:border-b-[var(--beige-color)] cursor-pointer">
            <span className=" hidden lg:inline-block">Shop</span> {"Men's"}
          </p>
        </div>
      </div>
    </div>
  );
};
