import { Card, CardContent } from "@/components/Common/Card/card";
import { Input } from "@/components/Common/Input/Input";
import { LoginOutlined, HistoryOutlined, CalendarOutlined,FallOutlined} from "@ant-design/icons";
import { useEffect } from "react";
import { useState } from "react";
import { mockTimesheet } from "@/components/__mocks__/employeeData";






export default function CheckInOut() {
  const [currentTime, setCurrentTime] = useState<string>("");
  const [currentDate, setCurrentDate] = useState<string>("");
  const [preview, setPreview] = useState< string | null >(null)

  const id = 1;

  useEffect(() => {
    const upDateTime = () => {
      const now = new Date();

      const time = now.toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
      const date = now.toLocaleDateString("vi-VN", {
        weekday: "long",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      });

      setCurrentTime(time);
      setCurrentDate(date);
    };

    upDateTime();
    const timer = setInterval(upDateTime, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleFileChane = (e: React.ChangeEvent<HTMLInputElement>)=>{
    const file = e.target.files?.[0]
    if(file){
      const imageUrl = URL.createObjectURL(file)
      setPreview(imageUrl);
    }
  }

  const totalWorkHours = () => {
   const total = mockTimesheet
   .filter((item) => item.id === id)
   .reduce(
      (sum, item) => sum + item.workingHours,
      0
    );
    return (
      <Card className="mt-6">
          <CardContent className="flex flex-col gap-4">
            <div className=" flex flex-row items-center justify-between pb-2">
              <div className="text-sm font-medium text-muted-foreground">
                Tổng Giờ Làm Tháng Này
              </div>
              <div className={`p-2 rounded-lg  bg-primary/10`}>
                <HistoryOutlined />
              </div>
            </div>
            <div className="">
              <div className="text-3xl font-bold">{total.toFixed(1)}h</div>
            </div>
          </CardContent>
        </Card>
    )
  }


  const totalWorkDate = mockTimesheet.filter((item) => item.id === id && item.checkIn && item.checkOut).length

  const totalLate = mockTimesheet
    .filter((item)=> item.id ===id && item.status ==="Đi muộn" ).length;
    
  


  return (
    <main className="p-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="mt-6 text-2xl font-bold mb-4">Xin chào, Nguyễn Văn An</h1>
          <p className="font-s">Giám Đốc Công Nghệ - Công Nghệ</p>
        </div>
        <div className="flex gap-4 flex-col text-center">
          <div className="text-3xl font-bold text-green-500">
            {currentTime}
          </div>
          <div className="text-sm text-muted-foreground">
            {currentDate}
          </div>
        </div>
      </div>
      <Card className="mt-6">
        <CardContent className="justify-center items-center flex flex-col gap-4">
          <h2 className="text-2xl font-bold mb-4 text-center">Chưa check-in hôm nay</h2>
          <form className="flex flex-col gap-2 w-1/3">
            <h2 className="font-bold">Chụp ảnh Check-in</h2>
            <Input type="file" accept="image/" onChange={handleFileChane} className="border border-gray-300 rounded-md p-2 ">
            </Input>
            {preview &&(
              <div className="mt-3"><img src={preview} alt="Preview" className="rounded-lg shadow-md object-contain"/></div>
            )}
            <button className="bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all px-4 py-2 mt-4">
              <LoginOutlined />
              Check-in
            </button>
          </form>
        </CardContent>
      </Card>
      <div className="grid gap-6 md:grid-cols-3">
        {totalWorkHours()}
        <Card className="mt-6">
          <CardContent className="flex flex-col gap-4">
            <div className=" flex flex-row items-center justify-between pb-2">
              <div className="text-sm font-medium text-muted-foreground">
                Ngày đi làm
              </div>
              <div className={`p-2 rounded-lg  bg-primary/10`}>
                <CalendarOutlined />
              </div>
            </div>
            <div className="">
              <div className="text-3xl font-bold">{totalWorkDate}</div>
            </div>

          </CardContent>
        </Card>
        <Card className="mt-6">
          <CardContent className="flex flex-col gap-4">
            <div className=" flex flex-row items-center justify-between pb-2">
              <div className="text-sm font-medium text-muted-foreground">
                Ngày đi trễ
              </div>
              <div className={`p-2 rounded-lg  bg-primary/10`}>
                <FallOutlined />
              </div>
            </div>
            <div className="">
              <div className="text-3xl font-bold">{totalLate}</div>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}