import Swal from "sweetalert2";
import type { Product } from "../model/Product";

export interface ProductState {
  products: Product[];
}

export type ProductAction =
  | {
      type: "ADD_PRODUCT";
      payload: {
        id: number;
        name: string;
      };
    }
  | {
      type: "INCREMENT_QUANTITY";
      payload: {
        id: number;
      };
    }
  | {
      type: "DECREMENT_QUANTITY";
      payload: {
        id: number;
      };
    };

export const initialState: ProductState = {
  products: [],
};

export const productReducer = (
  state: ProductState,
  action: ProductAction,
): ProductState => {
  switch (action.type) {
    case "ADD_PRODUCT": {
      const existingProduct = state.products.find(
        (product) => product.name.toLowerCase() === action.payload.name.toLowerCase(),
      );

      if (existingProduct) {
        Swal.fire({
          icon: "warning",
          title: "Product exist",
          text: `product with same name already added.`,
          timer: 1500,
          showConfirmButton: false,
        });
        return state
      }

      return {
        ...state,
        products: [
          ...state.products,
          {
            ...action.payload,
            quantity: 1,
          },
        ],
      };
    }

    case "INCREMENT_QUANTITY": {
      return {
        ...state,
        products: state.products.map((product) =>
          product.id === action.payload.id
            ? {
                ...product,
                quantity: product.quantity + 1,
              }
            : product,
        ),
      };
    }

    case "DECREMENT_QUANTITY": {
      return {
        ...state,
        products: state.products
          .map((product) =>
            product.id === action.payload.id
              ? {
                  ...product,
                  quantity: Math.max(0, product.quantity - 1),
                }
              : product,
          )
          .filter((product) => product.quantity > 0),
      };
    }

    default:
      return state;
  }
};
