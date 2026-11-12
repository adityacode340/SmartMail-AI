import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

function PriorityChart({
  priorityCounts = {
    high: 0,
    medium: 0,
    low: 0,
  },
}) {
  const data = {
    labels: ["High confidence", "Medium confidence", "Low confidence"],

    datasets: [
      {
        label: "Emails",

        data: [priorityCounts.high, priorityCounts.medium, priorityCounts.low],

        backgroundColor: ["#22C55E", "#F59E0B", "#94A3B8"],

        hoverBackgroundColor: ["#16A34A", "#D97706", "#64748B"],

        borderRadius: 8,
        borderSkipped: false,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,

    scales: {
      y: {
        beginAtZero: true,

        ticks: {
          stepSize: 1,
        },

        grid: {
          color: "#E2E8F0",
        },
      },

      x: {
        grid: {
          display: false,
        },
      },
    },

    plugins: {
      legend: {
        display: false,
      },

      tooltip: {
        callbacks: {
          label: function (context) {
            return ` ${context.raw} emails`;
          },
        },
      },
    },
  };

  return (
    <div className="h-[320px]">
      <Bar data={data} options={options} />
    </div>
  );
}

export default PriorityChart;
