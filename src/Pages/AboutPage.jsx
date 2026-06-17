import { Link } from "react-router";

const AboutPage = () => {
  return (
    <div>
      AboutPage
      <Link to={"/"}>Home</Link>
      <Link to={"/skills"}>Skills</Link>
    </div>
  );
};
export default AboutPage;
