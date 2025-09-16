// src/components/Dashboard.jsx
import React from "react";
import { useSelector } from "react-redux";
import Category from "./Category";
import Widget from "./Widget";

const Dashboard = () => {
  const dashboardState = useSelector((state) => state.dashboard || {});
  const categories = dashboardState.categories || [];
  const searchQuery = (dashboardState.searchQuery || "").trim();

  if (searchQuery !== "") {
    const normalizedQuery = searchQuery.toLowerCase();

    const filteredWidgets = categories
      .flatMap((category) =>
        // only consider widgets that aren't explicitly excluded
        (category.widgets || [])
          .filter((widget) => widget.include !== false)
          .map((widget) => ({ ...widget, categoryId: category.id }))
      )
      .filter((widget) => {
        const title = (widget.title || widget.name || "").toLowerCase();
        const text = (widget.text || "").toLowerCase();
        return title.includes(normalizedQuery) || text.includes(normalizedQuery);
      });

    return (
      <div className="p-6">
        <h1 className="text-3xl font-bold mb-6">Search Results</h1>
        {filteredWidgets.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {filteredWidgets.map((widget) => (
              <Widget
                key={`${widget.categoryId}-${widget.id}`}
                widget={widget}
                categoryId={widget.categoryId}
              />
            ))}
          </div>
        ) : (
          <p className="text-gray-600">No widgets found</p>
        )}
      </div>
    );
  }

  // default dashboard view (grouped by category)
  return (
    <div className="p-6">
      {/* <h1 className="text-3xl font-bold mb-6">Dashboard</h1> */}
      {categories.map((category) => (
        <Category key={category.id} category={category} />
      ))}
    </div>
  );
};

export default Dashboard;
