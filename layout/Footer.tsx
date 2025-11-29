import Button from "@/components/common/Button";
import Image from "next/image";
import {
  AiOutlineInstagram,
  AiOutlineTwitter,
  AiFillYoutube,
} from "react-icons/ai";
import { FaTiktok, FaFacebookF } from "react-icons/fa";

const footerNavArr = [
  "Promotions",
  "Stores",
  "Store Directory",
  "Preferred Loyalty Program",
  "Explore",
  "About",
];

const footerCopyrightInforArr = [
  "CA Transparency In Supply Chain & UK Modern Slavery Statement",
  "Privacy Policy",
  "Interest Based Ads",
  "Do Not Sell or Share My Personal Information",
  "Terms & Conditions",
];

const copyrightYear = new Date().getFullYear();

const Footer = () => {
  return (
    <footer className=" bg-[var(--background-black)] px-5 py-7 text-[var(--text-color)]">
      {/* footer description */}
      <p className=" text-[var(--beige-color)] text-center lg:mb-12 lg:mt-7">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum eum
        voluptatum a ex dignissimos repudiandae quisquam pariatur, explicabo
        eaque iusto nulla, ratione, maiores itaque soluta commodi maxime sequi
      </p>
      <div className=" grid grid-cols-1 lg:grid-cols-[25%_50%_25%]">
        <div className=" hidden mt-12 lg:flex flex-col gap-7">
          <p className=" border-b border-b-transparent pb-[2px] hover:border-b-white/70 w-fit cursor-pointer">
            Promotions
          </p>
          <p className=" border-b border-b-transparent pb-[2px] hover:border-b-white/70 w-fit cursor-pointer">
            Stores
          </p>
          <p className=" border-b border-b-transparent pb-[2px] hover:border-b-white/70 w-fit cursor-pointer">
            Store Directory
          </p>
          <p className=" border-b border-b-transparent pb-[2px] hover:border-b-white/70 w-fit cursor-pointer">
            Preferred Loyalty Program
          </p>
        </div>
        {/* footer menu */}
        <div className=" w-full mt-12 grid grid-cols-2 lg:grid-cols-3">
          {/* help */}
          <div>
            <h5>Help</h5>
            <div className=" mt-5 flex flex-col gap-6">
              <FooterMenuItem>FAQs</FooterMenuItem>
              <FooterMenuItem>Track Order</FooterMenuItem>
              <FooterMenuItem>Returns</FooterMenuItem>
              <FooterMenuItem>Shipping</FooterMenuItem>
              <FooterMenuItem>Accessibility</FooterMenuItem>
            </div>
          </div>
          {/* contact us */}
          <div>
            <h5>Contact us</h5>
            <div className=" mt-5 flex flex-col gap-6">
              <FooterMenuItem>Email</FooterMenuItem>
              <FooterMenuItem>Call Us:800.376.0528</FooterMenuItem>
            </div>
          </div>
          {/* about */}
          <div className=" hidden lg:block">
            <h5>About</h5>
            <div className=" mt-5 flex flex-col gap-6">
              <FooterMenuItem>About Calvin Klein</FooterMenuItem>
              <FooterMenuItem>Carees</FooterMenuItem>
              <FooterMenuItem>Privacy Commitment</FooterMenuItem>
              <FooterMenuItem>Sustainability + Inclusivity</FooterMenuItem>
            </div>
          </div>
        </div>

        {/* Footer Navigate */}
        <div className=" w-full mt-7 lg:hidden">
          {footerNavArr.map((navigate, index) => (
            <FooterNavigate
              last={footerNavArr.length - 1 === index}
              key={index}
            >
              {navigate}
            </FooterNavigate>
          ))}
        </div>

        {/* Footer Social Contacts */}
        <div className=" w-full mt-7">
          <h5>Sign Up & Save 10% on Your Purchase</h5>
          <p className=" text-[var(--beige-color)] text-[13px] mt-3 mb-7">
            Subscribe for news on our latest arrivals, exclusive promotions and
            events.
          </p>
          <Button>Contact Us</Button>
          {/* Footer Social Icons */}
          <div className=" w-full flex items-center gap-7 mt-7">
            <AiOutlineInstagram className="footer-icon" />
            <FaFacebookF className="footer-icon text-xl" />
            <FaTiktok className="footer-icon text-xl" />
            <AiFillYoutube className="footer-icon" />
            <AiOutlineTwitter className="footer-icon" />
          </div>
        </div>
      </div>
      {/* copyright information */}
      <div className=" w-full mt-7">
        {/* logo */}
        <Image
          src="/assets/images/lusso_logo.png"
          alt="logo"
          width={918}
          height={270}
          className=" w-[250px] -ml-5 object-contain"
        />
        {/* copyright menu */}
        <div className=" w-full mt-7">
          <span className=" text-[var(--beige-color)] text-xs mr-5">
            {footerCopyrightInforArr[0]}
          </span>
          {footerCopyrightInforArr.map(
            (infor, index) =>
              index !== 0 && (
                <span
                  key={index}
                  className=" pl-5 mr-5 text-xs inline-block border-l border-l-[var(--beige-color)] text-[var(--beige-color)]"
                >
                  {infor}
                </span>
              )
          )}
        </div>

        {/* copyright */}
        <p className=" text-[var(--beige-color)] text-xs mt-12">
          Copyright &copy; {copyrightYear} Lusso Ceylon. All rights reserved.
        </p>
      </div>
      {/* optional white space */}
      {/* <div className=" w-full h-[17px]" /> */}
    </footer>
  );
};

export default Footer;

/**
 * @Footer_Menu_Item
 */

interface IFooterMenuItem {
  children: React.ReactNode;
}

const FooterMenuItem: React.FC<IFooterMenuItem> = ({ children }) => {
  return (
    <p className=" w-fit text-[var(--beige-color)] text-[13px] pb-1 hover:border-b hover:border-b-[var(--beige-color)] cursor-pointer">
      {children}
    </p>
  );
};

/**
 * @Footer_Navigate
 */

interface IFooterNavigate {
  children: React.ReactNode;
  last: boolean;
}

const FooterNavigate: React.FC<IFooterNavigate> = ({ children, last }) => {
  return (
    <p
      className={` w-full py-5 text-[var(--beige-color)] cursor-pointer border-t border-t-[var(--beige-color)] ${
        last && " border-b border-b-[var(--beige-color)]"
      }`}
    >
      {children}
    </p>
  );
};
