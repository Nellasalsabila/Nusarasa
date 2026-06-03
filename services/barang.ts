
// import { getCookie } from "@/lib/helper";
// import { Barang } from "@/types/menu"
// import axios from "axios"

// type ResponseData = {
//     status: boolean
//     message: string
//     data?: Barang[]
// }
// export const GetBarang = async (): Promise<ResponseData>=>{
//     try{
//         const token = await getCookie("token");
//         const response = await axios.get(`${process.env.NEXT_PUBLIC_BASE_URL}/admin/getbarang`,{
//             headers:{
//                 "Content-Type": "application/json",
//                 'authorization': `Bearer ${token}`
//             }
//         } )
//         const data = response.data
//         return {
//             status: true,
//             message: "Barang fetched successfully",
//             data: data.data
//         }
//     } catch(error){
//         return {
//             status: false,
//             message: "Failed to fetch barang",
//         };  
//     }
// }
// export const TambahBarang = async (formData: FormData) => {
//     try {
//         const token = await getCookie("token");
//         const response = await axios.post(`${process.env.NEXT_PUBLIC_BASE_URL}/admin/insertbarang`, formData, {
//             headers: {
//                 "Content-Type": "multipart/form-data",
//                 'authorization': `Bearer ${token}`
//             }
//         });
//         return {
//             status: true,
//             message: "Barang added successfully",
//         };
//     } catch (error) {
//         return {
//             status: false,
//             message: "Failed to add barang",
//         };
//     }
// };