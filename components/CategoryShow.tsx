import Image from "next/image";
import Button from "./common/Button";

const CategoryShow = () => {
  return (
    <div className=" w-full relative">
      {/** @category_main_image */}
      <Image
        src="/assets/images/image-1.jpg"
        alt="main"
        width={1000}
        height={1300}
        className=" w-full object-contain"
      />
      {/** @category_details */}
      <div className=" w-full p-5 md:p-12 lg:px-20 absolute bottom-0 left-0 flex flex-col gap-3 items-center">
        <h4 className=" text-3xl font-medium">Pants for the Season</h4>
        <p className=" text-center">
          From classic denim to polished chinos.{" "}
          <br className=" hidden lg:block" />
          The foundation of any look.
        </p>
        <Button>Shop {"Women's"}</Button>
        <Button>Shop {"Men's"}</Button>
      </div>
    </div>
  );
};

export default CategoryShow;
