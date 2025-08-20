
import React from "react";
import ProductPreview from "./ProductPreview";

import { mobileData } from "../data/mobiles";
import { computerData } from "../data/computers";
import { watchData } from "../data/watch";
import { menData } from "../data/men";
import { womanData } from "../data/woman";
import { furnitureData } from "../data/furniture";
import { acData } from "../data/ac";
import { kitchenData } from "../data/kitchen";
import { tvData } from "../data/tv";
import { booksData } from "../data/books";
import { speakerData } from "../data/speaker";
import SubMenu from "./SubMenu";

const productCategories = [
  { title: "Mobiles", data: mobileData, linkTo: "/mobiles" },
  { title: "Computers", data: computerData, linkTo: "/computers" },
  { title: "Watches", data: watchData, linkTo: "/watch" },
  { title: "Men's Wear", data: menData, linkTo: "/men" },
  { title: "Women's Wear", data: womanData, linkTo: "/woman" },
  { title: "Furniture", data: furnitureData, linkTo: "/furniture" },
  { title: "ACs", data: acData, linkTo: "/ac" },
  { title: "Kitchen Appliances", data: kitchenData, linkTo: "/kitchen" },
  { title: "Books", data: booksData, linkTo: "/book"},
  { title: "TV's", data: tvData, linkTo: '/tv'},
  { title: "Speakers", data: speakerData, linkTo: "/speaker"}
];

const Products = () => {
  return (
    <div>
      <SubMenu/>
      {productCategories.map((category, index) => (
        <ProductPreview
          key={index}
          title={category.title}
          data={category.data}
          linkTo={category.linkTo}
        />
      ))}
    </div>
  );
};

export default Products;
