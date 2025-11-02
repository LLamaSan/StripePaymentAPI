import React from "react";
import { Product } from "../types";

const ProductCard = (props: Product) => {
  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg px-6 py-8 flex items-center h-min mx-1">
      <div>
        <img
          className="w-[800px] h-[250px] object-contain"
          src={props.image}
          alt={`${props.title} image`}
        />
      </div>
      <div className="flex-grow flex flex-col">
        <div className="pl-4">
          <h3 className="font-heading text-lg font-bold text-white max-sm:text-sm">{props.title}</h3>
          <p className="font-heading text-slate-300 text-justify max-sm:text-xs">
            {props.description}
          </p>
        </div>
      </div>
      <div className="self-start p-2 w-[250px] text-right">
        <p className="text-4xl font-extrabold text-indigo-400">
          {props.price}$
        </p>
      </div>
    </div>
  );
};

export default ProductCard;
