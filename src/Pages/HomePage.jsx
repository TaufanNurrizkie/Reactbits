import { Link } from "react-router";

const HomePage = () => {
  return (
    <div>
      HomePage
      <Link to={"/about"}>About</Link>
      <Link to={"/skills"}>Skills</Link>
    </div>
  );
};

export default HomePage;
