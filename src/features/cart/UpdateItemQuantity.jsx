import { useDispatch } from "react-redux";
import LinkButton from "../../ui/LinkButton";
import { decreaseItemQuantity, increaseItemQuantity } from "./cartSlice";
const UpdateItemQuantity = ({ pizzaId, currQuantity }) => {
  const dispatch = useDispatch();
  return (
    <div className="flex items-center gap-2 md:gap-3">
      <LinkButton
        elePadding=" px-3 py-1"
        onClick={() => dispatch(decreaseItemQuantity(pizzaId))}
      >
        -
      </LinkButton>
      <span className="text-sm font-medium">{currQuantity}</span>

      <LinkButton
        elePadding=" px-3 py-1"
        onClick={() => dispatch(increaseItemQuantity(pizzaId))}
      >
        +
      </LinkButton>
    </div>
  );
};

export default UpdateItemQuantity;
