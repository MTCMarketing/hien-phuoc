import { useEffect, useState } from "react";

export const useRemoteForm = (key: string) => {
  const [pageForm, setPageForm] = useState<string | null>(null);
  const [formData, setFormData] = useState<any>(null);

  useEffect(() => {

    const run = async () => {
      try {
        // 1️⃣ fetch mapping JSON
        // const res = await fetch(
        //   "https:/xxxxxx.json"
        // );

        // console.log(res)
        // const data : any = await res.json();

        // console.log("STEP 1 - forms.json:", data);

        // // 2️⃣ extract value by key
        // const found = data[key];

        // console.log(`STEP 2 - value for "${key}":`, found);

        // setPageForm(found);

        // if (!found) return;

        // // 3️⃣ fetch actual form JSON
        // const res2 = await fetch(
        //   `https://xxxxxx.json?v=${Date.now()}`
        // );

        // const data2 = await res2.json();

        const data2 : any = {
          "form": {
            "source" : "remote",
            "version" : 1,
            "submit" : "email",
            "id": "Ghi-Danh-Nhập-Học",
            "page" : "chuong-trinh-thien",
            "title": "Ghi Danh Nhập Học",
            "successMessage": "Thank you!",
            "fields": [
              {
                "id": "field_0",
                "name": "Họ và Tên",
                "type": "short_answer",
                "mapping": "name",
                "helpText": "",
                "required": true,
                "placeholder": "Nhập họ và tên"
              },
              {
                "id": "field_1",
                "name": "Pháp Danh",
                "type": "short_answer",
                "helpText": "",
                "required": false,
                "placeholder": "Nhập pháp danh"
              },
              {
                "id": "field_2",
                "name": "Ngày Sinh",
                "type": "date",
                "helpText": "Định dạng: dd/mm/yyyy",
                "required": false,
                "placeholder": "dd/mm/yyyy"
              },
              {
                "id": "field_3",
                "name": "Giới Tính",
                "type": "multiple_choice",
                "options": [
                  "Nam",
                  "Nữ"
                ],
                "helpText": "",
                "required": true,
                "placeholder": ""
              },
              {
                "id": "field_4",
                "name": "Email",
                "type": "email_address",
                "mapping": "email",
                "helpText": "",
                "required": true,
                "placeholder": "example@email.com"
              },
              {
                "id": "field_5",
                "name": "Số Điện Thoại",
                "type": "phone_number",
                "helpText": "",
                "required": true,
                "placeholder": "### ### ####"
              },
              {
                "id": "field_6",
                "name": "Chương Trình Học",
                "type": "dropdown",
                "options": [
                  "Sơ Cấp",
                  "Trung Cấp",
                  "Cao Đẳng"
                ],
                "helpText": "",
                "required": true,
                "placeholder": ""
              },
              {
                "id": "field_7",
                "name": "Hình Thức Tham Gia",
                "type": "dropdown",
                "options": [
                  "Trực Tiếp",
                  "Trực Tuyến"
                ],
                "helpText": "",
                "required": true,
                "placeholder": ""
              }
            ]
          }

        }

        console.log("STEP 3 - final form JSON:", data2);

        setFormData(data2);
      } catch (err) {
        console.error("ERROR:", err);
      }
    };

    run();
  }, [key]);

  return {
    pageForm,
    formData,
  };
};