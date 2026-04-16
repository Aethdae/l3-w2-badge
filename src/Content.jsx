export default function Content({ coffees }) {
  const items = coffees.map((item) => {
    return (
      <div className="card" key={item.id}>
        <h2>{item.name}</h2>
        <p>{item.price}</p>
        <p>{item.description}</p>
      </div>
    );
  });
  return <>{items}</>;
}

// {
//       id: 1,
//       name: "Latte",
//       price: 4.5,
//       description: "A smooth coffee with steamed milk.",
//     },
