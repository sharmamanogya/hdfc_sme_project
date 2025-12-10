import { useEffect, useState } from "react";
import axios from "axios";
import { SERVER_URL } from "../utils/server";

export default function AdminDashboard() {
  const [data, setData] = useState([]);

  const fetchProfiles = async () => {
    const res = await axios.get(`${SERVER_URL}/admin/profiles`, {
      headers: {
        Authorization: localStorage.getItem("adminToken"),
      },
    });

    setData(res.data.data);
  };

  useEffect(() => {
    fetchProfiles();
  }, []);

  return (
    <div className="p-10 bg-gray-100 min-h-screen">
      <h1 className="text-4xl font-bold mb-8 text-gray-800">Admin Dashboard</h1>

      <div className="overflow-x-auto rounded-xl shadow-lg border border-gray-300 bg-white">
        <table className="min-w-full text-sm text-gray-800">

          <thead className="bg-gray-900 text-white text-center">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Account No</th>
              <th className="px-4 py-3">Phone</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">City</th>
              <th className="px-4 py-3">Live Photo</th>

              <th className="px-4 py-3">PAN</th>
              <th className="px-4 py-3">Business PAN</th>
              <th className="px-4 py-3">Aadhaar</th>
              <th className="px-4 py-3">Address Proof</th>

              <th className="px-4 py-3">BRC</th>
              <th className="px-4 py-3">CIN</th>
              <th className="px-4 py-3">Directors List</th>

              <th className="px-4 py-3">PNL</th>
              <th className="px-4 py-3">Balance Sheet</th>
              <th className="px-4 py-3">ITR</th>
              <th className="px-4 py-3">Bank Statement</th>
            </tr>
          </thead>

          <tbody>
            {data.map((item) => (
              <tr
                key={item._id}
                className="border-b text-center hover:bg-gray-100 transition"
              >
                <td className="px-4 py-3 font-semibold">{item.name}</td>
                <td className="px-4 py-3">{item.accno}</td>
                <td className="px-4 py-3">{item.phno}</td>
                <td className="px-4 py-3">{item.email}</td>
                <td className="px-4 py-3">{item.city}</td>

                {/* LIVE PHOTO FIXED */}
                <td className="px-4 py-3">
                  {item.livePhoto ? (
                    <img
                      src={`${SERVER_URL}${item.livePhoto}`}
                      onClick={() => window.open(`${SERVER_URL}${item.livePhoto}`, "_blank")}
                      className="w-12 h-12 rounded-lg object-cover mx-auto shadow cursor-pointer hover:scale-110 transition"
                    />
                  ) : (
                    <span className="text-gray-400">—</span>
                  )}
                </td>

                {/* KYC DOCUMENTS */}
                <td className="px-4 py-3">
                  <DocThumb url={item.kycDocs?.pancard} />
                </td>

                <td className="px-4 py-3">
                  <DocThumb url={item.kycDocs?.businesspancard} />
                </td>

                <td className="px-4 py-3">
                  <DocThumb url={item.kycDocs?.aadhar} />
                </td>

                <td className="px-4 py-3">
                  <DocThumb url={item.kycDocs?.addressproof} />
                </td>

                {/* BUSINESS DOCS */}
                <td className="px-4 py-3">
                  <DocThumb url={item.businessDocs?.brc} />
                </td>

                <td className="px-4 py-3">
                  <DocThumb url={item.businessDocs?.cin} />
                </td>

                <td className="px-4 py-3">
                  <DocThumb url={item.businessDocs?.lsd} />
                </td>

                {/* INCOME DOCS */}
                <td className="px-4 py-3">
                  <DocThumb url={item.incomeDocs?.pnl} />
                </td>

                <td className="px-4 py-3">
                  <DocThumb url={item.incomeDocs?.balsh} />
                </td>

                <td className="px-4 py-3">
                  <DocThumb url={item.incomeDocs?.itr} />
                </td>

                <td className="px-4 py-3">
                  <DocThumb url={item.incomeDocs?.bankst} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ============================= */
/* DOCUMENT PREVIEW (UPDATED) */
/* ============================= */

function DocThumb({ url }) {
  if (!url || url.trim() === "") return <span className="text-gray-400">—</span>;

  const fullUrl = `${SERVER_URL}${url}`;

  return (
    <img
      src={fullUrl}
      onClick={() => window.open(fullUrl, "_blank")}
      className="w-10 h-10 rounded object-cover mx-auto shadow cursor-pointer hover:scale-110 transition"
    />
  );
}
