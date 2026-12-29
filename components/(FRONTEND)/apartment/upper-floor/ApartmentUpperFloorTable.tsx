import ApartmentTable from "../table/ApartmentTable";

const ApartmentUpperFloorTable = () => {
  const rooms = [
    {
      nr: "A1",
      name: "Komunikacja",
      area: 4.94,
    },
    {
      nr: "A2",
      name: "Pokój",
      area: 17.07,
    },
    {
      nr: "A3",
      name: "Łazienka",
      area: 7.77,
    },
    {
      nr: "A4",
      name: "Pokój",
      area: 10.8,
    },
    {
      nr: "A5",
      name: "Pokój",
      area: 8.24,
    },
  ];
  return (
    <div className="bg-background-secondary p-6 border border-muted md:flex-1/2 mt-6 ">
      <h2>Wykaz pomieszczeń - Poddasze</h2>
      <ApartmentTable rooms={rooms} />
    </div>
  );
};

export default ApartmentUpperFloorTable;
