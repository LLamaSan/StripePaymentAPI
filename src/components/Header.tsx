import React from "react";
import { Link } from "react-router-dom";

type Props = {
  title: string;
};

const Header = (props: Props) => {
  return (
    <div className="px-2 py-4 border-b border-gray-700">
    <div className="container">
        <Link to="/" className="font-heading text-3xl font-bold text-white hover:text-indigo-400 transition-colors duration-200">
          {props.title}
        </Link>
      </div>
    </div>
  );
};

export default Header;
