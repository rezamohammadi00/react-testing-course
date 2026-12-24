export const areYouOldEnoughToDrive = (age: number) => {
  if (typeof age !== "number") return null;
  if (age < 19) return false;
  return true;
};
