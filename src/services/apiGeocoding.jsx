const getAddress = async ({ latitude, longitude }) => {
  const res = await fetch(
    ` https://api-bdc.net/data/reverse-geocode?latitude=${latitude}&longitude=${longitude}&key=bdc_55246c965374464fb417ad06ca692912`,
  );
  if (!res.ok) throw Error("Failed getting address");

  const data = await res.json();
  return data;
};

export { getAddress };
