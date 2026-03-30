export const initialState = {
  products: [],
  users: [],
  orders: [],
  cart: [],
  currentUser: null,
};

export const storeReducer = (state, action) => {
  switch (action.type) {
    case 'BOOTSTRAP':
      return {
        ...state,
        products: action.payload.products,
        users: action.payload.users,
        orders: action.payload.orders,
      };

    case 'LOGIN':
      return {
        ...state,
        currentUser: action.payload,
      };

    case 'SIGNUP':
      return {
        ...state,
        users: [...state.users, action.payload],
        currentUser: action.payload,
      };

    case 'LOGOUT':
      return {
        ...state,
        currentUser: null,
        cart: [],
      };

    case 'ADD_TO_CART': {
      const existingItem = state.cart.find(
        (item) => item.productId === action.payload.productId
      );

      if (existingItem) {
        return {
          ...state,
          cart: state.cart.map((item) =>
            item.productId === action.payload.productId
              ? { ...item, quantity: action.payload.quantity }
              : item
          ),
        };
      }

      return {
        ...state,
        cart: [...state.cart, action.payload],
      };
    }

    case 'UPDATE_CART_QUANTITY':
      return {
        ...state,
        cart: state.cart.map((item) =>
          item.productId === action.payload.productId
            ? { ...item, quantity: action.payload.quantity }
            : item
        ),
      };

    case 'REMOVE_FROM_CART':
      return {
        ...state,
        cart: state.cart.filter((item) => item.productId !== action.payload),
      };

    case 'CREATE_ORDER': {
      const orderedQuantityByProduct = action.payload.items.reduce(
        (lookup, item) => ({
          ...lookup,
          [item.productId]: item.quantity,
        }),
        {}
      );

      return {
        ...state,
        orders: [action.payload, ...state.orders],
        cart: [],
        products: state.products.map((product) =>
          orderedQuantityByProduct[product.id]
            ? {
                ...product,
                stock: Math.max(
                  0,
                  product.stock - orderedQuantityByProduct[product.id]
                ),
              }
            : product
        ),
      };
    }

    case 'ADD_PRODUCT':
      return {
        ...state,
        products: [action.payload, ...state.products],
      };

    case 'UPDATE_PRODUCT':
      return {
        ...state,
        products: state.products.map((product) =>
          product.id === action.payload.id ? action.payload : product
        ),
        cart: state.cart
          .map((item) => {
            if (item.productId !== action.payload.id) {
              return item;
            }

            if (action.payload.stock === 0) {
              return null;
            }

            return {
              ...item,
              quantity: Math.min(item.quantity, action.payload.stock),
            };
          })
          .filter(Boolean),
      };

    case 'DELETE_PRODUCT':
      return {
        ...state,
        products: state.products.filter((product) => product.id !== action.payload),
        cart: state.cart.filter((item) => item.productId !== action.payload),
      };

    default:
      return state;
  }
};
