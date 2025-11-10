import { Card, CardContent, CardHeader, CardTitle } from "@/components/Common/Card/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/Common/Tabs/Tabs";
import { mockAttendance } from "@/components/__mocks__/employeeData"






export default function History() {
  return (
    <main className="p-6">
      <div>
        <h1 className="mt-6 text-2xl font-bold ">Lịch sử chấm công</h1>
        <p className="text-muted-foreground">Xem lại lịch sử chấm công của bạn</p>
      </div>
      <Card className="mt-6">
        <CardContent>
          <div className="mb-4">
            <h2 className="mt-4 text-xl font-bold ">Bộ lọc thời gian</h2>
            <p className="text-muted-foreground">Chọn khoảng thời gian để xem lịch sử</p>
          </div>
          <Tabs>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="day">Ngày</TabsTrigger>
              <TabsTrigger value="week">Tuần</TabsTrigger>
              <TabsTrigger value="month">Tháng</TabsTrigger>
            </TabsList>
          </Tabs>
        </CardContent>
      </Card>
      <Card className="mt-6">
        <CardHeader>
          <h2 className="text-xl font-bold ">Danh sách chấm công</h2>
          <p className="text-muted-foreground">Hiển thị N bài ghi</p>
        </CardHeader>
        <CardContent>
          {mockAttendance.map((att) => (
            <div className="border rounded-lg p-4 mb-4 flex justify-between items-center">
              <div className="grid grid-rows gap-2">
                <div className="font-bold">{att.date}</div>
                <div className="text-muted-foreground text-xs">Check-in: {att.checkIn} - Check-out: {att.checkOut}</div>
                <div className="font-bold">Giờ làm việc: {att.workHours}Giờ</div>
              </div>
              <div className={`rounded-lg ${att.status ?"bg-green-300" : "bg-red-300"} p-3 `} >
                  {att.status ? "Đúng giờ" :"Trễ"}
              </div>
            </div>
          ))}

        </CardContent>
      </Card>
    </main>
  );
}