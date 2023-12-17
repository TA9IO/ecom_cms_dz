import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useTheme } from "@/components/theme-provider"

// const data = [
//   {
//     name: "Jan",
//     delivered: Math.floor(Math.random() * 5000) + 1000,
//     returned: Math.floor(Math.random() * 5000) + 1000,
//   },
//   {
//     name: "feb",
//     delivered: Math.floor(Math.random() * 5000) + 1000,
//     returned: Math.floor(Math.random() * 5000) + 1000,
//   },
//   {
//     name: "mar",
//     delivered: Math.floor(Math.random() * 5000) + 1000,
//     returned: Math.floor(Math.random() * 5000) + 1000,
//   },
//   {
//     name: "apr",
//     delivered: Math.floor(Math.random() * 5000) + 1000,
//     returned: Math.floor(Math.random() * 5000) + 1000,
//   },
//   {
//     name: "may",
//     delivered: Math.floor(Math.random() * 5000) + 1000,
//     returned: Math.floor(Math.random() * 5000) + 1000,
//   },
//   {
//     name: "jun",
//     delivered: Math.floor(Math.random() * 5000) + 1000,
//     returned: Math.floor(Math.random() * 5000) + 1000,
//   },
//   {
//     name: "jul",
//     delivered: Math.floor(Math.random() * 5000) + 1000,
//     returned: Math.floor(Math.random() * 5000) + 1000,
//   },
// ]



const CustomTooltip = ({ active, payload, label }) => {
  if (active) {
    return (
      <div className="min-w-[10rem] bg-white dark:bg-gray-800 text-gray-800 dark:text-white p-4 border border-gray-300 dark:border-gray-700 rounded-md">
        <p className="text-sm">{`Month: ${label}`}</p>
        <p className="text-sm">{`Delivered: ${payload[0].value}`}</p>
        <p className="text-sm">{`Returned: ${payload[1].value}`}</p>
      </div>
    );
  }

  return null;
};
export default function Overview({ isLoading, data }) {


  const { theme } = useTheme()
  if (isLoading) {
    return (
      <div className="flex flex-row ms-8 gap-4 justify-center">
        <div className="w-4 h-4 rounded-full dark:bg-white bg-black opacity-70 animate-ping [animation-delay:.0s]"></div>
        <div className="w-4 h-4 rounded-full dark:bg-white bg-black opacity-70 animate-ping [animation-delay:.1s]"></div>
        <div className="w-4 h-4 rounded-full dark:bg-white bg-black opacity-70 animate-ping [animation-delay:.2s]"></div>
      </div>
    )
  }
  console.log(data)
  return (
    <ResponsiveContainer width="100%" height={350}>
      <BarChart style={{direction: 'ltr'}} data={data}>
        <CartesianGrid strokeDasharray="4 4" opacity={`${theme === "light" ? "0.5" : "0.2"}`} />

        <XAxis
          dataKey="month"
          stroke="#888888"
          tickFormatter={value => `${value}`}
          fontSize={12}
          tickLine={false}
          axisLine={false}
        />
        <Tooltip
          content={CustomTooltip}
          cursor={{ fill: `${theme === "light" ? "rgba(0,0,0,0.1)" : "rgba(255,255,255,0.1)"}` }}
        />

        <YAxis
          stroke="#888888"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => `${value} sell`}
        />
        <Bar dataKey="delivered" fill="#22c55e" radius={[9, 9, 0, 0]} />
        <Bar dataKey="returned" fill="#e11d48" radius={[9, 9, 0, 0]} />
      </BarChart>

    </ResponsiveContainer>
  )
}
