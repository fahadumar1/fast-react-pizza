import { useSelector, useDispatch } from "react-redux";
import LinkButton from "../../ui/LinkButton";
import CartItem from "../cart/CartItem";
import { getCart, clearCart } from "./cartSlice";
import EmptyCart from "./EmptyCart";

const Cart = () => {
  const dispatch = useDispatch();
  const userName = useSelector((state) => state.user.userName);
  const cart = useSelector(getCart);
  //   getCart is a selector function. When you write const cart = useSelector(getCart);, you are passing the selector function itself as an argument to useSelector. It means that you are telling useSelector which selector function you want to use to derive a piece of state from your Redux store.

  // The thing to note over here is that the selectors in Redux use a concept of "memoization." When you pass the selector function to useSelector without invoking it with () so basically just a reference to the selector function, Redux's useSelector hook internally handles the execution of the selector function. It will call the selector function when necessary and memoize the result. This means that the selector will only be recomputed or re-evaluated if the relevant part of the Redux store it depends on changes. If you invoke the selector immediately with getCart(), it will not have this lazy evaluation behavior.
  if (!cart.length) return <EmptyCart />;
  return (
    <div className="px-4 py-3">
      <LinkButton to="/menu">&larr; Back to menu</LinkButton>

      <h2 className="mt-7 text-xl font-semibold">Your cart, {userName}</h2>
      <ul className="divide-y divide-stone-200 border-b border-b-stone-200">
        {cart.map((item) => (
          <CartItem item={item} key={item.pizzaId} />
        ))}
      </ul>
      <div className="mt-6 flex items-center gap-4">
        <LinkButton to="/order/new">Order pizzas</LinkButton>

        <LinkButton onClick={() => dispatch(clearCart())}>
          Clear cart
        </LinkButton>
      </div>
    </div>
  );
};

export default Cart;
