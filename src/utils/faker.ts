export const mockdata = () => {
  const array = [];
  for (let i = 0; i < 50; i++) {
    array.push({
      name: `user ${i}}`,
      age: Math.floor(Math.random() * 9),
    });
  }
  return array;
};
