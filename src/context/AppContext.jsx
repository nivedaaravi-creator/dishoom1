import React, { createContext, useContext, useState, useCallback, useEffect } from "react";
import { apiMe, apiLogin, apiSignup, apiLogout, getToken, setToken, removeToken } from "../utils/api";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  // ─── Data from data.json ──────────────────────────────
  const [menuItems, setMenuItems] = useState([]);
  const [dataLoading, setDataLoading] = useState(true);

  useEffect(() => {
    fetch("/data.json")
      .then(r => r.json())
      .then(data => {
        setMenuItems(data);
        const special = data.find(d => d.is_today_special);
        if (special) {
          setTodaysSpecial({
            name: special.name,
            price: `$${Number(special.price).toFixed(2)}`,
            description: special.description,
            img: special.image_url,
          });
        }
      })
      .catch(err => console.error("Failed to load data.json", err))
      .finally(() => setDataLoading(false));
  }, []);

  // ─── User / Auth ──────────────────────────────────────
  const [currentUser, setCurrentUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  // On mount: restore session from JWT (handles both localStorage and Google OAuth redirect)
  useEffect(() => {
    const restoreSession = async () => {
      // Handle Google OAuth redirect: ?token=<jwt>
      const params = new URLSearchParams(window.location.search);
      const urlToken = params.get("token");
      const authError = params.get("auth_error");

      if (urlToken) {
        setToken(urlToken);
        // Clean the URL
        window.history.replaceState({}, document.title, window.location.pathname);
      }

      if (authError) {
        window.history.replaceState({}, document.title, window.location.pathname);
        setAuthLoading(false);
        return;
      }

      const storedToken = getToken();
      if (!storedToken) {
        setAuthLoading(false);
        return;
      }

      try {
        const data = await apiMe();
        if (data.success) {
          setCurrentUser(data.user);
        }
      } catch {
        // Token expired or invalid — clear it
        removeToken();
        setCurrentUser(null);
      } finally {
        setAuthLoading(false);
      }
    };

    restoreSession();
  }, []);

  // ─── Orders ───────────────────────────────────────────
  const [ordersList, setOrdersList] = useState([
    { id: 1, name: "Lamb Biryani", price: "$32.00", user: "Vikram Singh", status: "Pending", time: "14:05" },
    { id: 2, name: "Mango Cardamom Lassi", price: "$8.50", user: "Maya Patel", status: "Pending", time: "14:09" },
  ]);
  const [historyList, setHistoryList] = useState([
    { id: 101, name: "House Black Daal", price: "$22.00", user: "Karan Johar", status: "Approved", time: "13:45" },
    { id: 102, name: "Vada Pau Sliders", price: "$12.00", user: "Rahul Sharma", status: "Denied", time: "13:50" },
  ]);

  // ─── Today's Special ──────────────────────────────────
  const [todaysSpecial, setTodaysSpecial] = useState({
    name: "Classic Ghee Podi Idli",
    price: "$12.00",
    description: "Three fluffy steamed rice cakes tossed in aromatic spiced lentil powder and pure unrefined ghee.",
    img: "/dishoom_idli_plate.png",
  });

  // ─── UI state ─────────────────────────────────────────
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authView, setAuthView] = useState("login");
  const [detailsDish, setDetailsDish] = useState(null);
  const [adminOpen, setAdminOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("BREAKFAST");
  const [toasts, setToasts] = useState([]);

  // ─── Helpers ──────────────────────────────────────────
  const showToast = useCallback((msg) => {
    const id = Date.now();
    setToasts(p => [...p, { id, msg }]);
    setTimeout(() => setToasts(p => p.filter(t => t.id !== id)), 3500);
  }, []);

  const handleBuyNow = useCallback((dishName, price) => {
    const timeNow = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    setOrdersList(p => [...p, {
      id: Date.now(),
      name: dishName,
      price: price || "$14.00",
      user: currentUser ? currentUser.name : "Guest",
      status: "Pending",
      time: timeNow,
    }]);
    showToast(`🛒 Order placed! "${dishName}" pushed to kitchen queue.`);
  }, [currentUser, showToast]);

  const approveOrder = useCallback((id) => {
    setOrdersList(prev => {
      const order = prev.find(o => o.id === id);
      if (!order) return prev;
      setHistoryList(h => [{ ...order, status: "Approved" }, ...h]);
      showToast(`🍽️ Order for "${order.name}" APPROVED by kitchen.`);
      return prev.filter(o => o.id !== id);
    });
  }, [showToast]);

  const denyOrder = useCallback((id) => {
    setOrdersList(prev => {
      const order = prev.find(o => o.id === id);
      if (!order) return prev;
      setHistoryList(h => [{ ...order, status: "Denied" }, ...h]);
      showToast(`❌ Order for "${order.name}" DENIED by kitchen.`);
      return prev.filter(o => o.id !== id);
    });
  }, [showToast]);

  const openAuthModal = useCallback((view = "login") => {
    setAuthView(view);
    setAuthModalOpen(true);
  }, []);

  // ─── Real Auth Handlers ───────────────────────────────

  const handleLogin = useCallback(async (email, password) => {
    const data = await apiLogin({ email, password });
    setToken(data.token);
    setCurrentUser(data.user);
    setAuthModalOpen(false);
    showToast(`🔑 Welcome back, ${data.user.name}!`);
    return data;
  }, [showToast]);

  const handleSignup = useCallback(async (payload) => {
    const data = await apiSignup(payload);
    setToken(data.token);
    setCurrentUser(data.user);
    setAuthModalOpen(false);
    showToast(`✨ Account created! Welcome to Dishoom, ${data.user.name}!`);
    return data;
  }, [showToast]);

  const handleLogout = useCallback(async () => {
    try { await apiLogout(); } catch { /* ignore */ }
    removeToken();
    setCurrentUser(null);
    showToast("👋 Logged out. Have a wonderful day!");
  }, [showToast]);

  const handleAdminLogin = useCallback((email, pass) => {
    if (email === "admin@dishoom.com" && pass === "admin") {
      setAuthModalOpen(false);
      setAdminOpen(true);
      showToast("🔑 Admin credentials verified. Welcome back, Administrator.");
    } else {
      showToast("❌ Invalid email or password. Access Denied.");
    }
  }, [showToast]);

  return (
    <AppContext.Provider value={{
      menuItems, dataLoading,
      currentUser, setCurrentUser,
      authLoading,
      ordersList, historyList,
      todaysSpecial, setTodaysSpecial,
      authModalOpen, setAuthModalOpen,
      authView, setAuthView,
      detailsDish, setDetailsDish,
      adminOpen, setAdminOpen,
      activeCategory, setActiveCategory,
      toasts,
      showToast,
      handleBuyNow,
      approveOrder,
      denyOrder,
      openAuthModal,
      handleLogin,
      handleSignup,
      handleLogout,
      handleAdminLogin,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}
