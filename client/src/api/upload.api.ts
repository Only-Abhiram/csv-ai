import { api } from "./axios";

export async function uploadCsv(file: File) {
  const formData = new FormData();

  formData.append("file", file);

  const response = await api.post("/upload", formData);

  return response.data;
}