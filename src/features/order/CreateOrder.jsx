import { Form, redirect, useActionData, useNavigation } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import store from "../../store";
import { createOrder } from "../../services/apiRestaurant";
import LinkButton from "../../ui/LinkButton";
import { clearCart, getCart, getTotalPrice } from "../cart/cartSlice";
import EmptyCart from "../cart/EmptyCart";
import { formatCurrency } from "../../utils/helpers";
import { fetchAddress } from "../user/userSlice";

// https://uibakery.io/regex-library/phone-number
const isValidPhone = (str) =>
  /^\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}$/.test(
    str,
  );
const CreateOrder = () => {
  const cart = useSelector(getCart);
  const navigation = useNavigation();
  const formError = useActionData();
  const {
    userName,
    status: addressSatus,
    position,
    address,
    error: errorAddress,
  } = useSelector((state) => state.user);
  const isLoadingAddress = addressSatus === "loading";
  const totalCartPrice = useSelector(getTotalPrice);
  const dispatch = useDispatch();
  const [withPriority, setWithPriority] = useState(false);
  const isSubmitting = navigation.state === "submitting";
  const priorityPrice = withPriority ? totalCartPrice * 0.2 : 0;
  const totalPrice = totalCartPrice + priorityPrice;
  if (!cart.length) return <EmptyCart />;
  return (
    <div className="px-4 py-6">
      <h2 className="mb-8 text-xl font-semibold">Ready to order? Let's go!</h2>

      {/*    <Form method="post" action="/order/new">  */}
      <Form method="post">
        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center">
          <label className="sm:basis-40">First Name</label>
          <input
            type="text"
            name="customer"
            className="input grow"
            placeholder="John Cena"
            autoComplete="name"
            defaultValue={userName}
            required
          />
        </div>

        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center">
          <label className="sm:basis-40">Phone number</label>
          <div className="flex grow flex-col">
            <input
              type="tel"
              name="phone"
              placeholder="(555) 123-4567"
              className="input"
              required
              autoComplete="tel"
            />
            {formError?.phone && (
              <p className="mt-2 bg-red-100 p-2 text-xs text-red-700">
                {formError.phone}
              </p>
            )}
          </div>
        </div>

        <div className="relative mb-5 flex flex-col gap-2 sm:flex-row sm:items-center">
          <label className="sm:basis-40">Address</label>
          <div className="flex grow flex-col">
            <input
              type="text"
              name="address"
              className="input"
              placeholder="House no., street, sector"
              autoComplete="street-address"
              required
              disabled={isLoadingAddress}
              defaultValue={address}
            />
            {errorAddress && (
              <p className="mt-2 block bg-red-100 p-2 text-xs text-red-700">
                {" "}
                {errorAddress}{" "}
              </p>
            )}
          </div>
          {!position.latitude && !position.longitude && (
            <LinkButton
              onClick={(e) => {
                e.preventDefault();
                dispatch(fetchAddress());
              }}
              elePosition="absolute top-2 right-2"
              elePadding="px-2 py-2"
              disabled={isLoadingAddress}
            >
              <img src="./location.png" />
            </LinkButton>
          )}
        </div>

        <div className="mb-12 flex items-center gap-2">
          <input
            type="checkbox"
            name="priority"
            id="priority"
            className="focus: size-4 accent-yellow-400 focus:ring focus:ring-yellow-400 focus:ring-offset-2 focus:outline-none"
            value={withPriority}
            onChange={(e) => setWithPriority(e.target.checked)}
          />
          <label htmlFor="priority " className="font-medium">
            Want to yo give your order priority?
          </label>
        </div>

        <div>
          <input type="hidden" name="cart" value={JSON.stringify(cart)} />
          <input
            type="hidden"
            name="position"
            value={
              position.longitude && position.latitude
                ? `${position.latitude},${position.longitude}`
                : ""
            }
          />
          <LinkButton disabled={isSubmitting || isLoadingAddress}>
            {isSubmitting
              ? "Placing order...."
              : `Order now ${formatCurrency(totalPrice)}`}
          </LinkButton>
        </div>
      </Form>
    </div>
  );
};
// As we submit the form then it will create a request which will
// trigger the action function as soon we conntecd to the router amd
// pass the request to the action
export const action = async ({ request }) => {
  const formData = await request.formData();
  const data = Object.fromEntries(formData);
  const error = {};
  if (!isValidPhone(data.phone)) {
    error.phone = "Please enter vaild phone number.";
  }
  const order = {
    ...data,
    cart: JSON.parse(data.cart),
    priority: data.priority === "true",
  };
  console.log(order);
  if (Object.keys(error).length > 0) {
    return error;
  }
  // We can't use useDispatch hook into function for that
  // we can't clear cart using useDispatch but there is hack
  // we can import store directly here and dispatch the clearCart
  // Do not over use it since it disable the redux default
  //  optimization
  store.dispatch(clearCart());
  // If everything is okay, create new order and redirect
  const newOrder = await createOrder(order);

  return redirect(`/order/${newOrder.id}`);
};
export default CreateOrder;
