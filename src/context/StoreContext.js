import { createContext, useContext, useEffect, useReducer, useState } from 'react';
import { loginUser, signupUser, getSeedUsers } from '../services/authService';
import { createOrder, getSeedOrders } from '../services/orderService';
import {
  createProduct,
  getProducts,
  updateProduct,
} from '../services/productService';
import { initialState, storeReducer } from './storeReducer';

const StoreContext = createContext(null);

export const StoreProvider = ({ children }) => {
  const [state, dispatch] = useReducer(storeReducer, initialState);
  const [isBootstrapping, setIsBootstrapping] = useState(true);
  const [bootstrapError, setBootstrapError] = useState('');

  useEffect(() => {
    const bootstrapStore = async () => {
      try {
        const [products, users, orders] = await Promise.all([
          getProducts(),
          getSeedUsers(),
          getSeedOrders(),
        ]);

        dispatch({
          type: 'BOOTSTRAP',
          payload: { products, users, orders },
        });
      } catch (error) {
        setBootstrapError(error.message || 'Failed to load storefront data.');
      } finally {
        setIsBootstrapping(false);
      }
    };

    bootstrapStore();
  }, []);

  const cartItems = state.cart
    .map((item) => {
      const product = state.products.find((entry) => entry.id === item.productId);

      if (!product) {
        return null;
      }

      return {
        ...product,
        quantity: item.quantity,
        lineTotal: product.price * item.quantity,
        exceedsStock: item.quantity > product.stock,
      };
    })
    .filter(Boolean);

  const cartCount = cartItems.reduce(
    (runningTotal, item) => runningTotal + item.quantity,
    0
  );

  const cartSubtotal = cartItems.reduce(
    (runningTotal, item) => runningTotal + item.lineTotal,
    0
  );

  const cartShipping = cartItems.length === 0 ? 0 : cartSubtotal >= 150 ? 0 : 12;
  const cartTotal = cartSubtotal + cartShipping;
  const cartHasIssues = cartItems.some(
    (item) => item.stock === 0 || item.exceedsStock
  );
  const userOrders = state.currentUser
    ? state.orders.filter((order) => order.userId === state.currentUser.id)
    : [];
  const categories = [...new Set(state.products.map((product) => product.category))];
  const featuredProducts = state.products.slice(0, 4);

  const login = async (credentials) => {
    const authenticatedUser = await loginUser(credentials, state.users);
    dispatch({ type: 'LOGIN', payload: authenticatedUser });
    return authenticatedUser;
  };

  const signup = async (payload) => {
    const newUser = await signupUser(payload, state.users);
    dispatch({ type: 'SIGNUP', payload: newUser });
    return newUser;
  };

  const logout = () => {
    dispatch({ type: 'LOGOUT' });
  };

  const addToCart = (productId, requestedQuantity = 1) => {
    const product = state.products.find((entry) => entry.id === productId);
    const normalizedRequestedQuantity = Math.max(1, Number(requestedQuantity) || 1);

    if (!product) {
      return {
        success: false,
        message: 'This product could not be found.',
      };
    }

    if (product.stock <= 0) {
      return {
        success: false,
        message: 'This product is currently out of stock.',
      };
    }

    const currentQuantity =
      state.cart.find((item) => item.productId === productId)?.quantity || 0;
    const nextQuantity = Math.min(
      product.stock,
      currentQuantity + normalizedRequestedQuantity
    );

    dispatch({
      type: 'ADD_TO_CART',
      payload: {
        productId,
        quantity: nextQuantity,
      },
    });

    return {
      success: true,
      message:
        nextQuantity === product.stock &&
        currentQuantity + normalizedRequestedQuantity > product.stock
          ? `Only ${product.stock} unit(s) are available right now.`
          : `${product.name} added to your cart.`,
    };
  };

  const updateCartQuantity = (productId, requestedQuantity) => {
    const product = state.products.find((entry) => entry.id === productId);

    if (!product) {
      dispatch({ type: 'REMOVE_FROM_CART', payload: productId });
      return;
    }

    if (requestedQuantity <= 0) {
      dispatch({ type: 'REMOVE_FROM_CART', payload: productId });
      return;
    }

    dispatch({
      type: 'UPDATE_CART_QUANTITY',
      payload: {
        productId,
        quantity: Math.min(Number(requestedQuantity), product.stock),
      },
    });
  };

  const removeFromCart = (productId) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: productId });
  };

  const checkout = async () => {
    if (!state.currentUser || state.currentUser.role !== 'user') {
      throw new Error('Please sign in with a customer account to checkout.');
    }

    if (cartItems.length === 0) {
      throw new Error('Your cart is empty.');
    }

    if (cartHasIssues) {
      throw new Error('Please resolve stock issues in your cart before checkout.');
    }

    const order = await createOrder({
      user: state.currentUser,
      cartItems,
    });

    dispatch({
      type: 'CREATE_ORDER',
      payload: order,
    });

    return order;
  };

  const saveProduct = async (productValues, productId) => {
    const product = productId
      ? await updateProduct(productId, productValues)
      : await createProduct(productValues);

    dispatch({
      type: productId ? 'UPDATE_PRODUCT' : 'ADD_PRODUCT',
      payload: product,
    });

    return product;
  };

  const deleteProduct = (productId) => {
    dispatch({
      type: 'DELETE_PRODUCT',
      payload: productId,
    });
  };

  const getProductById = (productId) =>
    state.products.find((product) => product.id === productId);

  const value = {
    products: state.products,
    users: state.users,
    orders: state.orders,
    currentUser: state.currentUser,
    cartItems,
    cartCount,
    cartSubtotal,
    cartShipping,
    cartTotal,
    cartHasIssues,
    userOrders,
    categories,
    featuredProducts,
    isBootstrapping,
    bootstrapError,
    login,
    signup,
    logout,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    checkout,
    saveProduct,
    deleteProduct,
    getProductById,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

export const useStore = () => {
  const context = useContext(StoreContext);

  if (!context) {
    throw new Error('useStore must be used inside a StoreProvider.');
  }

  return context;
};
