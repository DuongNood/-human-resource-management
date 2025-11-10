import { ArrowLeftOutlined, UserAddOutlined, } from "@ant-design/icons";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/Common/Card/card";
import { formUser, formPosition } from "./constants";
import { Input } from "@/components/Common/Input/Input";
import { useState } from "react";
import { useCreateEmployee } from "./useCreate";


export default function CreateEmployee() {
  const router = useRouter();
  const { createEmployee } = useCreateEmployee();
  const [formData, setFormData] = useState({});
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createEmployee(formData);
      router.push('/admin/employee');
    } catch (error) {
      console.error("Error creating employee:", error);
    }
  };
  return (
    <main className="p-6 space-y-8">
      <button onClick={() => router.back()} className="flex items-center gap-2 bg- hover:bg-blue-200 hover:shadow px-3 py-2 rounded-md transition-all">
        <ArrowLeftOutlined /> Quay lại danh sách
      </button>

      <Card className="bg-green-50 border border-green-300 shadow-sm">
        <CardHeader>
          <div className="bg-green-200 rounded-lg p-3 w-14 h-14 flex items-center justify-center mb-3">
            <UserAddOutlined className="text-white text-2xl" />
          </div>
          <CardTitle className="">
            <h2 className="text-2xl font-bold">Thêm Nhân Viên Mới</h2>
            <p className="font-medium text-muted-foreground">Điền đầy đủ thông tin để thêm nhân viên mới vào hệ thống</p>
          </CardTitle>
        </CardHeader>
      </Card>
      <Card>
        <CardHeader>
          <h2 className="text-xl font-bold">Thông tin nhân viên</h2>
          <span className="text-muted-foreground">Các trường đánh dấu (*) là bắt buộc</span>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <h2 className="text-lg font-semibold mb-4 text-gray-700">
                Thông tin cá nhân
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {formUser.map((field) => (
                  <div key={field.name} className="flex flex-col">
                    <label className="text-sm font-medium text-gray-600 mb-2">
                      {field.label}
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-3 flex items-center text-gray-400">
                        {field.icon}
                      </span>
                      <Input
                        type={field.type}
                        name={field.name}
                        value={formData[field.name] || ""}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded-lg py-2 pl-10 pr-3 focus:ring-2 focus:ring-green-400 focus:outline-none"
                        placeholder={`Nhập ${field.label.toLowerCase()}`}
                      ></Input>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h2 className="text-lg font-semibold mb-4 text-gray-700">
                Thông tin công việc
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {formPosition.map((field) => (
                  <div key={field.name} className="flex flex-col">
                    {/* Label + icon cạnh nhau */}
                    <label className="flex items-center gap-2 text-sm font-medium text-gray-600 mb-2">
                      <span className="text-gray-400 text-base">{field.icon}</span>
                      {field.label}
                    </label>

                    {/* Select box */}
                    <select
                      name={field.name}
                      value={formData[field.name]|| ""}
                      onChange={handleChange}
                      className="w-full border border-gray-300 rounded-lg py-2 px-3 focus:ring-2 focus:ring-green-400 focus:outline-none bg-white"
                    >
                      <option value="" >
                        Chọn {field.label.replace("*", "").toLowerCase()}
                      </option>
                      {field.options.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 mt-4">
              <button
                type="submit"
                className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-6 rounded-lg transition-all"
              >
                Thêm nhân viên
              </button>
              <button className="bg-green-200 hover:bg-green-400 text-white font-semibold py-2 px-6 rounded-lg transition-all">
                Nhập lại
              </button>
            </div>
          </form>
        </CardContent>
      </Card>
    </main>
  )
}