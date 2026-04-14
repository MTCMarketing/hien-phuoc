export function removeVietnameseTones(str: string) {
  return str
    .normalize("NFD") // split letters + accents
    .replace(/[\u0300-\u036f]/g, "") // remove accents
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D");
}