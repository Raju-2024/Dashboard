import React from "react";
import Widget from "./Widget";
import AddWidget from "./AddWidget";

const Category = ({ category }) => {
  // Only show widgets where include = true
  const includedWidgets = category.widgets.filter((widget) => widget.include);

  return (
    <div className="p-6 bg-yellow-50 rounded-lg shadow-md my-2">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">{category.name}</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {includedWidgets.map((widget) => (
          <Widget
            key={widget.id}
            widget={widget}
            categoryId={category.id}
          />
        ))}
        <AddWidget categoryId={category.id} />
      </div>
    </div>
  );
};

export default Category;
