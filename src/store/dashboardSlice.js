import { createSlice } from "@reduxjs/toolkit";
import initialData from "../data/data.json";

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState: {
    categories: initialData.categories, // keep categories inside object
  },
  reducers: {
    addWidget: (state, action) => {
      const { categoryId, newWidget } = action.payload;
      const targetCategory = state.categories.find(
        (category) => category.id === categoryId
      );
      if (targetCategory) {
        targetCategory.widgets.push(newWidget);
      }
    },

    toggleWidgetInclude: (state, action) => {
      const { categoryId, widgetId } = action.payload;
      const targetCategory = state.categories.find(
        (category) => category.id === categoryId
      );
      if (!targetCategory) return;

      const targetWidget = targetCategory.widgets.find(
        (widget) => widget.id === widgetId
      );
      if (targetWidget) {
        targetWidget.include = !targetWidget.include;
      }
    },

    removeWidget: (state, action) => {
      const { categoryId, widgetId } = action.payload;
      const targetCategory = state.categories.find(
        (category) => category.id === categoryId
      );
      if (targetCategory) {
        targetCategory.widgets = targetCategory.widgets.filter(
          (widget) => widget.id !== widgetId
        );
      }
    },

    updateWidget: (state, action) => {
      const { categoryId, updatedWidget } = action.payload;
      const targetCategory = state.categories.find(
        (category) => category.id === categoryId
      );
      if (!targetCategory) return;

      const widgetIndex = targetCategory.widgets.findIndex(
        (widget) => widget.id === updatedWidget.id
      );
      if (widgetIndex !== -1) {
        targetCategory.widgets[widgetIndex] = {
          ...targetCategory.widgets[widgetIndex],
          ...updatedWidget,
        };
      }
    },

    addCategory: (state, action) => {
      state.categories.push(action.payload);
    },

    removeCategory: (state, action) => {
      state.categories = state.categories.filter(
        (category) => category.id !== action.payload
      );
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
  },
});

export const {
  addWidget,
  toggleWidgetInclude,
  removeWidget,
  updateWidget,
  addCategory,
  removeCategory,
  setSearchQuery,
} = dashboardSlice.actions;

export default dashboardSlice.reducer;
