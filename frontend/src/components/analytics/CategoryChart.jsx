import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Doughnut } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
);

function CategoryChart() {
  const data = {
    labels: [
      "Work",
      "Personal",
      "Shopping",
      "Promotions",
      "Education",
      "Finance",
    ],

    datasets: [
      {
        data: [34, 21, 18, 14, 8, 5],
        borderWidth: 0,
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
    },

    cutout: "65%",
  };

  return (
    <div className="h-[320px]">
      <Doughnut data={data} options={options} />
    </div>
  );
}

export default CategoryChart;