const API_URL = "https://react-fast-pizza-api.jonas.io/api";

async function request(path, { errorMessage, validate, ...options } = {}) {
    let res;
    try {
        res = await fetch(`${API_URL}${path}`, options);
    } catch {
        throw new Error(
            "Could not connect to the restaurant server. Please check your connection and try again.",
        );
    }
    const payload = await res.json().catch(() => null);
    if (!res.ok) {
        throw new Error(payload?.message || errorMessage || "Request failed.");
    }
    const data = payload?.data;
    if (data === undefined || data === null || (validate && !validate(data))) {
        throw new Error(errorMessage || "Unexpected response from server.");
    }
    return data;
}

const isOrder = (d) => typeof d === "object" && !Array.isArray(d) && d.id !== undefined;

export function getMenu() {
    return request("/menu", { errorMessage: "Failed getting menu.", validate: Array.isArray });
}
export function getOrder(orderId) {
    return request(`/order/${encodeURIComponent(orderId)}`, {
        errorMessage: `Couldn't find order #${orderId}.`,
        validate: isOrder,
    });
}
export function createOrder(order) {
    return request("/order", {
        method: "POST",
        body: JSON.stringify(order),
        headers: { "Content-Type": "application/json" },
        errorMessage: "Failed creating your order.",
        validate: isOrder,
    });
}
export function updateOrder(orderId, updateObj) {
    return request(`/order/${encodeURIComponent(orderId)}`, {
        method: "PATCH",
        body: JSON.stringify(updateObj),
        headers: { "Content-Type": "application/json" },
        errorMessage: "Failed updating your order.",
        validate: isOrder,
    });
}
