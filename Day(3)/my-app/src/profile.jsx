import { useContext } from "react";
import UserContext from "./UserContext";

function Profile() {
  const { username, age } = useContext(UserContext);

  return (
    <>
      <h2>{username}</h2>
      <h2>{age}</h2>
    </>
  );
}

export default Profile;