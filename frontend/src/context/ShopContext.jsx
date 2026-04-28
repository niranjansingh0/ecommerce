import { createContext, useContext, useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import api from "../utils/api";
import { useAuth } from "./AuthContext";

const ShopContext = createContext(null);
const CART_KEY = "mernmarket_cart";
const THEME_KEY = "mernmarket_theme";

export function ShopProvider({ children }) {
  const { user, setUser } = useAuth();
  const [cart, setCart] = useState(() => {
    const cached = localStorage.getItem(CART_KEY);
    return cached ? JSON.parse(cached) : [];
  });
  const [wishlist, setWishlist] = useState([]);
  const [theme, setTheme] = useState(() => localStorage.getItem(THEME_KEY) || "light");

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  useEffect(() => {
    if (user?.wishlist) setWishlist(user.wishlist);
    if (user?.cart?.length) setCart(user.cart);
  }, [user]);

  const syncCart = async (nextCart) => {
    if (!user?.token) return;
    const cleanCart = nextCart.map((item) => ({
      product: item.product._id || item.product,
      quantity: item.quantity,
    }));

    const { data } = await api.put("/auth/cart", { cart: cleanCart });
    setCart(
      data.map((item) => ({
        ...item,
        product: item.product,
      }))
    );
  };

  const addToCart = async (product, quantity = 1) => {
    setCart((current) => {
      const existing = current.find((item) => (item.product._id || item.product) === product._id);
      let next;
      if (existing) {
        next = current.map((item) =>
          (item.product._id || item.product) === product._id
            ? { ...item, quantity: Math.min(item.quantity + quantity, product.countInStock) }
            : item
        );
      } else {
        next = [...current, { product, quantity }];
      }

      if (user?.token) {
        syncCart(next).catch(console.error);
      }
      return next;
    });
    toast.success("Added to cart");
  };

  const updateCartQuantity = (productId, quantity) => {
    const next = cart
      .map((item) =>
        (item.product._id || item.product) === productId ? { ...item, quantity } : item
      )
      .filter((item) => item.quantity > 0);
    setCart(next);
    if (user?.token) syncCart(next).catch(console.error);
  };

  const removeFromCart = (productId) => {
    const next = cart.filter((item) => (item.product._id || item.product) !== productId);
    setCart(next);
    if (user?.token) syncCart(next).catch(console.error);
    toast.success("Removed from cart");
  };

  const clearCart = () => {
    setCart([]);
    if (user?.token) syncCart([]).catch(console.error);
  };

  const toggleWishlist = async (productId) => {
    if (!user?.token) {
      toast.error("Please login to save wishlist");
      return;
    }

    const { data } = await api.post("/auth/wishlist", { productId });
    setWishlist(data);
    setUser((current) => ({ ...current, wishlist: data }));
  };

  const cartSummary = useMemo(() => {
    const itemsPrice = cart.reduce((sum, item) => {
      const price = item.product.discountPrice || item.product.price || 0;
      return sum + price * item.quantity;
    }, 0);
    const shippingPrice = itemsPrice > 2500 ? 0 : 149;
    const taxPrice = Math.round(itemsPrice * 0.18);
    return {
      itemsPrice,
      shippingPrice,
      taxPrice,
      totalPrice: itemsPrice + shippingPrice + taxPrice,
      count: cart.reduce((sum, item) => sum + item.quantity, 0),
    };
  }, [cart]);

  return (
    <ShopContext.Provider
      value={{
        cart,
        wishlist,
        theme,
        setTheme,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        toggleWishlist,
        cartSummary,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
}

export const useShop = () => useContext(ShopContext);
