import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { getTotalCartQuantity, getTotalPrice } from "./cartSlice";
import { formatCurrency } from "../../utils/helpers";
function CartOverview() {
  const pizzaQuantity = useSelector(getTotalCartQuantity);
  const totalCartPrice = useSelector(getTotalPrice);
  if (!pizzaQuantity) return null;
  return (
    <div className="text-up flex items-center justify-between bg-stone-800 p-4 text-sm text-stone-200 sm:px-6 md:text-base">
      <p className="space-x-4 font-semibold text-stone-400 uppercase sm:space-x-6">
        <span>{pizzaQuantity} pizzas</span>
        <span>{formatCurrency(totalCartPrice)}</span>
      </p>
      <Link to="/cart">Open cart &rarr;</Link>
    </div>
  );
}

export default CartOverview;
