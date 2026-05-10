import { useReducer, useState } from "react";
import { productReducer, initialState } from "./reducer/ProductReducer";

const App: React.FC = () => {
  const [state, dispatch] = useReducer(productReducer, initialState);

  const [isAdding, setIsAdding] = useState(false);
  const [newProductName, setNewProductName] = useState("");

  const handleAddProduct = () => {
    const trimmedName = newProductName.trim();

    if (!trimmedName) return;

    dispatch({
      type: "ADD_PRODUCT",
      payload: {
        id: Date.now(),
        name: trimmedName,
      },
    });

    setNewProductName("");
    setIsAdding(false);
  };

  return (
    <div className="mx-auto p-6 max-w-3xl font-sans">
      <h1 className="mb-6 font-bold text-3xl">Products</h1>

      <div className="gap-4 grid">
        {!isAdding ? (
          <button
            className="flex justify-center items-center bg-black hover:bg-black/80 rounded-full text-white text-2xl transition duration-150 cursor-pointer"
            onClick={() => setIsAdding(true)}
          >
            +
          </button>
        ) : (
          <input
            autoFocus
            type="text"
            value={newProductName}
            placeholder="Enter product name..."
            className="px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            onChange={(e) => setNewProductName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleAddProduct();
              }

              if (e.key === "Escape") {
                setIsAdding(false);
                setNewProductName("");
              }
            }}
            onBlur={() => {
              setIsAdding(false);
              setNewProductName("");
            }}
          />
        )}

        {state.products.map((product) => {
          const cartProduct = state.products.find(
            (item) => item.id === product.id,
          );

          return (
            <div
              key={product.id}
              className="bg-white shadow-sm p-4 border border-gray-200 rounded-xl"
            >
              <h3 className="font-semibold text-xl">{product.name}</h3>

              <p className="mt-2">
                Quantity: <strong>{cartProduct?.quantity || 0}</strong>
              </p>

              <div className="flex gap-2 mt-4">
                <button
                  className="bg-red-700 hover:bg-red-800 rounded-lg w-10 h-10 text-white text-center transition duration-150 cursor-pointer"
                  onClick={() =>
                    dispatch({
                      type: "DECREMENT_QUANTITY",
                      payload: {
                        id: product.id,
                      },
                    })
                  }
                >
                  -
                </button>

                <button
                  className="bg-green-700 hover:bg-green-800 rounded-lg w-10 h-10 text-white transition duration-150 cursor-pointer"
                  onClick={() =>
                    dispatch({
                      type: "INCREMENT_QUANTITY",
                      payload: {
                        id: product.id,
                      },
                    })
                  }
                >
                  +
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default App;
