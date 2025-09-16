import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addWidget, toggleWidgetInclude, removeWidget } from "../store/dashboardSlice";

const AddWidgetForm = ({ categoryId, onClose }) => {
  const dispatch = useDispatch();
  const category = useSelector((state) =>
    state.dashboard.categories.find((category) => category.id === categoryId)
  );

  const [widgetTitle, setWidgetTitle] = useState("");
  const [widgetDescription, setWidgetDescription] = useState("");
  const [widgetIcon, setWidgetIcon] = useState("");

  if (!category) return null;

  const handleAddWidget = (e) => {
    e.preventDefault();

    const newWidget = {
      id: `widget-${Date.now()}`,
      title: widgetTitle || "Untitled Widget",
      text: widgetDescription || "No description",
      icon: widgetIcon || "",
      include: true,
    };

    dispatch(addWidget({ categoryId, newWidget }));

    setWidgetTitle("");
    setWidgetDescription("");
    setWidgetIcon("");
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white shadow-lg rounded-xl p-6 max-w-md w-full">
        <h2 className="text-xl font-bold text-gray-800 mb-4">
          Add / Manage Widgets — {category.name}
        </h2>

        <form onSubmit={handleAddWidget} className="flex flex-col gap-4">
          {/* Title */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Title</label>
            <input
              value={widgetTitle}
              onChange={(e) => setWidgetTitle(e.target.value)}
              type="text"
              placeholder="Enter widget title"
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Description</label>
            <textarea
              value={widgetDescription}
              onChange={(e) => setWidgetDescription(e.target.value)}
              placeholder="Enter widget description"
              rows="3"
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Icon */}
          <div>
            <label className="block text-gray-700 font-medium mb-1">Icon (optional)</label>
            <input
              value={widgetIcon}
              onChange={(e) => setWidgetIcon(e.target.value)}
              type="text"
              placeholder="e.g. 📈"
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Existing Widgets */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Existing Widgets</h3>
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {category.widgets.map((existingWidget) => (
                <div
                  key={existingWidget.id}
                  className="flex items-center gap-3 p-2 border rounded"
                >
                  <input
                    type="checkbox"
                    checked={existingWidget.include}
                    onChange={() =>
                      dispatch(
                        toggleWidgetInclude({
                          categoryId,
                          widgetId: existingWidget.id,
                        })
                      )
                    }
                    className="h-4 w-4"
                  />
                  <div className="flex-1">
                    <p className="font-medium text-gray-700">{existingWidget.title}</p>
                    <p className="text-sm text-gray-500">{existingWidget.text}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      dispatch(
                        removeWidget({
                          categoryId,
                          widgetId: existingWidget.id,
                        })
                      )
                    }
                    className="text-sm text-red-500 hover:text-red-700"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3 mt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700 transition"
            >
              Add Widget
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddWidgetForm;
