import CategoryShow from "@/components/CategoryShow";
import ProductShow from "@/components/ProductShow";
import Image from "next/image";

const Home = () => {
  return (
    <div className=" w-full h-full overflow-x-hidden">
      <div className=" w-full">
        <Image
          src="/assets/images/image-3.jpg"
          alt="main"
          width={1000}
          height={1300}
          className=" w-full object-contain"
        />
      </div>
      <ProductShow />
      <CategoryShow />
      <ProductShow />
    </div>
  );
};

export default Home;
