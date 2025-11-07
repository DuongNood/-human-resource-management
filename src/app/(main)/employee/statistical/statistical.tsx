import { Card, CardContent } from "@/components/Common/Card/card";
import { HistoryOutlined } from "@ant-design/icons";
import { stats } from "./constants"





export default function Statistical() {
  return (
    <main className="p-6">
      <h1 className="mt-6 text-3xl font-bold">Thống kê công việc</h1>
      <p className="text-muted-foreground">Xem tổng quan về hiệu suất làm công việc của bạn</p>

      <div className="mt-6 grid gap-6 md:grid-cols-4">
        {stats.map((stats) => (
          <Card className="mt-6">
            <CardContent className=" flex flex-col gap-4">
              <div className=" flex flex-row items-center justify-between pb-2">
                <div className="text-sm font-medium">
                  {stats.title}
                </div>
                <div className={`p-2 rounded-lg  bg-primary/10`}>
                  {stats.icon}
                </div>
              </div>
              <div className="">
                <div className="text-xl font-bold">{stats.value}</div>
                <div className="text-xs text-muted-foreground">{stats.description}</div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="mt-6">
        <CardContent >
          <div className="mb-4">
            <h1 className="mt-6 text-2xl font-bold">Thống kê công việc</h1>
            <p className="text-l text-muted-foreground">Xem tổng quan về hiệu suất làm công việc của bạn</p>
          </div>
          <div>
            <h1 className="text-3xl font-bold text-green-300" >9.64 giờ</h1>
            <p className="text-l text-muted-foreground" >Dựa trên 3 ngày làm việc</p>
          </div>
        </CardContent>
      </Card>

      <Card className="mt-6">
        <CardContent >
          <div className="mb-4">
            <h1 className="mt-6 text-2xl font-bold">Thống kê theo tháng</h1>
            <p className="text-l text-muted-foreground">Chi tiết số giờ và số ngày làm việc theo từng tháng</p>
          </div>
          <Card>
            <CardContent className="flex justify-between" >
              <div>
                <h1 className="font-bold">tháng 1 năm 2025</h1>
                <p className="text-xs text-muted-foreground">3 ngày làm việc</p>
              </div>
              <div>
                <h1 className="font-bold text-green-300">28.92 giờ</h1>
                <p className="text-xs text-muted-foreground">TB: 9.64 giờ/ngày</p>
              </div>
            </CardContent>
          </Card>
        </CardContent>
      </Card>
    </main>
  );
}