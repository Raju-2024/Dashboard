import React from "react";
import { useDispatch } from "react-redux";
import { removeWidget } from "../store/dashboardSlice"; // adjust path if needed

const Widget = ({ widget, categoryId }) => {
  const dispatch = useDispatch();

  const handleRemove = () => {
    dispatch(removeWidget({ categoryId, widgetId: widget.id }));
  };

  return (
    <div className="bg-white shadow-lg rounded-xl p-6 hover:shadow-xl transition-shadow duration-300 relative text-center">
      {/* Remove Button (top-right corner) */}
      <button
        onClick={handleRemove}
        className="absolute top-2 right-2 text-red-500 hover:text-red-700 text-sm font-semibold"
      >
        ✕
      </button>

      <div className="flex flex-col items-center gap-2 mb-2">
        {widget.icon && <span className="text-2xl">{widget.icon}</span>}
        <h3 className="text-lg font-semibold text-gray-800">
          {widget.title}
        </h3>
      </div>

      <p className="text-gray-600">{widget.text}</p>
    </div>
  );
};

export default Widget;
