import { getMenu } from "../services/apiRestaurant";

export function loader() {
    return getMenu();
}
