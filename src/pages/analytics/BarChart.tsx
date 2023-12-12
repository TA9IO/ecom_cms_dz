import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const data = [
  {
    name: "Jan",
    delivered: Math.floor(Math.random() * 5000) + 1000,
    returned: Math.floor(Math.random() * 5000) + 1000,
  },
  {
    name: "Feb",
    delivered: Math.floor(Math.random() * 5000) + 1000,
    returned: Math.floor(Math.random() * 5000) + 1000,
  },
  {
    name: "Mar",
    delivered: Math.floor(Math.random() * 5000) + 1000,
    returned: Math.floor(Math.random() * 5000) + 1000,
  },
  {
    name: "Apr",
    delivered: Math.floor(Math.random() * 5000) + 1000,
    returned: Math.floor(Math.random() * 5000) + 1000,
  },
  {
    name: "May",
    delivered: Math.floor(Math.random() * 5000) + 1000,
    returned: Math.floor(Math.random() * 5000) + 1000,
  },
  {
    name: "Jun",
    delivered: Math.floor(Math.random() * 5000) + 1000,
    returned: Math.floor(Math.random() * 5000) + 1000,
  },
  {
    name: "Jul",
    delivered: Math.floor(Math.random() * 5000) + 1000,
    returned: Math.floor(Math.random() * 5000) + 1000,
  },
  {
    name: "Aug",
    delivered: Math.floor(Math.random() * 5000) + 1000,
    returned: Math.floor(Math.random() * 5000) + 1000,
  },
  {
    name: "Sep",
    delivered: Math.floor(Math.random() * 5000) + 1000,
    returned: Math.floor(Math.random() * 5000) + 1000,
  },
  {
    name: "Oct",
    delivered: Math.floor(Math.random() * 5000) + 1000,
    returned: Math.floor(Math.random() * 5000) + 1000,
  },
  {
    name: "Nov",
    delivered: Math.floor(Math.random() * 5000) + 1000,
    returned: Math.floor(Math.random() * 5000) + 1000,
  },
  {
    name: "Dec",
    delivered: Math.floor(Math.random() * 5000) + 1000,
    returned: Math.floor(Math.random() * 5000) + 1000,
  },
]



export default function Overview() {
  return (
    <ResponsiveContainer width="100%" height={350}>
      <BarChart data={data}>
      <CartesianGrid strokeDasharray="4 4" />
      
        <XAxis
          dataKey="name"
          stroke="#888888"
          fontSize={12}
          tickLine={false}
          axisLine={false}
        />
          <Tooltip  />
        
        <YAxis
          stroke="#888888"
          fontSize={12}
          tickLine={false}
          axisLine={false}
        //   tickFormatter={(value) => `$${value}`}
        />
        <Bar dataKey="delivered" fill="#22c55e" radius={[9, 9, 0, 0]} />
        <Bar dataKey="returned" fill="#e11d48" radius={[9, 9, 0, 0]} />
      </BarChart>
     
    </ResponsiveContainer>
  )
}
