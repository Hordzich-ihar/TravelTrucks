export function formatPrice(price: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(price);
}

export function formatVehicleSpec(value: string) {
  return value.replace(/(\d(?:[\d.]*)?)\s*(m|l|l\/100km)$/i, "$1 $2");
}
