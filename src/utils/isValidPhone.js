export function isValidPhone(str) {
    const trimmed = str.trim();
    if (!/^\+?[\d\s().-]+$/.test(trimmed)) return false;

    const digits = trimmed.replace(/\D/g, "");
    return digits.length >= 8 && digits.length <= 15;
}
