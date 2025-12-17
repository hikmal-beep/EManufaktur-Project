export const menuItems = [
  {
    label: "Dashboard",
    icon: "src/assets/Dashboard-Icon.svg",
    path: "/dashboard",
  },
  {
    label: "User Management",
    icon: "src/assets/users-01.svg",
    path: "/users",
  },
  {
    label: "Catalog Management",
    icon: "src/assets/Catalogue-Icon.svg",
    path: "/catalog",
  },
  {
    label: "Inquiry Management",
    icon: "src/assets/Inquiry-Icon.svg",
    path: "/inquiry",
  },
  {
    label: "OL Management",
    icon: "src/assets/OL Management.svg",
    children: [
      { label: "Project", path: "/ol/project" },
      { label: "Main Product", path: "/ol/product" },
      { label: "Opex Detail", path: "/ol/opex" },
      { label: "Material", path: "/ol/material" },
    ],
  },
  {
    label: "PCS Management",
    icon: "src/assets/PCS-icon.svg",
    children: [
      { label: "Project", path: "/ol/project" },
      { label: "Main Product", path: "/ol/product" },
      { label: "Opex Detail", path: "/ol/opex" },
      { label: "Material", path: "/ol/material" },
    ],
  },
];
