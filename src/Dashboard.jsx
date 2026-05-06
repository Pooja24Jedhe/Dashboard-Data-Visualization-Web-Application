import {PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid} from "recharts";
let Dashboard = () =>{
    const pieData = [
  { name: "Group A", value: 400 },
  { name: "Group B", value: 300 },
  { name: "Group C", value: 300 },
  { name: "Group D", value: 200 },
];

const barData = [
  { name: "Jan", sales: 4000, profit: 2400 },
  { name: "Feb", sales: 3000, profit: 1398 },
  { name: "Mar", sales: 2000, profit: 9800 },
  { name: "Apr", sales: 2780, profit: 3908 },
  { name: "May", sales: 1890, profit: 4800 },
  { name: "Jun", sales: 2390, profit: 3800 },
];

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

    return(
        <>
        <div>
            <h3 className="m-1 m-lg-4">Hi, Welcome Back <span><img src="../images/illustration/waving-hand.png" alt="" /></span></h3>
          <div className="row justify-content-evenly m-2 gap-2">
            <div className="bag col-md-5 mt-2 mb-2 col-lg-4 col-xl-3 p-3">
                <div className="d-flex justify-content-between mb-4 mt-2"><img src="../images/illustration/ic-glass-bag.svg" alt="" /><p>+2.6%</p></div>
                <p>Weekly sales</p>
                <div className="d-flex justify-content-between">
                    <h3>714k</h3>
                    <img src="../images/illustration/imgs (8).png" width="80px" alt="" />
                </div>
            </div>
            <div className="users col-md-5 mt-2 mb-2 col-lg-4 col-xl-3 p-3">
                <div className="d-flex justify-content-between mb-4 mt-2"><img src="../images/illustration/ic-glass-users.svg" alt="" /><p>-0.1%</p></div>
                <p>New users</p>
                <div className="d-flex justify-content-between">
                    <h3>1.35m</h3>
                    <img src="../images/illustration/imgs (3).png" width="80px" alt="" />
                </div>
            </div>
            <div className="buy col-md-5 mt-2 mb-2 col-lg-4 col-xl-3 p-3">
                <div className="d-flex justify-content-between mb-4 mt-2"><img src="../images/illustration/ic-glass-buy.svg" alt="" /><p>+2.8%</p></div>
                <p>Purchase orders</p>
                <div className="d-flex justify-content-between">
                    <h3>1.72m</h3>
                    <img src="../images/illustration/imgs (4).png" width="80px" alt="" />
                </div>
            </div>                 
           </div>
       {/* Charts Section */}
<div className="row justify-content-evenly mt-4 m-2 m-lg-4">

  {/* Pie Chart */}
  <div className="col-xl-5 mb-4 card p-4 m-lg-4">
    <h3>Group with values</h3>
    <div style={{ width: "100%", height: 350 }}>
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={pieData}
            cx="50%"
            cy="50%"
            outerRadius={100}
            dataKey="value"
            label
          >
            {pieData.map((entry, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  </div>

  {/* Bar Chart */}
  <div className="col-xl-5 mb-4 card p-4 m-lg-4">
    <h3>Sales with profit</h3>
    <div style={{ width: "100%", height: 350 }}>
      <ResponsiveContainer>
        <BarChart data={barData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="sales" fill="#8884d8" />
          <Bar dataKey="profit" fill="#82ca9d" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  </div>

</div>
</div>
        </>
    )

}

export default Dashboard;