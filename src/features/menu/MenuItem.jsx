import { useDispatch, useSelector } from "react-redux";
import { addItem } from "../cart/cartSlice";
import LinkButton from "../../ui/LinkButton";
import { formatCurrency } from "../../utils/helpers";
import DeleteItem from "../cart/DeleteItem";
import { getCurrentQuantityById } from "../cart/cartSlice";
import UpdateItemQuantity from "../cart/UpdateItemQuantity";
const MenuItem = ({ pizza }) => {
  const dispatch = useDispatch();

  const { id, name, unitPrice, ingredients, soldOut, imageUrl } = pizza;
  const currentQuantity = useSelector(getCurrentQuantityById(id));
  const handleAddToCart = () => {
    const newItem = {
      pizzaId: id,
      name,
      quantity: 1,
      unitPrice,
    };
    newItem.totalPrice = newItem.unitPrice * newItem.quantity;
    dispatch(addItem(newItem));
  };
  return (
    <li className="flex gap-4 py-2">
      <img
        src={imageUrl}
        alt={name}
        className={`size-25 ${soldOut ? " opacity-70 grayscale" : ""}`}
      />
      <div className="flex grow flex-col">
        <p className="font-meduium">{name}</p>
        <p className="text-sm text-stone-500 capitalize italic">
          {ingredients.join(", ")}
        </p>
        <div className="mt-auto flex items-center justify-between">
          {!soldOut ? (
            <p className="text-sm">{formatCurrency(unitPrice)}</p>
          ) : (
            <p className="text-sm font-medium text-stone-500 uppercase">
              Sold out
            </p>
          )}
          <div className="space-x-3">
            {!soldOut && !currentQuantity && (
              <LinkButton type="small" onClick={(e) => handleAddToCart(e)}>
                Add to Cart
              </LinkButton>
            )}
            {currentQuantity && (
              <div className="flex items-center gap-4">
                <UpdateItemQuantity
                  pizzaId={id}
                  currQuantity={currentQuantity}
                />
                <DeleteItem
                  deleteItemId={id}
                  eleBg="bg-red-700"
                  elePadding="px-2 py-2"
                >
                  <img src="./delete.png" alt="Remove Item" />
                </DeleteItem>
              </div>
            )}
          </div>
        </div>
      </div>
    </li>
  );
};

export default MenuItem;
