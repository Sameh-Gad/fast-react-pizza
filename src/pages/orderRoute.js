import { getOrder, updateOrder } from "../services/apiRestaurant";

export function loader({ params }) {
    return getOrder(params.orderId);
}

export async function action({ params }) {
    try {
        await updateOrder(params.orderId, {
            priority: true,
        });
        return { ok: true };
    } catch (error) {
        return {
            error:
                error instanceof Error
                    ? error.message
                    : "Could not update order priority. Please try again.",
        };
    }
}
