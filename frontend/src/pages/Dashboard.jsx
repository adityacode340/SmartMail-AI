import {
  HiOutlineEnvelope,
  HiOutlineSparkles,
  HiOutlineExclamationTriangle,
  HiOutlineClock,
} from "react-icons/hi2";

import StatCard from "../components/dashboard/StatCard";
import InboxHealthCard from "../components/dashboard/InboxHealthCard";
import RecentEmailCard from "../components/dashboard/RecentEmailCard";

function Dashboard() {
  return (
    <div>

      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-slate-800">
          Dashboard
        </h1>

        <p className="mt-2 text-slate-500">
          Your intelligent overview of Gmail activity.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

        <StatCard
          title="Total Emails"
          value="2,845"
          change="+12.5%"
          icon={HiOutlineEnvelope}
          iconBg="bg-indigo-50"
          iconColor="text-indigo-600"
        />

        <StatCard
          title="Analyzed"
          value="2,453"
          change="+18.2%"
          icon={HiOutlineSparkles}
          iconBg="bg-purple-50"
          iconColor="text-purple-600"
        />

        <StatCard
          title="Spam Detected"
          value="238"
          change="+4.8%"
          icon={HiOutlineExclamationTriangle}
          iconBg="bg-red-50"
          iconColor="text-red-500"
        />

        <StatCard
          title="Unread"
          value="812"
          change="-8.4%"
          icon={HiOutlineClock}
          iconBg="bg-orange-50"
          iconColor="text-orange-500"
        />

      </div>

      {/* Middle Section */}
      <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-2">

        <InboxHealthCard />

        {/* Category Distribution */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

          <div>
            <h2 className="text-lg font-bold text-slate-800">
              Category Distribution
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              How your emails are categorized
            </p>
          </div>

          <div className="mt-6 space-y-4">

            {[
              ["Work", "34%", "bg-blue-500"],
              ["Personal", "21%", "bg-purple-500"],
              ["Shopping", "18%", "bg-orange-500"],
              ["Promotions", "14%", "bg-green-500"],
              ["Education", "8%", "bg-yellow-500"],
              ["Finance", "5%", "bg-cyan-500"],
            ].map(([name, percentage, color]) => (
              <div key={name}>

                <div className="mb-1 flex justify-between text-sm">
                  <span className="font-medium text-slate-600">
                    {name}
                  </span>

                  <span className="font-semibold text-slate-800">
                    {percentage}
                  </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full ${color}`}
                    style={{ width: percentage }}
                  />
                </div>

              </div>
            ))}

          </div>

        </div>

      </div>

      {/* Recent Emails */}
      <div className="mt-6">
        <RecentEmailCard />
      </div>

    </div>
  );
}

export default Dashboard;