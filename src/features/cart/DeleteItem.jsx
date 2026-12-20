import { useDispatch } from "react-redux";
import { deleteItem } from "./cartSlice";
import LinkButton from "../../ui/LinkButton";
const DeleteItem = ({ children, deleteItemId, eleBg, elePadding }) => {
  const dispatch = useDispatch();
  return (
    <LinkButton
      eleBg={eleBg}
      elePadding={elePadding}
      onClick={() => dispatch(deleteItem(deleteItemId))}
    >
      {children}
    </LinkButton>
  );
};

export default DeleteItem;
