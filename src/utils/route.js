export const DEFAULT_API_BASE = "http://localhost:3000";

export const ROUTES = {
  user: {
    register: "/api/user/register",
    login: "/api/user/login",
    me: "/api/user/me"
  },
  donorProducts: {
    list: "/api/donor-products",
    create: "/api/donor-products"
  },
  userProducts: {
    list: "/api/user-products",
    create: "/api/user-products"
  },
  requests: {
    list: "/api/requests",
    create: "/api/requests"
  },
  admin: {
    stats: "/api/admins/stats",
    items: "/api/admins/items",
    approve: (id) => `/api/admins/items/${id}/approve`,
    reject: (id) => `/api/admins/items/${id}/reject`
  }
};
