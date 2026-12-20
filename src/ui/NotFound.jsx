import { useRouteError, useNavigate } from "react-router";
import Header from "./Header";
import LinkButton from "./LinkButton";

const NotFound = () => {
  const error = useRouteError();
  const navigate = useNavigate();
  return (
    <div>
      <Header />
      <div className="px-4 py-6">
        <h1>Something went wrong 😢</h1>
        <p className="my-2">{error?.data || error?.message}</p>
        <LinkButton onClick={() => navigate(-1)}>&larr; Go back</LinkButton>
      </div>
    </div>
  );
};

export default NotFound;
