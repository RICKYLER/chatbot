export interface FileUpload {
  id: string;
  name: string;
  type: "file" | "image";
  size: number;
  preview?: string;
  url?: string; 
}
