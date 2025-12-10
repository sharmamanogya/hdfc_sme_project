import { useState, useRef } from "react";
import { Upload, X, CheckCircle } from "lucide-react";
import axios from "axios";
import { SERVER_URL } from "../../utils/server";

export function DocumentUploadCard({
  icon,
  title,
  description,
  required = false,
  onFileSelect,
}) {
  const [fileName, setFileName] = useState("");
  const inputRef = useRef(null);
  const [uploading, setUploading] = useState(false);

  // -------------------------
  // HANDLE FILE SELECTION
  // -------------------------
  const handleFileChange = async (e) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    setFileName(selectedFile.name);
    await uploadFile(selectedFile);
  };

  // -------------------------
  // UPLOAD TO BACKEND
  // -------------------------
  const uploadFile = async (file) => {
    try {
      setUploading(true);

      const formData = new FormData();
      formData.append("file", file);

      const res = await axios.post(`${SERVER_URL}/upload`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      // your backend returns → { url: "/uploads/filename.png" }
      const uploadedUrl = res.data.url;

      // return only URL to parent
      onFileSelect(uploadedUrl);

      console.log("File uploaded:", uploadedUrl);
    } catch (err) {
      console.error(err);
      alert("Upload failed. Try again.");
    } finally {
      setUploading(false);
    }
  };

  // -------------------------
  // REMOVE FILE
  // -------------------------
  const handleRemove = () => {
    setFileName("");
    onFileSelect(null);
    if (inputRef.current) inputRef.current.value = "";
  };

  // -------------------------
  // UI
  // -------------------------
  return (
    <div className="upload-card flex items-center justify-between p-4 border rounded-lg">
      
      <div className="flex items-center gap-4">
        <div className="icon-wrapper-muted">{icon}</div>

        <div>
          <h4 className="font-medium text-foreground">
            {title} {required && <span className="text-red-500">*</span>}
          </h4>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
      </div>

      <div className="flex items-center gap-3">

        {fileName ? (
          <div className="flex items-center gap-2 px-3 py-1.5 bg-green-100 text-green-700 rounded-lg">
            <CheckCircle className="w-4 h-4" />
            <span className="text-sm max-w-[140px] truncate">{fileName}</span>
            <button onClick={handleRemove} className="hover:text-red-600">
              <X className="w-4 h-4" />
            </button>
          </div>
        ) : (
          <button
            onClick={() => inputRef.current?.click()}
            className="hdfc-btn-outline text-sm px-4 py-2 flex items-center"
          >
            {uploading ? (
              "Uploading..."
            ) : (
              <>
                <Upload className="w-4 h-4 mr-2" /> Upload
              </>
            )}
          </button>
        )}

        <input
          ref={inputRef}
          type="file"
          onChange={handleFileChange}
          className="hidden"
          accept=".pdf,.jpg,.jpeg,.png"
        />
      </div>
    </div>
  );
}
