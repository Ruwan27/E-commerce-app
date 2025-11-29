const Ads = () => {
  return (
    <div className=" w-full px-7 py-2 bg-[var(--beige-color)] flex flex-col items-center">
      <AdContent>
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dicta,
        corporis!
      </AdContent>
      <AdContent>Lorem ipsum dolor sit, amet consectetur.</AdContent>
    </div>
  );
};

export default Ads;

interface IAdContent {
  children: React.ReactNode;
}

const AdContent: React.FC<IAdContent> = ({ children }) => {
  return (
    <p className=" text-[12px] text-center text-[var(--background-black)] font-medium">
      {children}
    </p>
  );
};
