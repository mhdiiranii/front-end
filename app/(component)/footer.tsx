import Logo from "./logo";

const Footer = () => {
  return (
    <footer className=" mx-auto container mb-10">
      <div className="flex justify-between border-b py-10">
        <div className="flex flex-col w-full">
          <Logo className="flex flex-col " />
          <p className="paragraph">Where Places Tell Stories</p>
        </div>
        <div className="grid grid-cols-2 w-full">
          <div className="grid-rows-4"> 
            <p>Explore</p>
            <p>place</p>
            <p>blog</p>
            <p>about</p>
          </div>
          <div className="grid-rows-4">
            <p>Topics</p>
            <p>nature</p>
            <p>history</p>
            <p>mythology</p>
            <p>Poetry & Literature</p>
            <p>Culture & Traditions</p>
            <p>Notable Figures</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
