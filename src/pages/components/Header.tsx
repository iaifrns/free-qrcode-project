import logo from "../../assets/logo.png";

const Header = () => {
  return (
    <div className="flex justify-center items-center w-full px-4 bg-gray-100">
      <div className="flex w-full container justify-between max-md:justify-center items-center p-4">
        <div className="flex items-center">
          <img
            src={logo}
            alt="free qr code generator logo"
            className="h-16 w-16 mr-2 max-md:h-12 max-md:w-12"
          />
          <div className="flex flex-col">
            <p className="md:text-lg">Free Qr Code</p>
            <h1 className="text-xl max-md:text-lg font-bold">Generator</h1>
          </div>
        </div>
        <div className="p-2 rounded-4xl bg-primary/50 text-white font-semibold max-md:hidden">
          <p>English</p>
        </div>
      </div>
    </div>
  );
};

export default Header;
