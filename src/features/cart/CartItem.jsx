import { formatCurrency } from "../../utils/helpers";
import DeleteItem from "./DeleteItem";
import UpdateItemQuantity from "./UpdateItemQuantity";
function CartItem({ item }) {
  const { pizzaId, name, quantity, totalPrice } = item;
  return (
    <li className="py-3 sm:flex sm:items-center sm:justify-between">
      <p>
        {quantity}&times; {name}
      </p>
      <div className="flex items-center justify-between sm:gap-6">
        <p className="text-sm font-semibold">{formatCurrency(totalPrice)}</p>
        <UpdateItemQuantity pizzaId={pizzaId} currQuantity={quantity} />
        <DeleteItem
          deleteItemId={pizzaId}
          eleBg="bg-red-700"
          elePadding="px-2 py-2"
        >
          <img src="./delete.png" alt="Remove Item" />
        </DeleteItem>
      </div>
    </li>
  );
}

export default CartItem;
