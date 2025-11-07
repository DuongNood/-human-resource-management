"use client";

import {
  ArrowLeftOutlined,
  UserAddOutlined,
  LoadingOutlined,
} from "@ant-design/icons";
import { useParams, useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/Common/Card/card";
import { formUser, formPosition } from "./constants";
import { Input } from "@/components/Common/Input/Input";
import { useState, useEffect } from "react";
import { useEditEmployee } from "./useEdit";
import Loading from "@/components/Common/Loading/loading";

export default function EditEmployee() {
  const router = useRouter();
  const { id } = useParams(); // Lấy id từ URL, ví dụ /admin/editEmployee/1
  const { editEmployee, getEmployeeById } = useEditEmployee();

  const [formData, setFormData] = useState<any>({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  //  Lấy thông tin nhân viên khi vào trang
  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const data = await getEmployeeById(id as string);
        setFormData(data);
      } catch (error) {
        console.error("Lỗi khi lấy dữ liệu nhân viên:", error);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchEmployee();
  }, [id]);

  //  Cập nhật giá trị form
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev: any) => ({
      ...prev,
      [name]: value,
    }));
  };

  //  Gửi form để cập nhật
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await editEmployee(id as string, formData);
      router.push("/admin/employee");
    } catch (error) {
      console.error("Lỗi khi cập nhật nhân viên:", error);
    } finally {
      setSubmitting(false);
    }
  };

  //  Khi đang tải dữ liệu
  if (loading) {
    return <Loading/>; 
  }

  return (
    <main className="p-6 space-y-8">
      {/* Nút quay lại */}
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 hover:bg-blue-100 px-3 py-2 rounded-md transition-all"
      >
        <ArrowLeftOutlined /> Quay lại danh sách
      </button>

      {/* Header */}
      <Card className="bg-green-50 border border-green-300 shadow-sm">
        <CardHeader>
          <div className="bg-green-400 rounded-lg p-3 w-14 h-14 flex items-center justify-center mb-3">
            <UserAddOutlined className="text-white text-2xl" />
          </div>
          <CardTitle>
            <h2 className="text-2xl font-bold">Chỉnh sửa nhân viên</h2>
            <p className="font-medium text-gray-700">
              Cập nhật thông tin nhân viên trong hệ thống
            </p>
          </CardTitle>
        </CardHeader>
      </Card>

      {/* Form chỉnh sửa */}
      <Card>
        <CardHeader>
          <h2 className="text-xl font-bold">Thông tin nhân viên</h2>
          <span className="text-gray-500">
            Các trường đánh dấu (*) là bắt buộc
          </span>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Thông tin cá nhân */}
            <section>
              <h3 className="text-lg font-semibold mb-4 text-gray-700">
                Thông tin cá nhân
              </h3>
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
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Thông tin công việc */}
            <section>
              <h3 className="text-lg font-semibold mb-4 text-gray-700">
                Thông tin công việc
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {formPosition.map((field) => (
                  <div key={field.name} className="flex flex-col">
                    <label className="flex items-center gap-2 text-sm font-medium text-gray-600 mb-2">
                      <span className="text-gray-400 text-base">
                        {field.icon}
                      </span>
                      {field.label}
                    </label>
                    <select
                      name={field.name}
                      value={formData[field.name] || ""}
                      onChange={handleChange}
                      className="w-full border border-gray-300 rounded-lg py-2 px-3 focus:ring-2 focus:ring-green-400 focus:outline-none bg-white"
                    >
                      <option value="">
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
            </section>

            {/* Buttons */}
            <div className="grid gap-6 md:grid-cols-2 mt-4">
              <button
                type="submit"
                disabled={submitting}
                className={`${
                  submitting
                    ? "bg-green-400 cursor-not-allowed"
                    : "bg-green-500 hover:bg-green-600"
                } text-white font-semibold py-2 px-6 rounded-lg transition-all`}
              >
                {submitting ? "Đang cập nhật..." : "Cập nhật nhân viên"}
              </button>

              <button
                type="button"
                onClick={() => setFormData({})}
                className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-2 px-6 rounded-lg transition-all"
              >
                Nhập lại
              </button>
            </div>
          </form>
        </CardContent>
      </Card>
    </main>
  );
}
