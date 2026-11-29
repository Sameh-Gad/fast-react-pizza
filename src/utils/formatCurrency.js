const usdFormatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
});

export function formatCurrency(amount) {
    const numericAmount = Number(amount);
    return usdFormatter.format(
        Number.isFinite(numericAmount) ? numericAmount : 0,
    );
}
