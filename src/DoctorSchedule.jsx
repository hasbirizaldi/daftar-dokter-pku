import html2canvas from "html2canvas";
import "../src/fix-canvas.css";
import logo from "./assets/img/kiri.png";
import larsi from "./assets/img/kanan.png";
import jkn from "./assets/img/jkn.png";
import ios from "./assets/img/ios.png";
import { IoLogoWhatsapp } from "react-icons/io";
import { GoDotFill } from "react-icons/go";
import { FaWhatsapp, FaInstagram } from "react-icons/fa";
import { AiOutlineFacebook } from "react-icons/ai";
import { CiYoutube } from "react-icons/ci";

export default function DoctorSchedule() {
  const downloadJPG = () => {
    const target = document.getElementById("capture");

    html2canvas(target, {
      scale: 3,
      useCORS: true,
      backgroundColor: "#ffffff",
    }).then((canvas) => {
      const link = document.createElement("a");
      link.download = "jadwal-dokter.jpg";
      link.href = canvas.toDataURL("image/jpeg", 0.95);
      link.click();
    });
  };

  return (
    <div className="p-6 bg-[#ffffff] min-h-screen poppins-semibold">
      {/* FORM INPUT */}

      {/* POSTER AREA */}
      <div id="capture" className="max-w-7xl mx-auto bg-[#ffffff] rounded-sm shadow border border-[#D1D5DB]">
        <div className="flex justify-between px-14 pt-10 pb-5">
          <img src={logo} className="h-20" alt="logo" crossOrigin="anonymous" />
          <img src={larsi} className="h-20" alt="larsi" crossOrigin="anonymous" />
        </div>
        {/* HEADER */}
        <div className="text-center w-[50%] mx-auto bg-gradient-to-r from-[#facc15] to-[#14532d] py-2 rounded-full text-[#ffffff] flex flex-col items-center mb-5">
          <h2 className="text-4xl font-bold text-[#ffffff]">Jadwal Poliklinik</h2>
          <p className="text-[#ffffff] text-xl">Hari Sabtu, 13 Desember 2025</p>
        </div>
        <div className="grid grid-cols-2 gap-10 px-8 mb-5">
          <div>
            <div
              className="bg-[#166534] text-[#ffffff] px-6 py-0.5 text-2xl rounded "
              style={{
                boxShadow: "4px 4px 0px rgba(192, 173, 0, 1)",
              }}
            >
              Spesialis Penyakit Dalam
            </div>
            <div className="flex flex-col gap-1 py-2 px-3">
              <div className="grid grid-cols-[0.5fr_11fr_5fr] items-center">
                <GoDotFill className="text-xs" />
                <p className="text-lg">dr. Khoirul Anwar, Sp. PD</p>
                <p className="text-lg">09.00 - 13.00</p>
              </div>
              <div className="grid grid-cols-[0.5fr_11fr_5fr] items-center">
                <GoDotFill className="text-xs" />
                <p className="text-lg">dr. Khayati Handayani, Sp. PD</p>
                <p className="text-lg">14.00 - Selesai</p>
              </div>
              <div className="grid grid-cols-[0.5fr_11fr_5fr] items-center">
                <GoDotFill className="text-xs" />
                <p className="text-lg">dr. Haryono Yuniarto, Sp. PD-KGH</p>
                <p className="text-lg">07.00 - 09.00</p>
              </div>
            </div>
            <div className="bg-[#166534] text-[#ffffff] px-6 py-0.5 text-2xl rounded shadow-[4px_4px_1px_#c0ad00]">Spesialis Bedah</div>
            <div className="flex flex-col gap-1 py-2 px-3">
              <div className="grid grid-cols-[0.5fr_11fr_5fr] items-center">
                <GoDotFill className="text-xs" />
                <p className="text-lg">dr. Ricky Dwi Nur Tyastono, Sp. B</p>
                <p className="text-lg">09.00 - 12.00</p>
              </div>
              <div className="grid grid-cols-[0.5fr_11fr_5fr] items-center">
                <GoDotFill className="text-xs" />
                <p className="text-lg">dr.Adi Purnomo, Sp. B</p>
                <p className="text-lg">(Tidak Praktik)</p>
              </div>
            </div>
            <div className="bg-[#166534] text-[#ffffff] px-6 py-0.5 text-2xl rounded shadow-[4px_4px_1px_#c0ad00]">Spesialis Anak</div>
            <div className="flex flex-col gap-1 py-2 px-3">
              <div className="grid grid-cols-[0.5fr_11fr_5fr] items-center">
                <GoDotFill className="text-xs" />
                <p className="text-lg">dr. Dyah Ayu Wulansari, M, Sc, Sp. A</p>
                <p className="text-lg">09.00 - 13.00</p>
              </div>
              <div className="grid grid-cols-[0.5fr_11fr_5fr] items-center">
                <GoDotFill className="text-xs" />
                <p className="text-lg">dr. M. Jalul Mutaqorrib, M.Med.Sc, Sp. B</p>
                <p className="text-lg">(Tidak Praktik)</p>
              </div>
            </div>
            <div className="bg-[#166534] text-[#ffffff] px-6 py-0.5 text-2xl rounded shadow-[4px_4px_1px_#c0ad00]">Spesialis Paru</div>
            <div className="flex flex-col gap-1 py-2 px-3">
              <div className="grid grid-cols-[0.5fr_11fr_5fr] items-center">
                <GoDotFill className="text-xs" />
                <p className="text-lg">dr. Inet Fyndianne Mentaningrum, Sp. P</p>
                <p className="text-lg">07.00 - 13.00</p>
              </div>
            </div>
            <div className="bg-[#166534] text-[#ffffff] px-6 py-0.5 text-2xl rounded shadow-[4px_4px_1px_#c0ad00]">Spesialis Kandungan</div>
            <div className="flex flex-col gap-1 py-2 px-3">
              <div className="grid grid-cols-[0.5fr_11fr_5fr] items-center">
                <GoDotFill className="text-xs" />
                <p className="text-lg">dr. Deyna Primavita P, Sp. OG(K)-KFM</p>
                <p className="text-lg">14.00 - Selesai</p>
              </div>
              <div className="grid grid-cols-[0.5fr_11fr_5fr] items-center">
                <GoDotFill className="text-xs" />
                <p className="text-lg">dr. Syaiful Alam, Sp. OG</p>
                <p className="text-lg">(Tidak Praktik)</p>
              </div>
            </div>
            <div className="bg-[#166534] text-[#ffffff] px-6 py-0.5 text-2xl rounded shadow-[4px_4px_1px_#c0ad00]">Spesialis THT</div>
            <div className="flex flex-col gap-1 py-2 px-3">
              <div className="grid grid-cols-[0.5fr_11fr_5fr] items-center">
                <GoDotFill className="text-xs" />
                <p className="text-lg">dr. Windy Riskiana, Sp. THT-KL</p>
                <p className="text-lg">09.00 - 13.00</p>
              </div>
              <div className="grid grid-cols-[0.5fr_11fr_5fr] items-center">
                <GoDotFill className="text-xs" />
                <p className="text-lg">dr. Yayan Mitayani, Sp. THT-KL</p>
                <p className="text-lg">(Tidak Praktik)</p>
              </div>
            </div>
            <div className="bg-[#166534] text-[#ffffff] px-6 py-0.5 text-2xl rounded shadow-[4px_4px_1px_#c0ad00]">Spesialis Radiologi</div>
            <div className="flex flex-col gap-1 py-2 px-3">
              <div className="grid grid-cols-[0.5fr_11fr_5fr] items-center">
                <GoDotFill className="text-xs" />
                <p className="text-lg">dr. Vida Berry Al Aden, Sp. Rad</p>
                <p className="text-lg">07.00 - 14.00</p>
              </div>
              <div className="grid grid-cols-[0.5fr_11fr_5fr] items-center">
                <GoDotFill className="text-xs" />
                <p className="text-lg">dr. Iwan Danardono, Sp. Rad</p>
                <p className="text-lg">15.00 - Selesai</p>
              </div>
            </div>
          </div>
          <div>
            <div>
              <div className="bg-[#166534] text-[#ffffff] px-6 py-0.5 text-2xl rounded shadow-[4px_4px_1px_#c0ad00]">Spesialis Saraf</div>
              <div className="flex flex-col gap-1 py-2 px-3">
                <div className="grid grid-cols-[0.5fr_11fr_5fr] items-center">
                  <GoDotFill className="text-xs" />
                  <p className="text-lg">dr. Khalifa Rahmani, Sp. N</p>
                  <p className="text-lg">09.00 - 13.00</p>
                </div>
                <div className="grid grid-cols-[0.5fr_11fr_5fr] items-center">
                  <GoDotFill className="text-xs" />
                  <p className="text-lg">dr. Tri Hastuti H, Sp. S</p>
                  <p className="text-lg">(Tidak Praktik)</p>
                </div>
              </div>
              <div className="bg-[#166534] text-[#ffffff] px-6 py-0.5 text-2xl rounded shadow-[4px_4px_1px_#c0ad00]">Spesialis Jantung</div>
              <div className="flex flex-col gap-1 py-2 px-3">
                <div className="grid grid-cols-[0.5fr_11fr_5fr] items-center">
                  <GoDotFill className="text-xs" />
                  <p className="text-lg">dr. Sari Rahayu Dwi Utami, Sp. JP</p>
                  <p className="text-lg">09.00 - 13.00</p>
                </div>
              </div>
              <div className="bg-[#166534] text-[#ffffff] px-6 py-0.5 text-2xl rounded shadow-[4px_4px_1px_#c0ad00]">Spesialis Mata</div>
              <div className="flex flex-col gap-1 py-2 px-3">
                <div className="grid grid-cols-[0.5fr_11fr_5fr] items-center">
                  <GoDotFill className="text-xs" />
                  <p className="text-lg">dr. Inkoni Novitasari, Sp. M</p>
                  <p className="text-lg">(Tidak Praktik)</p>
                </div>
              </div>
              <div className="bg-[#166534] text-[#ffffff] px-6 py-0.5 text-2xl rounded shadow-[4px_4px_1px_#c0ad00]">Spesialis Orthopedi</div>
              <div className="flex flex-col gap-1 py-2 px-3">
                <div className="grid grid-cols-[0.5fr_11fr_5fr] items-center">
                  <GoDotFill className="text-xs" />
                  <p className="text-lg">dr. M. Abdul Aziz, Sp. OT</p>
                  <p className="text-lg">(Tidak Praktik)</p>
                </div>
              </div>
              <div className="bg-[#166534] text-[#ffffff] px-6 py-0.5 text-2xl rounded shadow-[4px_4px_1px_#c0ad00]">Spesialis Urologi</div>
              <div className="flex flex-col gap-1 py-2 px-3">
                <div className="grid grid-cols-[0.5fr_11fr_5fr] items-center">
                  <GoDotFill className="text-xs" />
                  <p className="text-lg">dr. Andreas Pramudito, Sp. U</p>
                  <p className="text-lg">(Tidak Praktik)</p>
                </div>
              </div>
              <div className="bg-[#166534] text-[#ffffff] px-6 py-0.5 text-2xl rounded shadow-[4px_4px_1px_#c0ad00]">Spesialis Kulit & Kelamin</div>
              <div className="flex flex-col gap-1 py-2 px-3">
                <div className="grid grid-cols-[0.5fr_11fr_5fr] items-center">
                  <GoDotFill className="text-xs" />
                  <p className="text-lg">dr. Ahmad Satya Negara, Sp. D.V</p>
                  <p className="text-lg">(Tidak Praktik)</p>
                </div>
              </div>
              <div className="bg-[#166534] text-[#ffffff] px-6 py-0.5 text-2xl rounded shadow-[4px_4px_1px_#c0ad00]">Spesialis Rehab Medik</div>
              <div className="flex flex-col gap-1 py-2 px-3">
                <div className="grid grid-cols-[0.5fr_11fr_5fr] items-center">
                  <GoDotFill className="text-xs" />
                  <p className="text-lg">dr. Andi Sulistyo Nugroho, Sp. KFR</p>
                  <p className="text-lg">14.30 - Selesai</p>
                </div>
                <div className="grid grid-cols-[0.5fr_11fr_5fr] items-center">
                  <GoDotFill className="text-xs" />
                  <p className="text-lg">Fisio Terapi</p>
                  <p className="text-lg">07.30 - 17.00</p>
                </div>
                <div className="grid grid-cols-[0.5fr_11fr_5fr] items-center">
                  <GoDotFill className="text-xs" />
                  <p className="text-lg">Terapi Wicara & Okupasi</p>
                  <p className="text-lg">08.00 - Selesai</p>
                </div>
              </div>
              <div className="bg-[#166534] text-[#ffffff] px-6 py-0.5 text-2xl rounded shadow-[4px_4px_1px_#c0ad00]">Klinik Vaksinasi Internasional</div>
              <div className="flex flex-col gap-1 py-2 px-3">
                <div className="grid grid-cols-[0.5fr_11fr_5fr] items-center">
                  <GoDotFill className="text-xs" />
                  <p className="text-lg"></p>
                  <p className="text-lg">10.00 - 13.00</p>
                </div>
              </div>
              <div className="bg-[#166534] text-[#ffffff] px-6 py-0.5 text-2xl rounded shadow-[4px_4px_1px_#c0ad00]">Spesialis Patologi Klinik</div>
              <div className="flex flex-col gap-1 py-2 px-3">
                <div className="grid grid-cols-[0.5fr_11fr_5fr] items-center">
                  <GoDotFill className="text-xs" />
                  <p className="text-lg">dr. Desi Widiyawati, Sp. PK</p>
                  <p className="text-lg">(Tidak Praktik)</p>
                </div>
              </div>
              <div className="bg-[#166534] text-[#ffffff] px-6 py-0.5 text-2xl rounded shadow-[4px_4px_1px_#c0ad00]">Klinik Gizi</div>
              <div className="flex flex-col gap-1 py-2 px-3">
                <div className="grid grid-cols-[0.5fr_11fr_5fr] items-center">
                  <GoDotFill className="text-xs" />
                  <p className="text-lg"></p>
                  <p className="text-lg">(Tidak Praktik)</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* GRID SPESIALIS */}
        <div className="grid grid-cols-3 gap-3 px-10 mb-5">
          <div className="flex justify-center items-center">
            <div className="bg-[#ffffff] w-[100%] border border-[#d97706] shadow-satu rounded-full px-4 py-2">
              <p className="text-[15px] poppins-bold text-center">Pendaftaran Pasien </p>
              <p className="text-[15px] poppins-bold text-center">Umun & Asuransi Non-JKN</p>
              <div className="flex gap-2 items-center justify-center mt-3">
                <IoLogoWhatsapp className="text-[#15803d] text-3xl" />
                <p className="poppins-bold">0822 4199 7117</p>
              </div>
            </div>
          </div>
          <div className="text-md poppins-bold text-center">
            <p className="mb-2">Pendaftaran Online Melalui :</p>
            <div className="flex justify-center gap-1">
              <img src={jkn} alt="jkn" className="h-24" crossOrigin="anonymous" />
              <img src={ios} alt="jkn" className="h-24" crossOrigin="anonymous" />
            </div>
            <p className="mt-2">Jadwal bisa berubah tergantung konfirmasi dokter</p>
          </div>
          <div className="flex justify-center items-center">
            <div className="border-3 border-[#d97706] rounded-3xl px-2 py-5 bg-[#ffffff] shadow-mu">
              <p className="text-[#dc2626] text-lg  poppins-bold text-center mb-3">Pelayanan 24 jam</p>
              <div className="grid grid-cols-2 gap-10">
                <div className="text-md poppins-bold">
                  <ol>
                    <li>
                      <span className="flex items-center gap-1">
                        <GoDotFill className="text-xs" />
                        IGD
                      </span>
                    </li>
                    <li>
                      <span className="flex items-center gap-1">
                        <GoDotFill className="text-xs" />
                        Laboratorium
                      </span>
                    </li>
                    <li>
                      <span className="flex items-center gap-1">
                        <GoDotFill className="text-xs" />
                        Farmasi
                      </span>
                    </li>
                  </ol>
                </div>
                <div>
                  <ol>
                    <li>
                      <span className="flex items-center gap-1">
                        <GoDotFill className="text-xs" />
                        Radiologi
                      </span>
                    </li>
                    <li>
                      <span className="flex items-center gap-1">
                        <GoDotFill className="text-xs" />
                        Ambulance
                      </span>
                    </li>
                  </ol>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* FOOTER */}
        <footer className="bg-[linear-gradient(to_right,#7a5f00_0%,#e2a800_30%,#f3c61d_80%,#7a5f00_100%)] px-4 py-2 text-[#ffffff] mx-5 rounded-lg mb-3 poppins-bold">
          <div className="flex gap-3 text-[14px] justify-between items-center">
            <span className="flex items-center justify-center gap-1 text-[#0f172a]">
              <FaWhatsapp className="text-3xl" />
              <span className="mb-3"> 0878 7750 5050</span>
            </span>
            <span className="flex items-center justify-center gap-1 text-[#0f172a]">
              <AiOutlineFacebook className="text-3xl" />
              <span className="mb-3">RS PKU Muhammadiyah Sruweng</span>
            </span>
            <span className="flex items-center justify-center gap-1 text-[#0f172a]">
              <FaInstagram className="text-3xl" />
              <span className="mb-3">rspkumuhammadiyahsruweng</span>
            </span>
            <span className="flex items-center justify-center gap-1 text-[#0f172a]">
              <CiYoutube className="text-3xl" />
              <span className="mb-3">PKU Sruweng</span>
            </span>
          </div>
        </footer>
      </div>

      {/* BUTTON DOWNLOAD */}
      <div className="text-center mt-10">
        <button onClick={downloadJPG} className="bg-[#16a34a] text-[#ffffff] px-8 shadow-mu cursor-pointer hover:scale-105 transition-all ease-in-out hover:brightness-110 py-2 text-3xl rounded">
          Donlot JPG
        </button>
      </div>
    </div>
  );
}
