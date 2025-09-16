import React, { useState } from "react";
import AddWidgetForm from "./AddWidgetForm";

const AddWidget = ({ categoryId }) => {
  const [showForm, setShowForm] = useState(false);

  return (
    <>
      {showForm ? (
        <div className="bg-white shadow-lg rounded-xl p-6 max-w-sm mx-auto hover:shadow-2xl transition-shadow duration-300">
          <AddWidgetForm
            categoryId={categoryId}
            onClose={() => setShowForm(false)}
          />
        </div>
      ) : (
        <div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 bg-white shadow-lg rounded-xl p-6 max-w-sm mx-auto hover:shadow-2xl transition-shadow duration-300 cursor-pointer"
          onClick={() => setShowForm(true)}
        >
          <h2 className="flex justify-center text-2xl font-bold text-gray-800 mb-2">
            + Add Widget
          </h2>
        </div>
      )}
    </>
  );
};

export default AddWidget;
