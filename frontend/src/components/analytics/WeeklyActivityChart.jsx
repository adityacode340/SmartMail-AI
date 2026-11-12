import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler,
);

function WeeklyActivityChart({ activityCounts = {} }) {
  const activity = {
    Mon: 0,
    Tue: 0,
    Wed: 0,
    Thu: 0,
    Fri: 0,
    Sat: 0,
    Sun: 0,
    ...activityCounts,
  };

  const data = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],

    datasets: [
      {
        label: "Messages received in the last 7 days",

        data: [
          activity.Mon,
          activity.Tue,
          activity.Wed,
          activity.Thu,
          activity.Fri,
          activity.Sat,
          activity.Sun,
        ],

        borderColor: "#6366F1",
        backgroundColor: "rgba(99, 102, 241, 0.10)",

        tension: 0.4,

        fill: true,

        borderWidth: 3,

        pointRadius: 4,

        pointHoverRadius: 6,

        pointBackgroundColor: "#6366F1",

        pointBorderColor: "#FFFFFF",

        pointBorderWidth: 2,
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
      <Line data={data} options={options} />
    </div>
  );
}

export default WeeklyActivityChart;
