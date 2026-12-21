// Where things stand on the photo of his desk (assets/harbir-setup.jpg, 1983 by 793).
const PHOTO = { width: 1983, height: 793 };

/** A box in the photo's own pixels, as a style that keeps it there at any size. */
export const place = (left: number, top: number, width: number, height: number) => {
  const across = (n: number) => `${((n / PHOTO.width) * 100).toFixed(3)}%`;
  const down = (n: number) => `${((n / PHOTO.height) * 100).toFixed(3)}%`;
  return `left: ${across(left)}; top: ${down(top)}; width: ${across(width)}; height: ${down(height)}`;
};
