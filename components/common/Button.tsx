interface IButton {
  children: React.ReactNode;
  color?: string;
}

const Button: React.FC<IButton> = ({ children, color }) => {
  return (
    <button className=" w-full cursor-pointer border border-[var(--beige-color)] p-[12px] flex flex-col items-center justify-center hover:bg-[var(--beige-color)] hover:text-black">
      {children}
    </button>
  );
};

export default Button;
