import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import Content from "./Content";

export default function App() {
  const coffees = [
    {
      id: 1,
      name: "Latte",
      price: 4.5,
      description: "A smooth coffee with steamed milk.",
    },
    {
      id: 2,
      name: "Mocha",
      price: 5,
      description: "A chocolate coffee drink with milk.",
    },
    {
      id: 3,
      name: "Cold Brew",
      price: 4,
      description: "A chilled coffee that is bold and refreshing.",
    },
  ];
  return (
    <div>
      <Header />
      <Content coffees={coffees} />
      <Footer />
    </div>
  );
}
