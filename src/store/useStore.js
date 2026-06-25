import { create } from "zustand";

const NOTES_KEY = "super_app_notes";
const USER_KEY = "super_app_user";
const CATEGORIES_KEY = "super_app_categories";

const safeParse = (raw, fallback) => {
  try {
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

export const useStore = create((set) => ({
  user: safeParse(localStorage.getItem(USER_KEY), {
    name: "",
    username: "",
    email: "",
    mobile: "",
  }),
  categories: safeParse(localStorage.getItem(CATEGORIES_KEY), []),
  notes: localStorage.getItem(NOTES_KEY) || "",

  setUser: (userData) => {
    localStorage.setItem(USER_KEY, JSON.stringify(userData));
    set({ user: userData });
  },

  setCategories: (categoryArray) => {
    localStorage.setItem(CATEGORIES_KEY, JSON.stringify(categoryArray));
    set({ categories: categoryArray });
  },

  setNotes: (noteText) => {
    localStorage.setItem(NOTES_KEY, noteText);
    set({ notes: noteText });
  },

  resetStore: () => {
    localStorage.removeItem(USER_KEY);
    localStorage.removeItem(CATEGORIES_KEY);
    set({
      user: { name: "", username: "", email: "", mobile: "" },
      categories: [],
    });
  },
}));
