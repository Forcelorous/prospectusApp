export function increaseRating(current) {
  return current < 6 ? current + 1 : current;
}
