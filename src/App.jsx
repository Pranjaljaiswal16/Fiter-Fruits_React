import { useMemo, useState } from "react";
import "./App.css";

const App = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const items = [
    "apple",
    "Banana",
    "Orange",
    "Mango",
    "Grapes",
    "Pineapple",
    "Watermelon",
    "Papaya",
  ];
  const filterData = useMemo(() => {
    return items.filter((item) => {
      return item.toLowerCase().includes(searchTerm.toLowerCase());
    });
  }, [searchTerm]);

  return (
    <>
      <div className="container">
        <div className="content">
          <h2>Fruits Lists</h2>

          <form>
            <input
              type="text"
              placeholder="Search Fruits..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            <ul>
              {filterData.map((item, index) => {
                return <li key={index}>{item}</li>;
              })}
            </ul>
          </form>
        </div>
      </div>
    </>
  );
};

export default App;
