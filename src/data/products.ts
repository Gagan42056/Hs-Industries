export interface ProductItem {
  id: string;
  number: string;
  category: string;
  title: string;
  description: string;
  image: string;
  specs: string[];
}

export const PRODUCTS_DATA: ProductItem[] = [
  {
    id: "industrial-nuts",
    number: "01",
    category: "INDUSTRIAL NUTS",
    title: "Industrial Nuts",
    description: "Custom thread nuts made on CNC machines for industrial engineering.",
    image: "/images/products/industrial-nuts.jpg",
    specs: ["Custom thread pitch", "Drawing accurate"]
  },
  {
    id: "custom-metal-parts",
    number: "02",
    category: "MADE ON CNC",
    title: "Custom Metal Parts",
    description: "Precision turned metal components made to your drawing or sample.",
    image: "/images/products/precision-machined-parts.jpg",
    specs: ["Programmed CNC lathe", "Custom specifications"]
  },
  {
    id: "tools-components",
    number: "03",
    category: "TOOLS & COMPONENTS",
    title: "Tools & Components",
    description: "Specialized tools and mechanical parts built to exact requirements.",
    image: "/images/products/tools-components.jpg",
    specs: ["Engineering tools", "Batch production"]
  }
];
