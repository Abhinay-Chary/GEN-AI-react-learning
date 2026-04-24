import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { inc, dec } from "../store/store";

export function ViewItems() {
  const count = useSelector((s) => s.counter.value);
  console.log(count, "count");
  const dispatch = useDispatch();
  const [itemsAdded, setItemsAdded] = useState(0);
  const [cartItems, setCartItems] = useState([]);
  const itemCountRef= useRef();
  useEffect(() => {
    let val = 0;

    for (let i in count) {
      console.log(count[i]);
      count[i] > 0 && (val += count[i]);
      console.log(val);
    }
    console.log(itemCountRef,"aaaaaaaaa")
    setItemsAdded(val);
  }, [count]);
  const updateItem = (item, actionType) => {
    return function () {
        dispatch(actionType(item.name.slice(0, -4)));
    };
  };

  const location = useLocation();
  const items = location.state;
  console.log(items)
  ;
  return (
    <>
      <h2>abhi</h2>
      <div
        style={{
          position: "relative",
          padding: "20px",
          fontSize: "24px",
          fontWeight: "bold",
          color: "blue",
        }}
      >
        <p
          style={{
            position: "absolute",
            top: 55,
            right: 55,
            background: "#fff",
            padding: "5px 10px",
            borderRadius: "5px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          }}
        >
          {" "}
          Cart ({itemsAdded})
        </p>
      </div>
      <div style={{ padding: "20px" }}>
        <h2>All Items</h2>
      </div>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          padding: "20px",
        }}
      >
        {items &&
          items.map((item, i) => {
            return (
              <div
                key={item._id}
                style={{
                  width: "calc(33.333% - 20px)",
                  boxSizing: "border-box",
                }}
              >
                <div
                  style={{
                    padding: "15px",
                    border: "none",
                    borderRadius: "8px",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                    backgroundColor: "#fff",
                    textAlign: "center",
                    transition: "transform 0.2s, boxShadow 0.2s",
                    cursor: "pointer",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-4px)";
                    e.currentTarget.style.boxShadow =
                      "0 4px 12px rgba(0,0,0,0.15)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow =
                      "0 2px 8px rgba(0,0,0,0.1)";
                  }}
                >
                  <img
                    src={item.source}
                    style={{
                      width: "114px",
                      height: "110px",
                      objectFit: "cover",
                      borderRadius: "6px",
                    }}
                  />
                  <h3 style={{ margin: "10px 0 5px", fontSize: "18px" }}>
                    {item.name.slice(0, -4)}
                  </h3>
                  <p
                    style={{
                      margin: "5px 0",
                      fontSize: "16px",
                      fontWeight: "bold",
                      color: "#2ecc71",
                    }}
                  >
                    ₹{item.price}
                  </p>
                  <p>available {item.quantity}</p>
                  <div>
                    <button
                      disabled={count[item.name.slice(0, -4)] <= 0}
                      onClick={updateItem(item, dec)}
                    >
                      -
                    </button>
                    <span ref={itemCountRef}> in cart ( {count[item.name.slice(0, -4)]} ) </span>
                    <button
                      style={{ background: "lightGreen" }}
                      onClick={updateItem(item, inc)}
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
      </div>
    </>
  );
}
