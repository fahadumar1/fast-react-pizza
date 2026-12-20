import { useState } from "react";
import { useNavigate, useNavigation } from "react-router";
import { useDispatch } from "react-redux";
import LinkButton from "../../ui/LinkButton";
import { updateName } from "./userSlice";
function CreateUser() {
  const [username, setUsername] = useState("");
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const navigate = useNavigate();
  const isSubmitting = navigation.state === "submitting";
  function handleSubmit(e) {
    e.preventDefault();
    if (!username) return;
    dispatch(updateName(username));
    navigate("/menu");
  }

  return (
    <form onSubmit={handleSubmit}>
      <p className="mb-4 text-sm text-stone-600 md:text-base">
        👋 Welcome! Please start by telling us your name:
      </p>

      <input
        type="text"
        placeholder="Your full name"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        className="input w-72 capitalize"
      />

      {username !== "" && (
        <div className="mt-4">
          <LinkButton disable={isSubmitting}>Start ordering</LinkButton>
        </div>
      )}
    </form>
  );
}

export default CreateUser;
