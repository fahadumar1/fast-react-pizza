import { useFetcher } from "react-router";
import LinkButton from "../../ui/LinkButton";
import { updateOrder } from "../../services/apiRestaurant";

const UpdateOrder = ({ order }) => {
  // To write data instead of reading data we use Form
  // Component instead of fetcher.load
  // Fetcher.Form will not navigate away
  // Fetcher.Form will also revalidate the page
  const fetcher = useFetcher();
  return (
    <fetcher.Form method="PATCH" className="text-right">
      <LinkButton> Make priority</LinkButton>
    </fetcher.Form>
  );
};

export const action = async ({ request, params }) => {
  // When clicked on  the button fetcher.form will it trigger action but this time react router it have to update the data so it re-fetch the automatically in the background and re-render the page.
  const data = { priority: true };
  await updateOrder(params.orderId, data);
  return null;
};
export default UpdateOrder;
