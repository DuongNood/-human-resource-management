import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/Common/Card/card";
import { MailOutlined } from "@ant-design/icons";
import { stats } from "./constants"
import {mockEmployees} from "@/components/__mocks__/employeeData"






export default function Information() {
  const id ="1"
  const emp = mockEmployees.find((e)=>e.id === id )
  const stat = stats(emp)
  return (
    <main className="p-6">
      <h1 className="mt-6 text-3xl font-bold">Thông tin cá nhân</h1>
      <p className="text-muted-foreground">Xem và quản lý thông tin cá nhân của bạn</p>

      <Card className="mt-6">
        <CardHeader className="text-center">
          <div className="flex flex-col items-center space-y-4">
            <div className="h-32 w-32 ">
              <img className="rounded-lg" src="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBwgHBgkIBwgKCgkLDRYPDQwMDRsUFRAWIB0iIiAdHx8kKDQsJCYxJx8fLT0tMTU3Ojo6Iys/RD84QzQ5OjcBCgoKDQwNGg8PGjclHyU3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3N//AABEIAJQAtAMBIgACEQEDEQH/xAAbAAEAAgMBAQAAAAAAAAAAAAAAAQIDBQYEB//EADcQAAIBAgQDBQYFBAMBAAAAAAECAAMRBBIhMQUTUSIyQWFxI1JigZGhBkKxwdEUM0PhJFODFv/EABQBAQAAAAAAAAAAAAAAAAAAAAD/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwD7dnU+IMxBCCCRtvJFNr66CXLqwsDAMwZSFNzKIpVrnQQqlTcjQSzMGGVdbwJqHMtl3laYyG7aQgKG7DSS5ziy6mAft2y62kU+xfNpeEul82l55MZxGjTICe0YbgbQPXU7ZBUZpKsKS+0YD1M0NTiGJYEKwRfhnlJLG7Ek9SYHQVcTh8395PrLpjcMFA5yTnIsOkDouZTqsRTqIfRp6AwC2J1nK2mSnXrU7ZKjC3huIHRZDe4mTOvvTU4fi7A2roCPeXf6T3UKiYhc9Jgw8fKBcKwINrTIzAiynWSXBFlOsxqrK17QCKVNyPnL1CHUhdTDMGFgdTKKppnM+gECUGUktJqHOLLrDEOLKb2kJdDdtBArkb3YmXmL1iBHMU6CVCMDcnYxyyNbiTzAwtY6wJLhuyN5VVKHM32gIU7RI0klw4yjcwDMHGVb3lGdcOpqVSAokOy4dTVqkBQJosXiXxVTPU7v5V6CBlxuPqYm6jsU/BRufWeOPCICIiAiIgIiICWpu9Jw9NirdRKxA3GBxy1SFq9l/sZsS6kWF7zltZtuG4zmEU6p7Q2PWBsFQobnaWLZ9F385JYPoJUKafaOtukAoyEltpLHmCyb+cE8zQaW6yFHL1P2gRy36D6xL80dDEBzAdLWleWVsb7QaXneDUzdm28Cc4fsgb+MjLkOa97ScmTtXvbwnj4pijTw2UCxqafKBr+JYs4mrZT7JTYefnPH1iICIiAgxNXjeKimxp4cByN3OwgbS8Tl6uKxFU9uq/pe0xrUde67D0NoHWX7VonP4bimIonK7ConQ/zN3hsTTxNPPTPqOkDLERASQSCCDY30kRA3vD8QK9HOSM66MJ6y3MBFres57BVjQrhtlbRvSdBl5fa38oEgcvU6wTzdBpaRfmdm1rSbcrXe+kCOUfeESed8P3iBHNPiBJ5aqL32k8sDXpKioxNjbeAzltCLAzR8TfPiyBqKegm9YCkrP0F5zBYsSzakm5gRERAREQNbxnFtSRaFNrOwuxHgOnzmjHyno4hUNTG1SfBiv0nngIiICZsJiGw1dai69R1EwxA62m4dAym6kXEmeDgtQtgsp/IxX9574CIiAteb/h1b+owqK/eGhPpNBNnwWpY1lHkf2gbUgJqPGAeZodPSQDzCQ0kgU9VgTyh1MiRzW6RAgVGJsZc0wLne2snIo1tMauSQCd4GHF1D/S1b+KznxtOi4gijB1rD8s52AiIgJMiIHL4pSmJqhty7frMM2PGqHLxIrDVan6zXQEREBESQCSABc9OsDd8DUjCuTsXNvoJsphwVH+nwyU73IGp85mgIiICe7g+uMK9VM8M9nCiRi7jfKYG8YcsXG5kJ7TR9RCHOxDaiS4yarpAtyk6feRKcxusQAqNfU3EyFVCkgaySotsJhVmLC+x3gUq3qUXT3lInO7zqmACm05nEJy69RLWs2kDHERAREQMdailely6gJU7+RnPYzBVcKxzdqnfRxOlkWv4XHQ+MDkom/r4PAMxzGnTPiA9piXA8OH+cH/0EDTKCWAUEk7ATd8M4caBFWtYv+Vek9uHoUaK/8dAL7sP5mX1gBtERAREQE2HBVzYl2P5Vmvm44QmTCPV8XbT0EDYvZFBXSVpnObNYxTJLWaTVsALaawL5F90RMGb4ogAbkazOQCDa0k7Tzr3h6wJS+axmu43QIZaw2Oh/abd+6Z5alFa9NqTnQjfoYHPRLVEalUam47SmxlYCQ7rTUs7BVG5MrWqrRpl3NlE53G4ypi6gL6ID2U6esD3YnjA7uHS/xt+wmurYqvX/ALlViOl7CYYgLDpA0iIEqzIboxX0Np7aHFK9K2ciovxb/WeGIHSYPHUcVopKv7h3/wBz1TkgbEHxGxm74ZxDnHkVj7Qd0+9A2URB2gSFLsFXcmdHhk5aqg2UWmu4PQvU57iwGi+fnNtU7hMCKug0kUtSfGKQ7Rlq2oHrAtb4RE89ogSFNxpMzMpBAMksCLAzEqte5HjAhFIZbi0yVCCpUHWSzAggbzGqlWGaB4eI4M1V5iA5x9xNP1vOpcgqANTNZjsAXJq0ls3ivX/cDjeNYk1K4oL3ae/mZrZeqWNRzUBDZjcHcGUgIiICIiAiIgJKsysCpsQbg9DIjprA6fB11xFBaltSNfIz34PDNiauUXCDvN0E1X4Ww9XFpVQArTDAlyNAen2E7KlSp0aPLp6D9YFwEWkEp7DaVpizAnQQikEE7S72ZSF3gKhzLYaytLQm+klAVYltIqWYACxgZMw6iJ58h92TAnIRra0yFwRYGQai9ZQUypB6QCqVIJHrLsQy2GpgurjKDqZRVNM5m0EAgyG7bSznOLKfpDEVBlG+8hRyzdtIGr4vwPDcSDM/sa5GlVR+o8Zx/EeDYzh5JqU89If5aeq/Pp859Fa1Tu+EhfZ97xgfKgb7axPoeN4Dw7GnMaApv71M5ZpsT+DrG9DG2+GpT/cfxA5WJv2/CfEfyGgw8nI/UTH/APL8SvZlor61LwNJHpOjpfg/GPrUxFBB0F2/ibLC/hTAUiDiatWuw8O6Pt/MDjadOpWqCnRptUc7KouTOl4V+FKjMKvEWyp/1KdT6mdNhcFRwqZMNSSkvRBvPTnXxOsClJKNKktKiFRFFgqiwhVIa5GkCmQdRb5y5dWGUGAZgwsJVAUNzoIC5DfwElmFQZV1gS/bFhKoMhu2kKOXqfGSx5gsusC3MX3hEx8tug+sQKJqwBE9DaofSIgYafeAmWr3DIiBSnowEtX0UesRAihuZNYWGkRAUNVlahu0RAyUu6fWYqh7RiIGZB2BMD6PEQM+y/KecGIgeh+4ZhXviIgZX7pmOjqYiBet3JSge0fSTEDNERA//9k=" alt="" />
            </div>
            <div>
              <CardTitle className="text-2xl">Nguyễn Văn An</CardTitle>
              <CardDescription className="text-base mt-2">Giám Đốc Công Nghệ</CardDescription>
              <div className="mt-3">

              </div>
            </div>
          </div>
        </CardHeader>
      </Card>

      <Card className="mt-6">
        <CardHeader>
          <h1 className="mt-6 text-2xl font-bold">Thông tin chi tiết</h1>
          <p className="text-muted-foreground">Thông tin liên hệ và công việc</p>
        </CardHeader>

        <CardContent>
          {stat.map((item) => (
            <div className="mt-4 flex items-center gap-4 p-4 border rounded-lg hover:bg-muted/50 transition-colors">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <div className="h-5 w-5 text-primary">{item.icon}</div>
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-muted-foreground">{item.label}</p>
                <p className="text-base font-medium">{item.value}</p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
      <Card className="mt-6">
        <CardHeader>
          <h1 className="mt-6 text-2xl font-bold">Thông tin bổ sung</h1>
          <p className="text-muted-foreground">Các thông tin khác về tài khoản</p>
        </CardHeader>
        <CardContent className="flex justify-between">
          <div>
            <p className="text-muted-foreground">Mã nhân viên</p>
            <p className="text-muted-foreground">Thời gian làm việc</p>
          </div>
          <div>
            <h1 className="font-bold">#1</h1>
            <h1 className="font-bold">5 năm</h1>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}