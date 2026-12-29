import ApartmentTable from "../table/ApartmentTable";

const ApartmentGroundFloorTable = () => {
  const rooms = [
    {
      nr: "A1",
      name: "Wiatrołap",
      area: 4.35,
    },
    {
      nr: "A2",
      name: "Garderoba",
      area: 8.71,
    },
    {
      nr: "A3",
      name: "Kuchnia",
      area: 6.34,
    },
    {
      nr: "A4",
      name: "Pokój dzienny",
      area: 23.74,
    },
    {
      nr: "A5",
      name: "Komunikacja",
      area: 6.29,
    },
    {
      nr: "A6",
      name: "Łazienka",
      area: 2.89,
    },
  ];

  return (
    <div className="bg-background-secondary p-6 border border-muted flex-1/2">
      <h2>Wykaz pomieszczeń - Parter</h2>
      <ApartmentTable rooms={rooms} />
    </div>
  );
};

export default ApartmentGroundFloorTable;
