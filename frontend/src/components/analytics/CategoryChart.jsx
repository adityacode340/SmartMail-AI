import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

import { Doughnut } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

function CategoryChart({ categories = [] }) {
  const categoryColors = [
    "#6366F1", // Indigo
    "#8B5CF6", // Purple
    "#22C55E", // Green
    "#F97316", // Orange
    "#EAB308", // Yellow
    "#06B6D4", // Cyan
    "#EF4444", // Red
    "#64748B", // Slate
  ];

  const data = {
    labels: categories.map((category) => category.name),

    datasets: [
      {
        data: categories.map((category) => category.count),

        backgroundColor: categories.map(
          (_, index) => categoryColors[index % categoryColors.length],
        ),

        hoverBackgroundColor: categories.map(
          (_, index) => categoryColors[index % categoryColors.length],
        ),

        borderWidth: 3,
        borderColor: "#FFFFFF",

        hoverOffset: 6,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,

    plugins: {
      legend: {
        position: "bottom",

        labels: {
          padding: 18,
          usePointStyle: true,

          font: {
            size: 12,
          },
        },
      },

      tooltip: {
        callbacks: {
          label: function (context) {
            const category = categories[context.dataIndex];

            return ` ${category.name}: ${category.count} emails (${category.percentage}%)`;
          },
        },
      },
    },

    cutout: "65%",
  };

  if (categories.length === 0) {
    return (
      <div className="flex h-[320px] items-center justify-center">
        <p className="text-sm text-slate-400">No category data available.</p>
      </div>
    );
  }

  return (
    <div className="h-[320px]">
      <Doughnut data={data} options={options} />
    </div>
  );
}

export default CategoryChart;
