import profile from "./profile";
function Navbar(props) {
  return (
    <nav>
      <h2>Welcome, {props.username}</h2>
    </nav>
  );
}

export default Navbar;