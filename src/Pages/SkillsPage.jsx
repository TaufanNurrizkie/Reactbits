import { Link } from "react-router";

const SkillsPage = () => {
  return (
    <div>
      SkillPage
      <Link to={"/about"}>About</Link>
      <Link to={"/"}>home</Link>
    </div>
  );
};
export default SkillsPage;
